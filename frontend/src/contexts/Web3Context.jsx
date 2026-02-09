import React, { createContext, useState, useEffect, useContext } from 'react';
import { ethers } from 'ethers';

const Web3Context = createContext();

export function Web3Provider({ children }) {
  const [account, setAccount] = useState(null);
  const [provider, setProvider] = useState(null);
  const [signer, setSigner] = useState(null);

  const connectWallet = async () => {
    console.log("🔗 Connecting wallet...");
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({ 
          method: 'eth_requestAccounts' 
        });
        const provider = new ethers.providers.Web3Provider(window.ethereum);
        const signer = provider.getSigner();
        
        console.log("✅ Wallet connected:", accounts[0]);
        setAccount(accounts[0]);
        setProvider(provider);
        setSigner(signer);
        
        // Save to localStorage
        localStorage.setItem('connectedAccount', accounts[0]);
        
        return { account: accounts[0], provider, signer };
      } catch (error) {
        console.error("❌ Connection error:", error);
      }
    } else {
      alert("Please install MetaMask!");
    }
  };

  // Check for saved account on load
  useEffect(() => {
    const savedAccount = localStorage.getItem('connectedAccount');
    if (savedAccount && window.ethereum) {
      console.log("🔍 Found saved account:", savedAccount);
      window.ethereum.request({ method: 'eth_accounts' })
        .then(accounts => {
          if (accounts.length > 0 && accounts[0].toLowerCase() === savedAccount.toLowerCase()) {
            console.log("🔄 Restoring saved account");
            const provider = new ethers.providers.Web3Provider(window.ethereum);
            const signer = provider.getSigner();
            setAccount(accounts[0]);
            setProvider(provider);
            setSigner(signer);
          }
        });
    }
  }, []);

  // Listen for account changes
  useEffect(() => {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', (accounts) => {
        console.log("🔄 Accounts changed:", accounts);
        if (accounts.length > 0) {
          setAccount(accounts[0]);
          localStorage.setItem('connectedAccount', accounts[0]);
        } else {
          setAccount(null);
          localStorage.removeItem('connectedAccount');
        }
      });
      
      window.ethereum.on('chainChanged', () => {
        window.location.reload();
      });
    }
  }, []);

  return (
    <Web3Context.Provider value={{ account, provider, signer, connectWallet }}>
      {children}
    </Web3Context.Provider>
  );
}

export function useWeb3() {
  const context = useContext(Web3Context);
  if (!context) {
    throw new Error('useWeb3 must be used within Web3Provider');
  }
  return context;
}