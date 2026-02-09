const { ethers } = require("ethers");

async function mintUSDC() {
    // 1. Setup provider
    const provider = new ethers.providers.JsonRpcProvider("http://localhost:8545");
    
    // 2. IMPORTANT: Account #2 ka private key use karo (0x8626...1199 wala)
    const privateKey = "0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a";
    const wallet = new ethers.Wallet(privateKey, provider);
    
    console.log("Using wallet:", wallet.address);
    console.log("Target wallet (frontend connected): 0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199");
    console.log("Are they same?", wallet.address === "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199");
    
    // 3. USDC contract
    const usdcAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3";
    const usdcABI = [
        "function mint(address to, uint256 amount) public",
        "function balanceOf(address account) public view returns (uint256)",
        "function decimals() public view returns (uint8)"
    ];
    
    const usdcContract = new ethers.Contract(usdcAddress, usdcABI, wallet);
    
    // 4. Decimals nikal lo
    const decimals = await usdcContract.decimals();
    console.log("USDC Decimals:", decimals);
    
    // 5. Current balance check karo
    const targetAddress = "0x8626f6940E2eb28930eFb4CeF49B2d1F2C9C1199";
    const currentBalance = await usdcContract.balanceOf(targetAddress);
    console.log("Current balance:", ethers.utils.formatUnits(currentBalance, decimals), "USDC");
    
    // 6. Mint only if needed
    const amount = ethers.utils.parseUnits("1000", decimals);
    
    if (currentBalance.lt(amount)) {
        console.log("\n📦 Minting 1000 USDC to", targetAddress, "...");
        try {
            const tx = await usdcContract.mint(targetAddress, amount);
            await tx.wait();
            console.log("✅ Mint successful! TX:", tx.hash);
            
            // Final balance check
            const newBalance = await usdcContract.balanceOf(targetAddress);
            console.log("💰 New Balance:", ethers.utils.formatUnits(newBalance, decimals), "USDC");
        } catch (error) {
            console.error("❌ Error:", error.message);
        }
    } else {
        console.log("\n✅ Already has sufficient USDC balance!");
    }
}

mintUSDC();