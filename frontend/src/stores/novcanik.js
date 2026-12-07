import { computed, onScopeDispose, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  getReadOnlyTokenContract,
  readWalletState,
  requestWalletAccounts,
  subscribeToWalletEvents,
  switchWalletNetwork,
  tokenDeployment,
} from '../blockchain'
import {
  deployBoxChainModule,
  expireMatchOnChain,
  formatBoxBalance,
  isValidAddress,
  normalizeAddress,
  readBoxChainProfile,
  readMatchStatus,
  recoverWalletOnChain,
  registerBoxerOnChain,
  reportMatchOnChain,
} from '../boxchain'

const SEPOLIA_CHAIN_ID = 11155111
const LOCAL_HARDHAT_CHAIN_ID = 31337
const LEGACY_MODULE_ADDRESS_STORAGE_KEY = 'boxchain.moduleAddress'
const ZERO_ADDRESS = '0x0000000000000000000000000000000000000000'
const configuredModuleAddress = (import.meta.env.VITE_BOXCHAIN_MODULE_ADDRESS || '').trim()
const RESULTS = [
  { label: 'Win', value: 0 },
  { label: 'Loss', value: 1 },
  { label: 'Draw', value: 2 },
]

function displayError(error) {
  if (error?.code === 4001 || error?.code === 'ACTION_REJECTED') {
    return 'The wallet request was rejected.'
  }
  return error?.reason || error?.shortMessage || error?.message || 'Something went wrong. Please try again.'
}

