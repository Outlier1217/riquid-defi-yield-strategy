import { useState } from 'react';

export default function PriceSimulator({ onPriceChange }) {
  const [bnbPrice, setBnbPrice] = useState(800);

  const simulateMarket = (changePercent) => {
    const newPrice = bnbPrice * (1 + changePercent / 100);
    setBnbPrice(newPrice.toFixed(2));
    onPriceChange && onPriceChange(changePercent, newPrice);
  };

  return (
    <div style={{ padding: 20, border: '1px solid #329abc', borderRadius: 10, marginTop: 20, backgroundColor: '#fff' }}>
      <h3 style={{ color: '#333', marginTop: 0 }}>📈 Market Simulator (For Hackathon Only)</h3>
      <div style={{ 
        padding: 15, 
        backgroundColor: '#f8f9fa', 
        borderRadius: 8,
        marginBottom: 15
      }}>
        <p style={{ margin: 0, color: '#333' }}>
          <b>Current BNB Price:</b> <span style={{ color: '#007bff', fontSize: '1.2em', fontWeight: 'bold' }}>
            ${bnbPrice} USDC
          </span>
        </p>
        <p style={{ margin: '5px 0 0 0', fontSize: 12, color: '#666' }}>
          ⚠️ This is a simulation only. 1 BNB = {bnbPrice} USDC
        </p>
      </div>
      
      <div style={{ marginTop: 15 }}>
        <p style={{ marginBottom: 10, color: '#333' }}>Simulate BNB price movement:</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button 
            onClick={() => simulateMarket(-20)}
            style={{ 
              padding: '10px 15px', 
              backgroundColor: '#dc3545', 
              color: 'white', 
              border: 'none', 
              borderRadius: 5,
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            BNB -20%
          </button>
          <button 
            onClick={() => simulateMarket(-10)}
            style={{ 
              padding: '10px 15px', 
              backgroundColor: '#fd7e14', 
              color: 'white', 
              border: 'none', 
              borderRadius: 5,
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            BNB -10%
          </button>
          <button 
            onClick={() => simulateMarket(-5)}
            style={{ 
              padding: '10px 15px', 
              backgroundColor: '#ffc107', 
              color: 'black', 
              border: 'none', 
              borderRadius: 5,
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            BNB -5%
          </button>
          <button 
            onClick={() => simulateMarket(5)}
            style={{ 
              padding: '10px 15px', 
              backgroundColor: '#28a745', 
              color: 'white', 
              border: 'none', 
              borderRadius: 5,
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            BNB +5%
          </button>
          <button 
            onClick={() => simulateMarket(10)}
            style={{ 
              padding: '10px 15px', 
              backgroundColor: '#20c997', 
              color: 'white', 
              border: 'none', 
              borderRadius: 5,
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            BNB +10%
          </button>
          <button 
            onClick={() => simulateMarket(20)}
            style={{ 
              padding: '10px 15px', 
              backgroundColor: '#17a2b8', 
              color: 'white', 
              border: 'none', 
              borderRadius: 5,
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            BNB +20%
          </button>
        </div>
      </div>
      
      <div style={{ marginTop: 15, padding: 10, backgroundColor: '#fff3cd', borderRadius: 5 }}>
        <p style={{ margin: 0, fontSize: 12, color: '#856404' }}>
          ℹ️ This simulator shows how your LP position reacts to BNB price changes. 
          Real hedge strategy protects against downside while preserving upside.
        </p>
      </div>
    </div>
  );
}