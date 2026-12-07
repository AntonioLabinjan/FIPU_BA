import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { network } from "hardhat";

const contractName = "BoxChainModul";
const contractAddress = "0x9464dba37fbcdec3dca4dcddcee5d130b1fc2369";
const deploymentTransactionHash =
  "0x93a1095bc894020bcb82a6cba1c12fc3aeb0eb2ba94d048f6ef26dd229968a49";

const { ethers, networkName } = await network.connect();
const { chainId: chainIdValue } = await ethers.provider.getNetwork();
const chainId = Number(chainIdValue);
const normalizedModuleAddress = ethers.getAddress(contractAddress);
const moduleCode = await ethers.provider.getCode(normalizedModuleAddress);

if (moduleCode === "0x") {
  throw new Error(
    `${contractName} was not found at ${normalizedModuleAddress} on ${networkName} (chainId ${chainId}).`,
  );
}

const deploymentTransaction = await ethers.provider.getTransaction(
  deploymentTransactionHash,
);
if (!deploymentTransaction) {
  throw new Error(
    `Deployment transaction ${deploymentTransactionHash} was not found on ${networkName} (chainId ${chainId}).`,
  );
}
const deploymentReceipt = await deploymentTransaction.wait(1, 30_000);
if (!deploymentReceipt) {
  throw new Error(
    `Deployment receipt ${deploymentTransactionHash} was not available on ${networkName} (chainId ${chainId}).`,
  );
}
if (deploymentReceipt.status !== 1) {
  throw new Error(
    `Deployment transaction ${deploymentTransactionHash} failed on ${networkName} (chainId ${chainId}).`,
  );
}
if (
  !deploymentReceipt.contractAddress ||
  ethers.getAddress(deploymentReceipt.contractAddress) !== normalizedModuleAddress
) {
  throw new Error(
    `Deployment transaction does not create ${contractName} at ${normalizedModuleAddress}.`,
  );
}

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const projectRoot = resolve(scriptDirectory, "..");
const moduleArtifact = JSON.parse(
  await readFile(
    resolve(
      projectRoot,
      "artifacts/contracts/BoxChainModul.sol/BoxChainModul.json",
    ),
    "utf8",
  ),
);
const module = new ethers.Contract(
  normalizedModuleAddress,
  moduleArtifact.abi,
  ethers.provider,
);
const tokenAddress = ethers.getAddress(await module.boxToken());
const tokenCode = await ethers.provider.getCode(tokenAddress);

if (tokenCode === "0x") {
  throw new Error(
    `BoxChainToken was not found at ${tokenAddress} on ${networkName} (chainId ${chainId}).`,
  );
}

const tokenArtifact = JSON.parse(
  await readFile(
    resolve(
      projectRoot,
      "artifacts/contracts/BoxChainToken.sol/BoxChainToken.json",
    ),
    "utf8",
  ),
);
const outputDirectory = resolve(projectRoot, "frontend/src/ugovori");
const outputPath = resolve(outputDirectory, "BoxChainToken.json");
const output = {
  adresa: tokenAddress,
  chainId,
  blokObjave: deploymentReceipt.blockNumber,
  abi: tokenArtifact.abi,
};

await mkdir(outputDirectory, { recursive: true });
await writeFile(outputPath, `${JSON.stringify(output, null, 2)}\n`);

console.log(
  `Wrote ${outputPath}: BoxChainToken at ${tokenAddress}, chainId ${chainId}, deployment block ${deploymentReceipt.blockNumber}.`,
);
