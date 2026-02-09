import { useState, useEffect } from 'react';

export default function LPAllocation({ initialAmount = 0 }) {
  const [lpState, setLpState] = useState({
    bnbAmount: (initialAmount / 2) / 800,
    usdcAmount: initialAmount / 2,
    feesCollected: 0,
    rewardsCollected: 0,
    totalValue: initialAmount,
    cycles: 0
  });

  useEffect(() => {
    if (initialAmount <= 0) return;

    const interval = setInterval(() => {
      setLpState(prev => {
        const tradingVolume = Math.random() * 1000;
        const fees = tradingVolume * 0.0025;
        const rewards = Math.random() * 2;
        
        const newFees = prev.feesCollected + fees;
        const newRewards = prev.rewardsCollected + rewards;
        const newValue = prev.totalValue + fees + rewards;
        
        return {
          ...prev,
          cycles: prev.cycles + 1,
          feesCollected: newFees,
          rewardsCollected: newRewards,
          totalValue: newValue,
          bnbAmount: prev.bnbAmount + ((fees + rewards) / 2 / 800),
          usdcAmount: prev.usdcAmount + ((fees + rewards) / 2)
        };
      });
    }, 3000);

    return () => clearInterval(interval);
  }, [initialAmount]);

  const stableAllocation = lpState.rewardsCollected * 0.4;
  const stakingAllocation = lpState.rewardsCollected * 0.6;

  return (
    <div style={{ padding: 20, border: '1px solid #121b94', borderRadius: 10, marginTop: 20, backgroundColor: '#fff' }}>
      <h3 style={{ color: '#333', marginTop: 0 }}>🎯 LP Composition & Auto-compounding</h3>
      <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
        <div style={{ flex: 1, minWidth: 200 }}>
          <h4 style={{ color: '#333' }}>BNB Side</h4>
          <p style={{ color: '#333', fontSize: '18px', fontWeight: 'bold' }}>{lpState.bnbAmount.toFixed(6)} BNB</p>
          <p style={{ color: '#666' }}>${(lpState.bnbAmount * 800).toFixed(2)}</p>
        </div>
        
        <div style={{ flex: 1, minWidth: 200 }}>
          <h4 style={{ color: '#333' }}>USDC Side</h4>
          <p style={{ color: '#333', fontSize: '18px', fontWeight: 'bold' }}>{lpState.usdcAmount.toFixed(2)} USDC</p>
        </div>
        
        <div style={{ flex: 1, minWidth: 200 }}>
          <h4 style={{ color: '#333' }}>Earnings</h4>
          <p style={{ color: 'green' }}>+{lpState.feesCollected.toFixed(4)} USDC (Trading Fees)</p>
          <p style={{ color: 'blue' }}>+{lpState.rewardsCollected.toFixed(4)} USDC (Rewards)</p>
          <p style={{ color: '#333', fontWeight: 'bold' }}>Total LP Value: ${lpState.totalValue.toFixed(2)}</p>
          <p style={{ fontSize: 12, color: '#666' }}>Cycles: {lpState.cycles}</p>
        </div>
      </div>
      
      <div style={{ marginTop: 20, padding: 15, backgroundColor: '#f8f9fa', borderRadius: 8 }}>
        <h4 style={{ color: '#333', marginTop: 0 }}>🔄 Automatic Allocation of Rewards</h4>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
          <div>
            <p style={{ color: '#333', fontWeight: 'bold' }}>Stable Vault (40%)</p>
            <p style={{ color: 'green', fontWeight: 'bold' }}>+{stableAllocation.toFixed(4)} USDC</p>
          </div>
          <div>
            <p style={{ color: '#333', fontWeight: 'bold' }}>Staking Pool (60%)</p>
            <p style={{ color: 'blue', fontWeight: 'bold' }}>+{stakingAllocation.toFixed(4)} USDC</p>
          </div>
          <div>
            <p style={{ color: '#333', fontWeight: 'bold' }}>Total Auto-allocated</p>
            <p style={{ color: 'purple', fontWeight: 'bold' }}>+{lpState.rewardsCollected.toFixed(4)} USDC</p>
          </div>
        </div>
      </div>
      
      <p style={{ fontSize: 12, color: '#666', marginTop: 10 }}>
        🔄 Trading fees & rewards automatically compound into LP every 3 seconds (Simulation)
      </p>
    </div>
  );
}