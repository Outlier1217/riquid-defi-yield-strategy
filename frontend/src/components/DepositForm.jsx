import { useState } from 'react';
import { ethers } from 'ethers';
import { CONTRACT_ADDRESSES } from "../contracts/addresses";
import VaultABI from "../contracts/abis/Vault.json";
import USDCABI from "../contracts/abis/MockUSDC.json";
import { useWeb3 } from "../contexts/Web3Context";

export default function DepositForm({ userAddress, signer, onDeposit }) {
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const { account } = useWeb3();

  const handleDeposit = async () => {
    if (!amount || amount <= 0) {
      alert("Please enter a valid amount");
      return;
    }

    if (!userAddress || !signer) {
      alert("Please connect wallet first");
      return;
    }

    setLoading(true);
    try {
      const usdc = new ethers.Contract(CONTRACT_ADDRESSES.USDC, USDCABI.abi, signer);
      const vault = new ethers.Contract(CONTRACT_ADDRESSES.VAULT, VaultABI.abi, signer);

      const amountInWei = ethers.utils.parseUnits(amount, 6);

      // Approve Vault to spend USDC
      const approveTx = await usdc.approve(CONTRACT_ADDRESSES.VAULT, amountInWei);
      await approveTx.wait();
      console.log("Approved");

      // Deposit to Vault
      const depositTx = await vault.deposit(amountInWei);
      await depositTx.wait();
      console.log("Deposited");

      // Call strategy
      const strategy = new ethers.Contract(
        CONTRACT_ADDRESSES.STRATEGY,
        ["function executeCycle() external"],
        signer
      );
      const strategyTx = await strategy.executeCycle();
      await strategyTx.wait();
      console.log("Strategy executed");

      alert(`✅ Successfully deposited ${amount} USDC!`);
      setAmount('');
      onDeposit && onDeposit(parseFloat(amount));
    } catch (error) {
      console.error("Deposit error:", error);
      alert("Deposit failed: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Mint USDC function (for testing)
  const handleMint = async () => {
    if (!signer) {
      alert("Connect wallet first");
      return;
    }
    
    try {
      const usdc = new ethers.Contract(CONTRACT_ADDRESSES.USDC, USDCABI.abi, signer);
      const mintAmount = ethers.utils.parseUnits("1000", 6);
      const tx = await usdc.mint(userAddress, mintAmount);
      await tx.wait();
      alert("✅ 1000 USDC minted to your wallet!");
    } catch (error) {
      console.error("Mint error:", error);
      alert("Mint failed: " + error.message);
    }
  };

  return (
    <div style={{ 
      padding: 20, 
      border: '1px solid #ddd', 
      borderRadius: 10, 
      marginBottom: 20,
      backgroundColor: '#f8f9fa'
    }}>
      <h3 style={{ color: '#333' }}>💰 Deposit to AsterDEX Strategy</h3>
      
      <div style={{ 
        display: 'flex', 
        gap: 10, 
        alignItems: 'center',
        marginBottom: 15 
      }}>
        <input
          type="number"
          placeholder="Enter USDC amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{ 
            padding: 10, 
            width: 200, 
            borderRadius: 5, 
            border: '1px solid #ccc',
            fontSize: '16px'
          }}
          min="1"
        />
        <span style={{ fontWeight: 'bold' }}>USDC</span>
        <button
          onClick={handleDeposit}
          disabled={loading}
          style={{
            padding: '10px 20px',
            backgroundColor: loading ? '#ccc' : '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: 5,
            cursor: loading ? 'not-allowed' : 'pointer',
            fontWeight: 'bold',
            fontSize: '14px'
          }}
        >
          {loading ? '🔄 Processing...' : '🚀 Deposit & Auto-Execute'}
        </button>
      </div>
      
      {/* Mint button for testing */}
      <div style={{ marginTop: 15 }}>
        <button
          onClick={handleMint}
          style={{
            padding: '8px 16px',
            backgroundColor: '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: 5,
            cursor: 'pointer',
            fontSize: '12px'
          }}
        >
          🪙 Mint Test USDC (1000)
        </button>
        <p style={{ 
          fontSize: 11, 
          color: '#666', 
          marginTop: 5,
          fontStyle: 'italic'
        }}>
          Note: This mints test USDC to your wallet for simulation
        </p>
      </div>
      
      <p style={{ 
        fontSize: 14, 
        color: '#28a745', 
        marginTop: 15,
        padding: 10,
        backgroundColor: '#d4edda',
        borderRadius: 5
      }}>
        ✅ Funds will be automatically deployed to AsterDEX LP (50% BNB + 50% USDC), 
        then rewards split: 40% to Stable Vault, 60% to Staking
      </p>
    </div>
  );
}