import { useState, useEffect } from "react";
import { useWeb3 } from "../contexts/Web3Context";
import { useProtocolData } from "../hooks/useProtocolData";

import ConnectWallet from "../components/ConnectWallet";
import DepositForm from "../components/DepositForm";
import LPAllocation from "../components/LPAllocation";
import TradingSimulator from "../components/TradingSimulator";
import PriceSimulator from "../components/PriceSimulator";
import ILCalculator from "../components/ILCalculator";
import SimulationChart from "../components/SimulationChart";

export default function Dashboard() {
  const { account, signer } = useWeb3();
  const { data, loading, error } = useProtocolData(account);

  const [userDeposit, setUserDeposit] = useState(0);
  const [priceImpact, setPriceImpact] = useState({
    change: 0,
    newPrice: 800,
  });

  const handleDeposit = (amount) => {
    const parsed = parseFloat(amount);
    if (!isNaN(parsed)) {
      setUserDeposit((prev) => prev + parsed);
    }
  };

  // Debug (safe)
  useEffect(() => {
    if (account) {
      console.log("🎯 Connected account:", account);
    }
  }, [account]);

  /* ---------------- SAFETY GUARDS ---------------- */

  if (loading) {
    return (
      <div style={{ padding: 40, textAlign: "center", color: "#333" }}>
        Loading protocol data…
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 40, textAlign: "center", color: "red" }}>
        {error}
      </div>
    );
  }

  /* ---------------- MAIN UI ---------------- */

  return (
    <div
      style={{
        padding: 24,
        maxWidth: 1200,
        margin: "0 auto",
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 30,
          flexWrap: "wrap",
          gap: 20,
          padding: 20,
          backgroundColor: "#fff",
          borderRadius: 10,
          boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
        }}
      >
        <div>
          <h1 style={{ color: "#333", margin: 0 }}>
            Riquid — Autonomous Yield Engine
          </h1>
          <p style={{ color: "#666", marginTop: 5 }}>
            Live Onchain Simulation (opBNB Testnet)
          </p>
        </div>
        <ConnectWallet />
      </div>

      {/* Wallet not connected */}
      {!account ? (
        <div
          style={{
            padding: 40,
            textAlign: "center",
            border: "2px dashed #ddd",
            borderRadius: 10,
            backgroundColor: "#fff",
          }}
        >
          <h3 style={{ color: "#333" }}>🔗 Connect Your Wallet</h3>
          <p style={{ color: "#666", marginTop: 10 }}>
            Please connect MetaMask on <b>opBNB Testnet</b> to continue.
          </p>
        </div>
      ) : (
        <>
          {/* Deposit */}
          <div style={{ marginBottom: 30 }}>
            <h2 style={{ color: "#333", marginBottom: 16 }}>
              💰 Deposit (Mock USDC)
            </h2>
            <DepositForm
              userAddress={account}
              signer={signer}
              onDeposit={handleDeposit}
            />
          </div>

          {/* Stats */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
              gap: 20,
              marginBottom: 30,
            }}
          >
            <StatCard
              title="Your Deposits"
              value={`$${userDeposit.toFixed(2)}`}
              color="#007bff"
            />
            <StatCard
              title="Protocol TVL"
              value={`$${data.deposit}`}
              color="#28a745"
            />
            <StatCard
              title="Stable Hedge"
              value={`$${data.stable}`}
              color="#6f42c1"
            />
            <StatCard
              title="Staking Pool"
              value={`$${data.staking}`}
              color="#fd7e14"
            />
          </div>

          {/* Simulations */}
          {userDeposit > 0 && (
            <>
              <SimulationChart />
              <LPAllocation initialAmount={userDeposit} />
              <TradingSimulator />
              <PriceSimulator
                onPriceChange={(change, newPrice) =>
                  setPriceImpact({ change, newPrice })
                }
              />
              {priceImpact.change !== 0 && (
                <ILCalculator
                  initialAmount={userDeposit}
                  priceChange={priceImpact.change}
                  newPrice={priceImpact.newPrice}
                />
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

/* ---------------- SMALL REUSABLE CARD ---------------- */

function StatCard({ title, value, color }) {
  return (
    <div
      style={{
        padding: 20,
        border: "1px solid #ddd",
        borderRadius: 10,
        backgroundColor: "#fff",
      }}
    >
      <h4 style={{ color: "#333", marginBottom: 10 }}>{title}</h4>
      <p style={{ fontSize: "1.8em", fontWeight: "bold", color }}>
        {value}
      </p>
    </div>
  );
}
