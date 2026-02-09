import { useEffect, useState, useRef } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESSES } from "../contracts/addresses";

// ABIs
import VaultABI from "../contracts/abis/Vault.json";
import AsterABI from "../contracts/abis/MockAsterDEX.json";
import StableABI from "../contracts/abis/MockStableVault.json";
import StakingABI from "../contracts/abis/MockStaking.json";

export function useProtocolData(userAddress) {
  const [data, setData] = useState({
    deposit: "0",
    aster: "0",
    stable: "0",
    staking: "0",
  });

  const [loading, setLoading] = useState(true); // only first load
  const [error, setError] = useState(null);

  const hasLoadedOnce = useRef(false); // 👈 KEY FIX

  useEffect(() => {
    if (!window.ethereum) {
      setError("MetaMask not detected");
      setLoading(false);
      return;
    }

    async function load(showLoader = false) {
      try {
        if (showLoader) setLoading(true);

        const provider = new ethers.providers.Web3Provider(window.ethereum);

        const vault = new ethers.Contract(
          CONTRACT_ADDRESSES.VAULT,
          VaultABI.abi,
          provider
        );
        const aster = new ethers.Contract(
          CONTRACT_ADDRESSES.ASTER,
          AsterABI.abi,
          provider
        );
        const stable = new ethers.Contract(
          CONTRACT_ADDRESSES.STABLE,
          StableABI.abi,
          provider
        );
        const staking = new ethers.Contract(
          CONTRACT_ADDRESSES.STAKING,
          StakingABI.abi,
          provider
        );

        const [
          totalDeposits,
          asterBalance,
          stableBalance,
          stakingBalance,
        ] = await Promise.all([
          vault.totalDeposits(),
          aster.balanceOf(CONTRACT_ADDRESSES.STRATEGY),
          stable.balance(),
          staking.balance(),
        ]);

        setData({
          deposit: ethers.utils.formatUnits(totalDeposits, 6),
          aster: ethers.utils.formatUnits(asterBalance, 6),
          stable: ethers.utils.formatUnits(stableBalance, 6),
          staking: ethers.utils.formatUnits(stakingBalance, 6),
        });

        setError(null);
      } catch (e) {
        console.error("Protocol data error:", e);
        setError("Failed to load protocol data (check network)");
      } finally {
        if (!hasLoadedOnce.current) {
          setLoading(false);       // 👈 only once
          hasLoadedOnce.current = true;
        }
      }
    }

    // 🔹 First load → show loader
    load(true);

    // 🔹 Auto-refresh → NO loader (no blink)
    const interval = setInterval(() => {
      load(false);
    }, 10000);

    return () => clearInterval(interval);
  }, [userAddress]);

  return { data, loading, error };
}
