import { BrowserProvider, Contract } from 'ethers'
import tokenDeployment from './ugovori/BoxChainToken.json'

let provider

function getEthereum() {
  if (typeof window === 'undefined' || !window.ethereum) {
    throw new Error('MetaMask is not installed. Install MetaMask to connect your wallet.')
  }
  return window.ethereum
}

export function getBrowserProvider() {
  if (!provider) provider = new BrowserProvider(getEthereum())
  return provider
}

export function resetBrowserProvider() {
  provider = undefined
}

export function getReadOnlyTokenContract() {
  return new Contract(tokenDeployment.adresa, tokenDeployment.abi, getBrowserProvider())
}

export async function readWalletState() {
  const ethereum = getEthereum()
  const [network, accounts] = await Promise.all([
    getBrowserProvider().getNetwork(),
    ethereum.request({ method: 'eth_accounts' }),
  ])
  return {
    chainId: network.chainId,
    account: Array.isArray(accounts) ? accounts[0] || '' : '',
  }
}

export async function requestWalletAccounts() {
  await getEthereum().request({ method: 'eth_requestAccounts' })
}

export async function switchWalletNetwork(networkConfig) {
  const ethereum = getEthereum()

  try {
    await ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: networkConfig.chainId }],
    })
  } catch (error) {
    if (error?.code !== 4902) throw error

    await ethereum.request({
      method: 'wallet_addEthereumChain',
      params: [networkConfig],
    })
    await ethereum.request({
      method: 'wallet_switchEthereumChain',
      params: [{ chainId: networkConfig.chainId }],
    })
  }
}

export function subscribeToWalletEvents({ onAccountsChanged, onChainChanged }) {
  const ethereum = typeof window === 'undefined' ? undefined : window.ethereum
  if (!ethereum?.on) return () => {}

  const handleAccountsChanged = () => onAccountsChanged()
  const handleChainChanged = () => {
    resetBrowserProvider()
    onChainChanged()
  }

  ethereum.on('accountsChanged', handleAccountsChanged)
  ethereum.on('chainChanged', handleChainChanged)

  return () => {
    ethereum.removeListener?.('accountsChanged', handleAccountsChanged)
    ethereum.removeListener?.('chainChanged', handleChainChanged)
  }
}

export { tokenDeployment }
