import {
  Contract,
  ContractFactory,
  formatUnits,
  getAddress,
  isAddress,
} from 'ethers'
import moduleArtifact from './generated/BoxChainModulArtifact.js'
import { getBrowserProvider, tokenDeployment } from './blockchain'

const MATCH_RESULTS = ['Win', 'Loss', 'Draw']

export function isValidAddress(address) {
  return isAddress(address)
}

export function normalizeAddress(address) {
  if (!isAddress(address)) throw new Error('Enter a valid wallet address.')
  return getAddress(address)
}

export function formatBoxBalance(balance) {
  return formatUnits(balance, 18)
}

function getModuleContract(address, runner) {
  return new Contract(getAddress(address), moduleArtifact.abi, runner)
}

export async function deployBoxChainModule() {
  const provider = getBrowserProvider()
  const signer = await provider.getSigner()
  const factory = new ContractFactory(moduleArtifact.abi, moduleArtifact.bytecode, signer)
  const deployedModule = await factory.deploy()
  const deploymentTransaction = deployedModule.deploymentTransaction()
  if (!deploymentTransaction) throw new Error('The deployment transaction was not created.')

  const receipt = await deploymentTransaction.wait()
  if (!receipt || receipt.status !== 1) {
    throw new Error('The deployment transaction was not confirmed successfully.')
  }

  return {
    address: getAddress(await deployedModule.getAddress()),
    transactionHash: deploymentTransaction.hash,
  }
}

export async function readBoxChainProfile(moduleAddress, account) {
  const provider = getBrowserProvider()
  const module = getModuleContract(moduleAddress, provider)
  const tokenAddress = await module.boxToken()
  const token = new Contract(tokenAddress, tokenDeployment.abi, provider)
  const [registered, careerActive, balance, name, symbol, decimals] = await Promise.all([
    module.isRegistered(account),
    module.isCareerActive(account),
    token.balanceOf(account),
    token.name(),
    token.symbol(),
    token.decimals(),
  ])

  return {
    registered,
    careerActive,
    balance: formatUnits(balance, decimals),
    tokenName: name,
    tokenSymbol: symbol,
  }
}

export async function readMatchStatus(moduleAddress, matchId) {
  const module = getModuleContract(moduleAddress, getBrowserProvider())
  const status = await module.getMatchStatus(matchId)
  return {
    id: matchId.toString(),
    exists: status.exists,
    completed: status.completed,
    boxer1: status.boxer1,
    boxer2: status.boxer2,
    result1: MATCH_RESULTS[Number(status.result1)],
    result2: MATCH_RESULTS[Number(status.result2)],
  }
}

async function submitModuleTransaction(moduleAddress, submit) {
  const provider = getBrowserProvider()
  const signer = await provider.getSigner()
  const module = getModuleContract(moduleAddress, signer)
  const transaction = await submit(module)
  const receipt = await transaction.wait()
  if (!receipt || receipt.status !== 1) {
    throw new Error('The transaction was not confirmed successfully.')
  }
  return transaction.hash
}

export function registerBoxerOnChain(moduleAddress) {
  return submitModuleTransaction(moduleAddress, (module) => module.registerBoxer())
}

export function reportMatchOnChain(moduleAddress, matchId, opponent, result) {
  return submitModuleTransaction(
    moduleAddress,
    (module) => module.reportMatch(matchId, opponent, result),
  )
}

export function recoverWalletOnChain(moduleAddress, newAddress) {
  return submitModuleTransaction(
    moduleAddress,
    (module) => module.recoverWallet(newAddress),
  )
}

export function expireMatchOnChain(moduleAddress, matchId) {
  return submitModuleTransaction(moduleAddress, (module) => module.expireMatch(matchId))
}
