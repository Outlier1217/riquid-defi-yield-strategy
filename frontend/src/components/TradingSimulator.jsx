import { useState, useEffect } from 'react';

export default function TradingSimulator() {
  const [trades, setTrades] = useState([]);

  useEffect(() => {
    const initialTrades = Array.from({ length: 5 }, (_, i) => ({
      id: i,
      type: Math.random() > 0.5 ? 'BUY' : 'SELL',
      amount: (Math.random() * 10).toFixed(2),
      price: (800 + Math.random() * 40 - 20).toFixed(2),
      time: `00:0${i}:00`
    }));
    setTrades(initialTrades);

    const interval = setInterval(() => {
      const newTrade = {
        id: trades.length,
        type: Math.random() > 0.5 ? 'BUY' : 'SELL',
        amount: (Math.random() * 15).toFixed(2),
        price: (800 + Math.random() * 50 - 25).toFixed(2),
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
      };
      
      setTrades(prev => [newTrade, ...prev.slice(0, 9)]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: 20, border: '1px solid #7c2828', borderRadius: 10, marginTop: 20, backgroundColor: '#fff' }}>
      <h3 style={{ color: '#333', marginTop: 0 }}>📊 Live Trading Simulation (BNB/USDC)</h3>
      <p style={{ fontSize: 12, color: '#666', marginBottom: 15 }}>
        Simulated trading activity generating 0.25% fees for your LP position
      </p>
      
      <div style={{ maxHeight: 300, overflowY: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8f9fa' }}>
              <th style={{ padding: '10px', textAlign: 'left', color: '#333' }}>Time</th>
              <th style={{ padding: '10px', textAlign: 'left', color: '#333' }}>Type</th>
              <th style={{ padding: '10px', textAlign: 'left', color: '#333' }}>BNB Amount</th>
              <th style={{ padding: '10px', textAlign: 'left', color: '#333' }}>Price (USDC)</th>
              <th style={{ padding: '10px', textAlign: 'left', color: '#333' }}>Fee Earned</th>
            </tr>
          </thead>
          <tbody>
            {trades.map(trade => (
              <tr key={trade.id} style={{ borderBottom: '1px solid #eee' }}>
                <td style={{ padding: '10px', color: '#333' }}>{trade.time}</td>
                <td style={{ padding: '10px', color: trade.type === 'BUY' ? 'green' : 'red', fontWeight: 'bold' }}>
                  {trade.type}
                </td>
                <td style={{ padding: '10px', color: '#333' }}>{trade.amount} BNB</td>
                <td style={{ padding: '10px', color: '#333' }}>${trade.price}</td>
                <td style={{ padding: '10px', color: 'green', fontWeight: 'bold' }}>
                  +${(trade.amount * trade.price * 0.0025).toFixed(4)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      <div style={{ marginTop: 15, padding: 10, backgroundColor: '#e8f4fd', borderRadius: 5 }}>
        <p style={{ margin: 0, fontSize: 14, color: '#333' }}>
          💰 <b>Total Fees Generated:</b> ${(trades.reduce((sum, trade) => 
            sum + (trade.amount * trade.price * 0.0025), 0)).toFixed(6)}
        </p>
      </div>
    </div>
  );
}