export const useNovcanikStore = defineStore('novcanik', () => {
  const adresa = ref('')
  const chainId = ref(0n)
  const saldo = ref(0n)
  const allocationHistory = ref([])
  const isHistoryLoading = ref(false)
  const historyError = ref('')
  const jeAdmin = ref(false)
  const greska = ref('')
  const moduleAddress = ref(configuredModuleAddress)
  const registered = ref(false)
  const careerActive = ref(false)
  const balance = ref('0')
  const tokenSymbol = ref('BOX')
  const tokenName = ref('BoxToken')
  const walletError = ref('')
  const successMessage = ref('')
  const transactionHash = ref('')
  const matchId = ref('')
  const opponent = ref('')
  const result = ref(0)
  const recoveryAddress = ref('')
  const lookupMatchId = ref('')
  const matchStatus = ref(null)
  const isBusy = ref(false)
  const isRefreshing = ref(false)
  const deployedModuleAddress = ref('')
  let refreshVersion = 0
  let profileRefreshVersion = 0

  const networkChainId = computed(() => Number(chainId.value))
  const isConnected = computed(() => Boolean(adresa.value))
  const isOnSepolia = computed(() => networkChainId.value === SEPOLIA_CHAIN_ID)
  const isOnLocalHardhat = computed(() => networkChainId.value === LOCAL_HARDHAT_CHAIN_ID)
  const isSupportedNetwork = computed(() => isOnSepolia.value || isOnLocalHardhat.value)
  const hasModuleAddress = computed(() => isValidAddress(moduleAddress.value))
  const canReadContracts = computed(() => isConnected.value && isSupportedNetwork.value && hasModuleAddress.value)
  const networkName = computed(() => {
    if (!chainId.value) return 'Not connected'
    if (isOnSepolia.value) return 'Sepolia'
    if (isOnLocalHardhat.value) return 'Local Hardhat'
    return `Unsupported network (${networkChainId.value})`
  })
  const walletBalance = computed(() => {
    if (!adresa.value || greska.value || networkChainId.value !== tokenDeployment.chainId) return '—'
    return `${formatBoxBalance(saldo.value)} BOX`
  })
  const walletRole = computed(() => jeAdmin.value ? 'Admin' : 'Not implemented')
  const formattedBalance = computed(() => `${balance.value} ${tokenSymbol.value}`)
  const explorerBaseUrl = computed(() => isOnSepolia.value ? 'https://sepolia.etherscan.io' : '')

  function moduleAddressStorageKey(networkId) {
    return `boxchain.moduleAddress.${networkId}`
  }

  function getModuleAddressForChain(networkId) {
    if (networkId === SEPOLIA_CHAIN_ID && configuredModuleAddress) {
      return configuredModuleAddress
    }
    if (networkId !== SEPOLIA_CHAIN_ID && networkId !== LOCAL_HARDHAT_CHAIN_ID) {
      return ''
    }

    let savedAddress = window.localStorage.getItem(moduleAddressStorageKey(networkId)) || ''
    if (!savedAddress && networkId === SEPOLIA_CHAIN_ID) {
      savedAddress = window.localStorage.getItem(LEGACY_MODULE_ADDRESS_STORAGE_KEY) || ''
    }
    return savedAddress && isValidAddress(savedAddress) ? normalizeAddress(savedAddress) : ''
  }

  function clearProfile() {
    registered.value = false
    careerActive.value = false
    balance.value = '0'
    matchStatus.value = null
  }

  async function refreshProfile() {
    const currentVersion = ++profileRefreshVersion
    if (!canReadContracts.value) {
      clearProfile()
      isRefreshing.value = false
      return
    }

    isRefreshing.value = true
    try {
      const profile = await readBoxChainProfile(moduleAddress.value, adresa.value)
      if (currentVersion !== profileRefreshVersion) return
      registered.value = profile.registered
      careerActive.value = profile.careerActive
      balance.value = profile.balance
      tokenName.value = profile.tokenName
      tokenSymbol.value = profile.tokenSymbol
    } catch (error) {
      if (currentVersion !== profileRefreshVersion) return
      clearProfile()
      walletError.value = `Unable to read BoxChain contracts: ${displayError(error)}`
    } finally {
      if (currentVersion === profileRefreshVersion) isRefreshing.value = false
    }
  }

  async function osvjezi() {
    const currentVersion = ++refreshVersion
    greska.value = ''
    historyError.value = ''
    allocationHistory.value = []
    isHistoryLoading.value = false

    try {
      const wallet = await readWalletState()
      if (currentVersion !== refreshVersion) return

      adresa.value = wallet.account
      chainId.value = wallet.chainId
      moduleAddress.value = getModuleAddressForChain(networkChainId.value)
      transactionHash.value = ''
      deployedModuleAddress.value = ''
      successMessage.value = ''
      walletError.value = ''
      saldo.value = 0n
      jeAdmin.value = false

      if (chainId.value !== BigInt(tokenDeployment.chainId)) {
        greska.value = `Wrong network. Expected chain ID ${tokenDeployment.chainId}; connected to ${chainId.value}.`
        await refreshProfile()
        return
      }

      const token = getReadOnlyTokenContract()
      const balanceRequest = adresa.value ? token.balanceOf(adresa.value) : Promise.resolve(0n)
      isHistoryLoading.value = true
      const [balanceResult, historyResult] = await Promise.allSettled([
        balanceRequest,
        token.queryFilter(token.filters.Transfer(), tokenDeployment.blokObjave, 'latest'),
      ])
      if (currentVersion !== refreshVersion) return

      if (balanceResult.status === 'fulfilled') {
        saldo.value = balanceResult.value
      } else {
        greska.value = displayError(balanceResult.reason)
      }

      if (historyResult.status === 'fulfilled') {
        allocationHistory.value = [...historyResult.value]
          .sort((left, right) => right.blockNumber - left.blockNumber || right.index - left.index)
          .map((event) => ({
            clan: event.args.to,
            iznos: formatBoxBalance(event.args.value),
            razlog: event.args.from.toLowerCase() === ZERO_ADDRESS ? 'Token mint' : 'Module transfer',
            brojBloka: event.blockNumber,
            hashTransakcije: event.transactionHash,
          }))
      } else {
        historyError.value = displayError(historyResult.reason)
      }
      isHistoryLoading.value = false

      await refreshProfile()
    } catch (error) {
      if (currentVersion !== refreshVersion) return
      saldo.value = 0n
      jeAdmin.value = false
      greska.value = displayError(error)
      isHistoryLoading.value = false
    }
  }

  async function spoji() {
    greska.value = ''
    try {
      await requestWalletAccounts()
      await osvjezi()
    } catch (error) {
      greska.value = displayError(error)
    }
  }

  async function connectWallet() {
    walletError.value = ''
    successMessage.value = ''
    await spoji()
  }

  async function deployModule() {
    walletError.value = ''
    successMessage.value = ''
    transactionHash.value = ''
    deployedModuleAddress.value = ''

    if (!isConnected.value) {
      walletError.value = 'Connect MetaMask before deploying BoxChain.'
      return
    }
    if (!isSupportedNetwork.value) {
      walletError.value = 'Switch MetaMask to Sepolia or Local Hardhat before deploying BoxChain.'
      return
    }
    if (hasModuleAddress.value) {
      walletError.value = 'A BoxChain module address is already configured.'
      return
    }

    isBusy.value = true
    try {
      const deployment = await deployBoxChainModule()
      transactionHash.value = deployment.transactionHash
      moduleAddress.value = deployment.address
      deployedModuleAddress.value = deployment.address
      await refreshProfile()
      successMessage.value = 'BoxChain module and token deployed successfully.'
      try {
        window.localStorage.setItem(moduleAddressStorageKey(networkChainId.value), deployment.address)
        if (isOnSepolia.value) {
          window.localStorage.setItem(LEGACY_MODULE_ADDRESS_STORAGE_KEY, deployment.address)
        }
      } catch (error) {
        walletError.value = `Deployment succeeded, but the address could not be saved in this browser: ${displayError(error)}`
      }
    } catch (error) {
      walletError.value = displayError(error)
    } finally {
      isBusy.value = false
    }
  }

  async function switchNetwork(networkConfig) {
    walletError.value = ''
    try {
      await switchWalletNetwork(networkConfig)
      await osvjezi()
    } catch (error) {
      walletError.value = displayError(error)
    }
  }

  function switchToSepolia() {
    return switchNetwork({
      chainId: '0xaa36a7',
      chainName: 'Sepolia',
      nativeCurrency: { name: 'Sepolia Ether', symbol: 'ETH', decimals: 18 },
      rpcUrls: ['https://rpc.sepolia.org'],
      blockExplorerUrls: ['https://sepolia.etherscan.io'],
    })
  }

  function switchToLocalHardhat() {
    return switchNetwork({
      chainId: '0x7a69',
      chainName: 'Hardhat Local',
      nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },
      rpcUrls: ['http://127.0.0.1:8545'],
    })
  }

  function forgetLocalDeployment() {
    try {
      window.localStorage.removeItem(moduleAddressStorageKey(LOCAL_HARDHAT_CHAIN_ID))
      moduleAddress.value = ''
      deployedModuleAddress.value = ''
      successMessage.value = ''
      transactionHash.value = ''
      clearProfile()
      walletError.value = ''
    } catch (error) {
      walletError.value = `Unable to clear the saved local module address: ${displayError(error)}`
    }
  }

  async function submitTransaction(operation, onConfirmed) {
    walletError.value = ''
    successMessage.value = ''
    transactionHash.value = ''
    deployedModuleAddress.value = ''

    if (!canReadContracts.value) {
      walletError.value = 'Connect MetaMask on Sepolia or Local Hardhat and configure the BoxChain module address.'
      return false
    }

    isBusy.value = true
    try {
      transactionHash.value = await operation(moduleAddress.value)
      await refreshProfile()
      successMessage.value = await onConfirmed()
      return true
    } catch (error) {
      walletError.value = displayError(error)
      return false
    } finally {
      isBusy.value = false
    }
  }

  async function registerBoxer() {
    await submitTransaction(
      registerBoxerOnChain,
      () => 'Registration confirmed. Your career starts with 50 BOX.',
    )
  }

  async function reportMatch() {
    walletError.value = ''
    const normalizedOpponent = opponent.value.trim()
    if (!/^\d+$/.test(matchId.value.trim())) {
      walletError.value = 'Enter a match ID using digits only.'
      return
    }
    if (!isValidAddress(normalizedOpponent)) {
      walletError.value = 'Enter a valid opponent wallet address.'
      return
    }
    if (normalizeAddress(normalizedOpponent) === normalizeAddress(adresa.value)) {
      walletError.value = 'Choose a different wallet as your opponent.'
      return
    }

    const id = BigInt(matchId.value.trim())
    const selectedResult = Number(result.value)
    const submitted = await submitTransaction(
      (address) => reportMatchOnChain(address, id, normalizeAddress(normalizedOpponent), selectedResult),
      async () => {
        matchStatus.value = await readMatchStatus(moduleAddress.value, id)
        lookupMatchId.value = id.toString()
        return matchStatus.value.completed
          ? 'Match confirmed. BOX balances and career status have been updated.'
          : 'Your report is confirmed on-chain. The opponent must submit the matching result.'
      },
    )
    if (submitted) {
      opponent.value = ''
      matchId.value = ''
    }
  }

  async function recoverWallet() {
    const normalizedAddress = recoveryAddress.value.trim()
    if (!isValidAddress(normalizedAddress)) {
      walletError.value = 'Enter a valid destination wallet address.'
      return
    }
    if (normalizeAddress(normalizedAddress) === normalizeAddress(adresa.value)) {
      walletError.value = 'Choose a different wallet for recovery.'
      return
    }

    const submitted = await submitTransaction(
      (address) => recoverWalletOnChain(address, normalizeAddress(normalizedAddress)),
      () => 'Wallet recovery confirmed. Connect the new wallet to continue.',
    )
    if (submitted) recoveryAddress.value = ''
  }

  async function lookupMatch() {
    walletError.value = ''
    successMessage.value = ''
    if (!/^\d+$/.test(lookupMatchId.value.trim())) {
      walletError.value = 'Enter a match ID using digits only.'
      return
    }
    if (!canReadContracts.value) {
      walletError.value = 'Connect MetaMask on Sepolia or Local Hardhat and configure the BoxChain module address.'
      return
    }

    try {
      const id = BigInt(lookupMatchId.value.trim())
      matchStatus.value = await readMatchStatus(moduleAddress.value, id)
    } catch (error) {
      walletError.value = displayError(error)
    }
  }

  async function expirePendingMatch() {
    if (!matchStatus.value?.exists || matchStatus.value.completed) {
      walletError.value = 'Check a pending match before cancelling its report.'
      return
    }

    const id = BigInt(matchStatus.value.id)
    await submitTransaction(
      (address) => expireMatchOnChain(address, id),
      () => {
        matchStatus.value = {
          id: id.toString(),
          exists: false,
          completed: false,
          boxer1: '',
          boxer2: '',
          result1: '',
          result2: '',
        }
        return 'Expired report cancelled. Both boxers can now recover their wallets.'
      },
    )
  }

  const stopWalletEvents = subscribeToWalletEvents({
    onAccountsChanged: () => void osvjezi(),
    onChainChanged: () => void osvjezi(),
  })
  onScopeDispose(stopWalletEvents)
  void osvjezi()

  return {
    adresa,
    chainId,
    saldo,
    allocationHistory,
    isHistoryLoading,
    historyError,
    jeAdmin,
    greska,
    moduleAddress,
    registered,
    careerActive,
    balance,
    tokenSymbol,
    tokenName,
    walletError,
    successMessage,
    transactionHash,
    matchId,
    opponent,
    result,
    recoveryAddress,
    lookupMatchId,
    matchStatus,
    isBusy,
    isRefreshing,
    deployedModuleAddress,
    isConnected,
    isOnSepolia,
    isOnLocalHardhat,
    isSupportedNetwork,
    hasModuleAddress,
    canReadContracts,
    networkName,
    walletBalance,
    walletRole,
    formattedBalance,
    explorerBaseUrl,
    results: RESULTS,
    osvjezi,
    spoji,
    connectWallet,
    deployModule,
    switchToSepolia,
    switchToLocalHardhat,
    forgetLocalDeployment,
    refreshProfile,
    registerBoxer,
    reportMatch,
    recoverWallet,
    lookupMatch,
    expirePendingMatch,
  }
})
