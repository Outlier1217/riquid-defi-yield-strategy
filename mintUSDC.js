const { ethers } = require("ethers");

async function mintUSDC() {
    // 1. Provider aur wallet setup karo
    const provider = new ethers.providers.JsonRpcProvider("http://localhost:8545"); // Local blockchain ka RPC
    const privateKey = "0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80"; // Hardhat ka default private key
    const wallet = new ethers.Wallet(privateKey, provider);

    // 2. USDC contract ka address aur ABI
    const usdcAddress = "0x5FbDB2315678afecb367f032d93F642f64180aa3"; // Hardhat default USDC address
    const usdcABI = [
        "function mint(address to, uint256 amount) public",
        "function balanceOf(address account) public view returns (uint256)"
    ];

    const usdcContract = new ethers.Contract(usdcAddress, usdcABI, wallet);

    // 3. Kitna mint karna hai? (1000 USDC)
    const amount = ethers.utils.parseUnits("1000", 6); // USDC ka 6 decimal hota hai

    console.log("Minting 1000 Test USDC...");
    
    try {
        // 4. Mint transaction bhejo
        const tx = await usdcContract.mint(wallet.address, amount);
        await tx.wait();
        console.log("✅ Mint successful! Transaction hash:", tx.hash);

        // 5. Balance check karo
        const balance = await usdcContract.balanceOf(wallet.address);
        console.log("💰 New USDC Balance:", ethers.utils.formatUnits(balance, 6), "USDC");
    } catch (error) {
        console.error("❌ Minting failed:", error);
    }
}

mintUSDC();