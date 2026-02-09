const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with:", deployer.address);

  const MockUSDC = await ethers.getContractFactory("MockUSDC");
  const usdc = await MockUSDC.deploy();
  await usdc.deployed();

  const Aster = await ethers.getContractFactory("MockAsterDEX");
  const aster = await Aster.deploy(usdc.address);
  await aster.deployed();

  const Stable = await ethers.getContractFactory("MockStableVault");
  const stable = await Stable.deploy(usdc.address);
  await stable.deployed();

  const Staking = await ethers.getContractFactory("MockStaking");
  const staking = await Staking.deploy(usdc.address);
  await staking.deployed();

  const Strategy = await ethers.getContractFactory("StrategyEngine");
  const strategy = await Strategy.deploy(
    usdc.address,
    aster.address,
    stable.address,
    staking.address
  );
  await strategy.deployed();

  const Vault = await ethers.getContractFactory("Vault");
  const vault = await Vault.deploy(usdc.address);
  await vault.deployed();

  await vault.setStrategy(strategy.address);
  await strategy.setVault(vault.address);

  console.log("=================================");
  console.log("USDC     :", usdc.address);
  console.log("ASTER    :", aster.address);
  console.log("STABLE   :", stable.address);
  console.log("STAKING  :", staking.address);
  console.log("STRATEGY :", strategy.address);
  console.log("VAULT    :", vault.address);
  console.log("=================================");
}

main().catch(console.error);
