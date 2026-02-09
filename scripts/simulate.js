const { ethers } = require("hardhat");
require("dotenv").config();

async function main() {
  const [user] = await ethers.getSigners();
  console.log("User:", user.address);

  const usdcAddress     = process.env.REACT_APP_USDC;
  const vaultAddress    = process.env.REACT_APP_VAULT;
  const strategyAddress = process.env.REACT_APP_STRATEGY;

  const USDC     = await ethers.getContractAt("MockUSDC", usdcAddress);
  const Vault    = await ethers.getContractAt("Vault", vaultAddress);
  const Strategy = await ethers.getContractAt("StrategyEngine", strategyAddress);

  // 1️⃣ Mint USDC
  await USDC.mint(user.address, ethers.utils.parseUnits("200", 6));
  console.log("Minted 200 USDC");

  // 2️⃣ Approve Vault
  await USDC.approve(vaultAddress, ethers.utils.parseUnits("200", 6));
  console.log("Approved Vault");

  // 3️⃣ Deposit (ONLY if deposit is allowed for user)
  try {
    await Vault.deposit(ethers.utils.parseUnits("200", 6));
    console.log("Deposited into Vault");
  } catch {
    console.log("⚠️ Vault.deposit reverted — expected by design");
  }

  // 4️⃣ Autonomous execution (THIS IS MAIN PROOF)
  const tx = await Strategy.executeCycle();
  await tx.wait();

  console.log("✅ executeCycle TX:", tx.hash);
}

main().catch(console.error);
