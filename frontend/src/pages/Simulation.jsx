import { useState, useEffect } from 'react';
import LPAllocation from '../components/LPAllocation';
import TradingSimulator from '../components/TradingSimulator';
import PriceSimulator from '../components/PriceSimulator';

export default function Simulation() {
  const [simulationData, setSimulationData] = useState({
    cycle: 1,
    totalCycles: 20,
    initialAmount: 1000,
    currentLP: 1000,
    feesAccumulated: 0,
    rewardsAccumulated: 0,
    stableAllocated: 0,
    stakingAllocated: 0
  });

  useEffect(() => {
    // Auto-run simulation cycles
    const interval = setInterval(() => {
      if (simulationData.cycle < simulationData.totalCycles) {
        setSimulationData(prev => {
          const newFees = prev.feesAccumulated + Math.random() * 15;
          const newRewards = prev.rewardsAccumulated + Math.random() * 8;
          const newLP = prev.currentLP + newFees + newRewards;
          const stable = newRewards * 0.4;
          const staking = newRewards * 0.6;
          
          return {
            ...prev,
            cycle: prev.cycle + 1,
            currentLP: newLP,
            feesAccumulated: newFees,
            rewardsAccumulated: newRewards,
            stableAllocated: prev.stableAllocated + stable,
            stakingAllocated: prev.stakingAllocated + staking
          };
        });
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [simulationData.cycle]);

  return (
    <div style={{ 
      padding: '30px 40px', 
      maxWidth: 1200, 
      margin: '0 auto',
      backgroundColor: '#ffffff',
      minHeight: '100vh'
    }}>
      <h1 style={{ 
        color: '#2c3e50', 
        fontSize: '2.5rem',
        marginBottom: '30px',
        borderBottom: '3px solid #3498db',
        paddingBottom: '15px'
      }}>
        🔄 Complete Strategy Simulation
      </h1>
      
      {/* Simulation Progress */}
      <div style={{ 
        padding: '25px', 
        border: '1px solid #e0e0e0', 
        borderRadius: '12px', 
        marginBottom: '30px',
        backgroundColor: '#f8fafc',
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, color: '#2c3e50' }}>Simulation Progress</h3>
          <span style={{ 
            padding: '8px 20px', 
            backgroundColor: '#3498db', 
            color: 'white', 
            borderRadius: '25px',
            fontWeight: 'bold',
            fontSize: '14px'
          }}>
            Cycle {simulationData.cycle} / {simulationData.totalCycles}
          </span>
        </div>
        
        <div style={{ 
          height: '20px', 
          backgroundColor: '#e9ecef', 
          borderRadius: '10px',
          marginTop: '20px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${(simulationData.cycle / simulationData.totalCycles) * 100}%`,
            height: '100%',
            backgroundColor: '#2ecc71',
            transition: 'width 0.5s',
            borderRadius: '10px'
          }} />
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '25px', 
          marginTop: '25px' 
        }}>
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: '#6c757d', margin: '0', fontSize: '14px' }}>Initial Capital</p>
            <p style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '8px 0 0 0', color: '#2c3e50' }}>
              ${simulationData.initialAmount}
            </p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: '#6c757d', margin: '0', fontSize: '14px' }}>Current LP Value</p>
            <p style={{ 
              fontSize: '1.8rem', 
              fontWeight: 'bold', 
              margin: '8px 0 0 0', 
              color: '#27ae60' 
            }}>
              ${simulationData.currentLP.toFixed(2)}
            </p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: '#6c757d', margin: '0', fontSize: '14px' }}>Total Fees Earned</p>
            <p style={{ 
              fontSize: '1.8rem', 
              fontWeight: 'bold', 
              margin: '8px 0 0 0', 
              color: '#3498db' 
            }}>
              +${simulationData.feesAccumulated.toFixed(2)}
            </p>
          </div>
          <div style={{ textAlign: 'center' }}>
            <p style={{ color: '#6c757d', margin: '0', fontSize: '14px' }}>Total Rewards</p>
            <p style={{ 
              fontSize: '1.8rem', 
              fontWeight: 'bold', 
              margin: '8px 0 0 0', 
              color: '#9b59b6' 
            }}>
              +${simulationData.rewardsAccumulated.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      {/* Components */}
      <LPAllocation initialAmount={simulationData.initialAmount} />
      
      <TradingSimulator />
      
      <PriceSimulator />
      
      {/* Allocation Summary */}
      <div style={{ 
        padding: '25px', 
        border: '1px solid #e0e0e0', 
        borderRadius: '12px', 
        marginTop: '30px',
        backgroundColor: '#ffffff'
      }}>
        <h3 style={{ color: '#2c3e50', marginTop: '0', marginBottom: '20px' }}>📋 Auto-allocation Summary</h3>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '25px', 
          marginTop: '15px' 
        }}>
          <div style={{ 
            padding: '20px', 
            backgroundColor: '#e8f4fd', 
            borderRadius: '10px',
            borderLeft: '5px solid #6f42c1'
          }}>
            <h4 style={{ color: '#6f42c1', marginTop: '0', marginBottom: '10px' }}>Stable Vault (40%)</h4>
            <p style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '10px 0', color: '#6f42c1' }}>
              ${simulationData.stableAllocated.toFixed(2)}
            </p>
            <p style={{ fontSize: '14px', color: '#6c757d', margin: '0' }}>
              Protected against market volatility and impermanent loss
            </p>
          </div>
          <div style={{ 
            padding: '20px', 
            backgroundColor: '#fff3cd', 
            borderRadius: '10px',
            borderLeft: '5px solid #fd7e14'
          }}>
            <h4 style={{ color: '#fd7e14', marginTop: '0', marginBottom: '10px' }}>Staking Pool (60%)</h4>
            <p style={{ fontSize: '1.8rem', fontWeight: 'bold', margin: '10px 0', color: '#fd7e14' }}>
              ${simulationData.stakingAllocated.toFixed(2)}
            </p>
            <p style={{ fontSize: '14px', color: '#6c757d', margin: '0' }}>
              Earning additional yield and compounding growth
            </p>
          </div>
        </div>
        <div style={{ 
          marginTop: '20px', 
          padding: '15px', 
          backgroundColor: '#f8f9fa',
          borderRadius: '8px',
          textAlign: 'center'
        }}>
          <p style={{ margin: '0', fontSize: '16px', color: '#2c3e50' }}>
            Total auto-allocated: <b style={{ color: '#2ecc71', fontSize: '1.2rem' }}>
              ${(simulationData.stableAllocated + simulationData.stakingAllocated).toFixed(2)}
            </b>
          </p>
        </div>
      </div>
      
      {/* Simulation Info */}
      <div style={{ 
        marginTop: '40px', 
        padding: '25px', 
        border: '1px solid #3498db', 
        borderRadius: '12px',
        backgroundColor: '#e7f1ff'
      }}>
        <h4 style={{ color: '#2c3e50', marginTop: '0', marginBottom: '20px' }}>🎯 Simulation Parameters</h4>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '20px' 
        }}>
          <div>
            <p style={{ margin: '8px 0', color: '#2c3e50' }}>
              <b style={{ color: '#3498db' }}>Initial Capital:</b> ${simulationData.initialAmount}
            </p>
            <p style={{ margin: '8px 0', color: '#2c3e50' }}>
              <b style={{ color: '#3498db' }}>Trading Fee:</b> 0.25% per swap
            </p>
            <p style={{ margin: '8px 0', color: '#2c3e50' }}>
              <b style={{ color: '#3498db' }}>Reward Yield:</b> ~10% APY simulated
            </p>
          </div>
          <div>
            <p style={{ margin: '8px 0', color: '#2c3e50' }}>
              <b style={{ color: '#3498db' }}>Hedge Ratio:</b> 40% to Stable Vault
            </p>
            <p style={{ margin: '8px 0', color: '#2c3e50' }}>
              <b style={{ color: '#3498db' }}>Growth Ratio:</b> 60% to Staking
            </p>
            <p style={{ margin: '8px 0', color: '#2c3e50' }}>
              <b style={{ color: '#3498db' }}>BNB Price:</b> $800 (starting)
            </p>
          </div>
          <div>
            <p style={{ margin: '8px 0', color: '#2c3e50' }}>
              <b style={{ color: '#3498db' }}>Cycle Duration:</b> 2 seconds (simulated)
            </p>
            <p style={{ margin: '8px 0', color: '#2c3e50' }}>
              <b style={{ color: '#3498db' }}>Total Cycles:</b> 20
            </p>
            <p style={{ margin: '8px 0', color: '#2c3e50' }}>
              <b style={{ color: '#3498db' }}>Current Cycle:</b> {simulationData.cycle}
            </p>
          </div>
        </div>
        <div style={{ 
          marginTop: '25px', 
          padding: '15px', 
          backgroundColor: '#ffffff',
          borderRadius: '8px',
          borderLeft: '4px solid #ffc107'
        }}>
          <p style={{ 
            margin: '0', 
            fontSize: '14px', 
            color: '#856404',
            display: 'flex',
            alignItems: 'flex-start'
          }}>
            <span style={{ marginRight: '10px', fontSize: '16px' }}>⚠️</span>
            <span>
              <b>Note:</b> This is a demonstration simulation for hackathon purposes only.
              Real-world values will vary based on market conditions, liquidity, and trading volume.
              The simulation uses random values within realistic ranges.
            </span>
          </p>
        </div>
      </div>
      
      {/* Key Insights */}
      <div style={{ 
        marginTop: '40px', 
        padding: '25px', 
        border: '1px solid #2ecc71', 
        borderRadius: '12px',
        backgroundColor: '#e8f8f5'
      }}>
        <h4 style={{ color: '#2c3e50', marginTop: '0', marginBottom: '15px' }}>💡 Key Simulation Insights</h4>
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '20px' 
        }}>
          <div style={{ padding: '15px', backgroundColor: '#ffffff', borderRadius: '8px' }}>
            <p style={{ margin: '0', color: '#2c3e50', fontWeight: 'bold' }}>Auto-compounding Effect</p>
            <p style={{ margin: '8px 0 0 0', color: '#6c757d', fontSize: '14px' }}>
              Trading fees automatically compound back into LP, creating exponential growth over time.
            </p>
          </div>
          <div style={{ padding: '15px', backgroundColor: '#ffffff', borderRadius: '8px' }}>
            <p style={{ margin: '0', color: '#2c3e50', fontWeight: 'bold' }}>Systematic Hedging</p>
            <p style={{ margin: '8px 0 0 0', color: '#6c757d', fontSize: '14px' }}>
              40% of rewards create a buffer against impermanent loss while preserving upside exposure.
            </p>
          </div>
          <div style={{ padding: '15px', backgroundColor: '#ffffff', borderRadius: '8px' }}>
            <p style={{ margin: '0', color: '#2c3e50', fontWeight: 'bold' }}>Risk-adjusted Returns</p>
            <p style={{ margin: '8px 0 0 0', color: '#6c757d', fontSize: '14px' }}>
              Strategy demonstrates positive returns in both bullish and bearish market conditions.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}