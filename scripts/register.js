import { network } from "hardhat";

const moduleAddress = process.env.MODULE_ADDRESS;
const tokenAddress = process.env.TOKEN_ADDRESS;

if (!moduleAddress || !/^0x[0-9a-fA-F]{40}$/.test(moduleAddress)) {
  throw new Error("Set MODULE_ADDRESS to the deployed BoxChainModul address.");
}

if (!tokenAddress || !/^0x[0-9a-fA-F]{40}$/.test(tokenAddress)) {
  throw new Error("Set TOKEN_ADDRESS to the deployed BoxChainToken address.");
}

const { ethers } = await network.connect();
const [boxer] = await ethers.getSigners();
const module = await ethers.getContractAt("BoxChainModul", moduleAddress);
const transaction = await module.connect(boxer).registerBoxer();
const receipt = await transaction.wait();
const token = await ethers.getContractAt("BoxChainToken", tokenAddress);
const balance = await token.balanceOf(boxer.address);

console.log("Boksač registriran:", boxer.address);
console.log("Transaction:", receipt.hash);
console.log("Gas used:", receipt.gasUsed.toString());
console.log("Saldo boksača:", ethers.formatUnits(balance, 18), "BOX");
