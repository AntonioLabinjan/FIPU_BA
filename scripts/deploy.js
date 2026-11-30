import { network } from "hardhat";

const { ethers, networkName } = await network.connect();
const [deployer] = await ethers.getSigners();

console.log("Mreza:", networkName, "| racun:", deployer.address);
console.log(
  "Saldo:",
  ethers.formatEther(await ethers.provider.getBalance(deployer.address)),
  "ETH",
);

const module = await ethers.deployContract("BoxChainModul");
const deploymentTransaction = module.deploymentTransaction();
if (!deploymentTransaction) {
  throw new Error("Deployment transaction is unavailable.");
}
console.log("Transakcija objave modula:", deploymentTransaction.hash);
await module.waitForDeployment();

const moduleAddress = await module.getAddress();
const tokenAddress = await module.boxToken();

console.log("Modul objavljen na adresi:", moduleAddress);
console.log("Token objavljen na adresi:", tokenAddress);

if (networkName === "sepolia") {
  console.log("Etherscan (modul):", `https://sepolia.etherscan.io/address/${moduleAddress}`);
  console.log("Etherscan (token):", `https://sepolia.etherscan.io/address/${tokenAddress}`);
}
