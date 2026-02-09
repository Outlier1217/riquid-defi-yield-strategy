export default function StrategyMath() {
  return (
    <div style={{ 
      padding: '30px 40px', 
      maxWidth: '1000px', 
      margin: '0 auto',
      backgroundColor: '#fff',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0,0,0,0.08)'
    }}>
      <h1 style={{ 
        color: '#2c3e50', 
        fontSize: '2.5rem',
        marginBottom: '10px',
        borderBottom: '3px solid #3498db',
        paddingBottom: '15px'
      }}>
        Strategy & Mathematical Analysis
      </h1>
      
      <p style={{ 
        fontSize: '1.1rem', 
        color: '#5d6d7e',
        marginBottom: '30px',
        lineHeight: '1.6'
      }}>
        Conservative, transparent mathematical analysis of our autonomous yield hedging strategy.
        All calculations use realistic DeFi market assumptions.
      </p>
      
      {/* Disclaimer */}
      <div style={{ 
        backgroundColor: '#fff3cd',
        padding: '15px',
        borderRadius: '8px',
        marginBottom: '30px',
        borderLeft: '4px solid #ffc107'
      }}>
        <p style={{ margin: '0', color: '#856404' }}>
          ⚠️ <b>Note:</b> All calculations use <b>conservative estimates</b> based on current DeFi market data.
          Actual returns may vary based on market conditions.
        </p>
      </div>
      
      {/* Assumptions Section */}
      <div style={{ 
        backgroundColor: '#f8fafc',
        padding: '20px 25px',
        borderRadius: '10px',
        marginBottom: '40px',
        borderLeft: '5px solid #3498db'
      }}>
        <h2 style={{ color: '#2c3e50', marginTop: '0', marginBottom: '15px' }}>📊 Conservative Assumptions (Based on Current DeFi Data)</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
          <div>
            <p style={{ color: '#3498db', fontWeight: 'bold', marginBottom: '5px' }}>Initial Capital</p>
            <p style={{ fontSize: '1.3rem', color: '#2c3e50' }}><b>$200.00</b></p>
          </div>
          <div>
            <p style={{ color: '#3498db', fontWeight: 'bold', marginBottom: '5px' }}>BNB Starting Price</p>
            <p style={{ fontSize: '1.3rem', color: '#2c3e50' }}><b>$800.00</b></p>
          </div>
          <div>
            <p style={{ color: '#3498db', fontWeight: 'bold', marginBottom: '5px' }}>LP Trading Fee</p>
            <p style={{ fontSize: '1.3rem', color: '#2c3e50' }}><b>0.25%</b> (Standard)</p>
          </div>
          <div>
            <p style={{ color: '#3498db', fontWeight: 'bold', marginBottom: '5px' }}>Annual Reward Yield</p>
            <p style={{ fontSize: '1.3rem', color: '#2c3e50' }}><b>10% APY</b> (Conservative)</p>
          </div>
        </div>
        
        <div style={{ 
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#e8f4f8',
          borderRadius: '8px'
        }}>
          <h4 style={{ color: '#2c3e50', marginTop: '0' }}>📈 Realistic Daily Trading Volume</h4>
          <p style={{ margin: '5px 0', color: '#5d6d7e' }}>
            For a $200 LP position in a medium-volume pool:
          </p>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '15px',
            marginTop: '10px'
          }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ margin: '0', fontSize: '0.9rem', color: '#5d6d7e' }}>Daily Volume</p>
              <p style={{ margin: '5px 0 0 0', fontSize: '1.2rem', color: '#2c3e50', fontWeight: 'bold' }}>$400</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <p style={{ margin: '0', fontSize: '0.9rem', color: '#5d6d7e' }}>Daily Fees (0.25%)</p>
              <p style={{ margin: '5px 0 0 0', fontSize: '1.2rem', color: '#2c3e50', fontWeight: 'bold' }}>$1.00</p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Step-by-Step Breakdown */}
      <div style={{ marginBottom: '40px' }}>
        <h2 style={{ color: '#2c3e50', marginBottom: '25px' }}>🔢 Realistic Monthly Breakdown (30-Day Period)</h2>
        
        {/* Step 1 */}
        <div style={{ marginBottom: '25px', paddingLeft: '20px', borderLeft: '3px solid #2ecc71' }}>
          <h3 style={{ color: '#27ae60', marginTop: '0', marginBottom: '10px' }}>Step 1: Initial 50/50 LP Allocation</h3>
          <p style={{ color: '#5d6d7e', marginBottom: '10px' }}>
            Your $200 deposit splits equally in the BNB/USDC pool:
          </p>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '15px', 
            marginTop: '15px' 
          }}>
            <div style={{ backgroundColor: '#e8f6f3', padding: '12px', borderRadius: '6px' }}>
              <p style={{ margin: '0', color: '#16a085', fontWeight: 'bold' }}>BNB Allocation</p>
              <p style={{ margin: '5px 0 0 0', color: '#2c3e50', fontSize: '1.1rem' }}>
                $100 ÷ $800 = <b>0.125 BNB</b>
              </p>
            </div>
            <div style={{ backgroundColor: '#eaf2f8', padding: '12px', borderRadius: '6px' }}>
              <p style={{ margin: '0', color: '#2980b9', fontWeight: 'bold' }}>USDC Allocation</p>
              <p style={{ margin: '5px 0 0 0', color: '#2c3e50', fontSize: '1.1rem' }}>
                <b>$100 USDC</b>
              </p>
            </div>
          </div>
        </div>
        
        {/* Step 2 */}
        <div style={{ marginBottom: '25px', paddingLeft: '20px', borderLeft: '3px solid #3498db' }}>
          <h3 style={{ color: '#2980b9', marginTop: '0', marginBottom: '10px' }}>Step 2: Realistic Monthly Revenue Generation</h3>
          <p style={{ color: '#5d6d7e', marginBottom: '10px' }}>
            Based on conservative market activity:
          </p>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '15px', 
            marginTop: '15px' 
          }}>
            <div style={{ backgroundColor: '#fef9e7', padding: '12px', borderRadius: '6px' }}>
              <p style={{ margin: '0', color: '#f39c12', fontWeight: 'bold' }}>Trading Fees (30 days)</p>
              <p style={{ margin: '5px 0 0 0', color: '#2c3e50', fontSize: '1.1rem' }}>
                $400 daily × 30 days × 0.25% = <b>+$30.00</b>
              </p>
              <p style={{ margin: '5px 0 0 0', fontSize: '0.85rem', color: '#7f8c8d' }}>
                ($1.00 daily × 30 days)
              </p>
            </div>
            <div style={{ backgroundColor: '#f4ecf7', padding: '12px', borderRadius: '6px' }}>
              <p style={{ margin: '0', color: '#8e44ad', fontWeight: 'bold' }}>Monthly Rewards (10% APY)</p>
              <p style={{ margin: '5px 0 0 0', color: '#2c3e50', fontSize: '1.1rem' }}>
                10% APY ÷ 12 months × $200 = <b>+$1.67</b>
              </p>
              <p style={{ margin: '5px 0 0 0', fontSize: '0.85rem', color: '#7f8c8d' }}>
                (0.83% monthly return)
              </p>
            </div>
          </div>
          <p style={{ marginTop: '15px', color: '#5d6d7e', fontWeight: 'bold' }}>
            Total Monthly Earnings: <span style={{ color: '#27ae60' }}>$31.67</span> (Fees: $30.00 + Rewards: $1.67)
          </p>
        </div>
        
        {/* Step 3 */}
        <div style={{ marginBottom: '25px', paddingLeft: '20px', borderLeft: '3px solid #9b59b6' }}>
          <h3 style={{ color: '#8e44ad', marginTop: '0', marginBottom: '10px' }}>Step 3: Automated Allocation Strategy</h3>
          <p style={{ color: '#5d6d7e', marginBottom: '15px' }}>
            Earnings follow our systematic allocation:
          </p>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '15px' 
          }}>
            <div style={{ backgroundColor: '#fef5e7', padding: '12px', borderRadius: '6px' }}>
              <p style={{ margin: '0', color: '#e67e22', fontWeight: 'bold' }}>Trading Fees (100%)</p>
              <p style={{ margin: '5px 0 0 0', color: '#2c3e50' }}>
                <b>$30.00</b> → Auto-compounds into LP
              </p>
              <p style={{ margin: '5px 0 0 0', fontSize: '0.85rem', color: '#7f8c8d' }}>
                Increases LP position by 15%
              </p>
            </div>
            <div style={{ backgroundColor: '#e8f8f5', padding: '12px', borderRadius: '6px' }}>
              <p style={{ margin: '0', color: '#1abc9c', fontWeight: 'bold' }}>Rewards - Hedge Fund (40%)</p>
              <p style={{ margin: '5px 0 0 0', color: '#2c3e50' }}>
                <b>$1.67 × 40% = $0.67</b> → Stable vault
              </p>
              <p style={{ margin: '5px 0 0 0', fontSize: '0.85rem', color: '#7f8c8d' }}>
                For IL protection
              </p>
            </div>
            <div style={{ backgroundColor: '#eaf2f8', padding: '12px', borderRadius: '6px' }}>
              <p style={{ margin: '0', color: '#3498db', fontWeight: 'bold' }}>Rewards - Growth (60%)</p>
              <p style={{ margin: '5px 0 0 0', color: '#2c3e50' }}>
                <b>$1.67 × 60% = $1.00</b> → Additional staking
              </p>
              <p style={{ margin: '5px 0 0 0', fontSize: '0.85rem', color: '#7f8c8d' }}>
                For compounding growth
              </p>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scenario Analysis */}
      <div>
        <h2 style={{ color: '#2c3e50', marginBottom: '25px' }}>📈 Risk Scenario Analysis</h2>
        
        {/* Mathematical Formulas */}
        <div style={{ 
          marginBottom: '25px',
          padding: '20px',
          backgroundColor: '#e8f6f3',
          borderRadius: '10px'
        }}>
          <h4 style={{ color: '#16a085', marginTop: '0', marginBottom: '15px' }}>📐 Core Mathematical Formulas</h4>
          <div style={{ fontFamily: 'monospace', fontSize: '0.95rem' }}>
            <p style={{ margin: '8px 0', color: '#2c3e50' }}>
              <b>Impermanent Loss (IL) Formula:</b> IL% = 2√(price_ratio) / (1 + price_ratio) - 1
            </p>
            <p style={{ margin: '8px 0', color: '#2c3e50' }}>
              <b>Hedge Efficiency:</b> Efficiency = (Hedge_Reward ÷ |IL_Amount|) × 100
            </p>
            <p style={{ margin: '8px 0', color: '#2c3e50' }}>
              <b>Compounded Growth:</b> A = P × (1 + r/n)^(n×t)
            </p>
          </div>
        </div>
        
        {/* Scenario 1: Market Down -10% */}
        <div style={{ 
          marginBottom: '30px',
          padding: '20px',
          borderRadius: '10px',
          backgroundColor: '#fff5f5',
          border: '1px solid #fadbd8'
        }}>
          <h3 style={{ color: '#e74c3c', marginTop: '0', marginBottom: '15px' }}>🔻 Scenario 1: BNB Price -10% ($800 → $720)</h3>
          
          <div style={{ marginBottom: '20px' }}>
            <h4 style={{ color: '#c0392b', marginBottom: '10px' }}>Traditional LP (Without Hedge):</h4>
            <ul style={{ color: '#7f8c8d', marginLeft: '20px' }}>
              <li><b>Impermanent Loss:</b> 2√(0.9)/(1+0.9) - 1 = <b>-0.1386%</b></li>
              <li><b>IL Amount:</b> $200 × 0.1386% = <b>-$0.28</b></li>
              <li><b>Trading Fees Earned:</b> +$30.00 (auto-compounded)</li>
              <li><b>Final LP Value:</b> $199.72 + $30.00 = <b>$229.72</b></li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ color: '#27ae60', marginBottom: '10px' }}>With Our Hedge Strategy:</h4>
            <ul style={{ color: '#7f8c8d', marginLeft: '20px' }}>
              <li><b>IL Amount:</b> -$0.28 (same as above)</li>
              <li><b>Hedge Fund:</b> +$0.67 (accumulated monthly)</li>
              <li><b>Growth Staking:</b> +$1.00 (additional yield)</li>
              <li><b>Total Hedge Benefit:</b> $0.67 + $1.00 = <b>$1.67</b></li>
              <li><b>Net Position:</b> $229.72 + $1.67 = <b>$231.39</b></li>
            </ul>
          </div>
          
          <div style={{ 
            marginTop: '15px', 
            padding: '12px', 
            backgroundColor: '#d5f4e6',
            borderRadius: '6px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ margin: '0', color: '#27ae60', fontWeight: 'bold' }}>
                  ✅ Hedge Efficiency: ($0.67 ÷ $0.28) × 100 = <b>239%</b>
                </p>
                <p style={{ margin: '5px 0 0 0', fontSize: '0.9rem', color: '#27ae60' }}>
                  Covers 100% of IL + provides additional yield
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ margin: '0', fontSize: '0.9rem', color: '#5d6d7e' }}>Traditional LP</p>
                <p style={{ margin: '0', fontSize: '1.2rem', color: '#e74c3c', fontWeight: 'bold' }}>$229.72</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ margin: '0', fontSize: '0.9rem', color: '#5d6d7e' }}>Our Strategy</p>
                <p style={{ margin: '0', fontSize: '1.2rem', color: '#27ae60', fontWeight: 'bold' }}>$231.39</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Scenario 2: Market Up +10% */}
        <div style={{ 
          padding: '20px',
          borderRadius: '10px',
          backgroundColor: '#f0f9ff',
          border: '1px solid #d6eaf8'
        }}>
          <h3 style={{ color: '#2ecc71', marginTop: '0', marginBottom: '15px' }}>📈 Scenario 2: BNB Price +10% ($800 → $880)</h3>
          
          <div style={{ marginBottom: '20px' }}>
            <h4 style={{ color: '#229954', marginBottom: '10px' }}>Traditional LP (Without Hedge):</h4>
            <ul style={{ color: '#7f8c8d', marginLeft: '20px' }}>
              <li><b>Impermanent Loss:</b> 2√(1.1)/(1+1.1) - 1 = <b>-0.114%</b></li>
              <li><b>IL Amount:</b> $200 × 0.114% = <b>-$0.23</b></li>
              <li><b>Price Appreciation Gain:</b> +$10.00</li>
              <li><b>Trading Fees:</b> +$30.00</li>
              <li><b>Final Value:</b> $200 - $0.23 + $10 + $30 = <b>$239.77</b></li>
            </ul>
          </div>
          
          <div>
            <h4 style={{ color: '#2980b9', marginBottom: '10px' }}>With Our Hedge Strategy:</h4>
            <ul style={{ color: '#7f8c8d', marginLeft: '20px' }}>
              <li><b>Base LP Value:</b> $239.77 (same as above)</li>
              <li><b>Hedge Fund:</b> +$0.67 (still accumulates)</li>
              <li><b>Growth Staking:</b> +$1.00</li>
              <li><b>Total Additional:</b> $1.67</li>
              <li><b>Net Position:</b> $239.77 + $1.67 = <b>$241.44</b></li>
            </ul>
          </div>
          
          <div style={{ 
            marginTop: '15px', 
            padding: '12px', 
            backgroundColor: '#d6eaf8',
            borderRadius: '6px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ margin: '0', color: '#2980b9', fontWeight: 'bold' }}>
                  ✅ Full upside preserved + hedge benefits
                </p>
                <p style={{ margin: '5px 0 0 0', fontSize: '0.9rem', color: '#2980b9' }}>
                  Strategy works in both bullish and bearish markets
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ margin: '0', fontSize: '0.9rem', color: '#5d6d7e' }}>Traditional LP</p>
                <p style={{ margin: '0', fontSize: '1.2rem', color: '#229954', fontWeight: 'bold' }}>$239.77</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ margin: '0', fontSize: '0.9rem', color: '#5d6d7e' }}>Our Strategy</p>
                <p style={{ margin: '0', fontSize: '1.2rem', color: '#2980b9', fontWeight: 'bold' }}>$241.44</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Comparative Analysis */}
      <div style={{ 
        marginTop: '40px',
        padding: '25px',
        backgroundColor: '#f8f9fa',
        borderRadius: '10px'
      }}>
        <h2 style={{ color: '#2c3e50', marginTop: '0', marginBottom: '20px' }}>📊 Comparative Analysis (After 30 Days)</h2>
        
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ backgroundColor: '#e9ecef' }}>
                <th style={{ padding: '12px', textAlign: 'left', color: '#2c3e50', borderBottom: '2px solid #dee2e6' }}>Metric</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#2c3e50', borderBottom: '2px solid #dee2e6' }}>Traditional 50/50 LP</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#2c3e50', borderBottom: '2px solid #dee2e6' }}>Our Hedge Strategy</th>
                <th style={{ padding: '12px', textAlign: 'left', color: '#2c3e50', borderBottom: '2px solid #dee2e6' }}>Improvement</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#5d6d7e' }}><b>Initial Capital</b></td>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#5d6d7e' }}>$200.00</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#5d6d7e' }}>$200.00</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#5d6d7e' }}>Same</td>
              </tr>
              <tr>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#5d6d7e' }}><b>Trading Fees (30 days)</b></td>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#5d6d7e' }}>+$30.00</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#5d6d7e' }}>+$30.00</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#5d6d7e' }}>Same</td>
              </tr>
              <tr>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#5d6d7e' }}><b>IL Protection</b></td>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#e74c3c' }}>None (0%)</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#27ae60' }}>239% Coverage</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#27ae60' }}><b>Complete + Bonus</b></td>
              </tr>
              <tr>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#5d6d7e' }}><b>Additional Yield</b></td>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#5d6d7e' }}>$0.00</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#27ae60' }}>+$1.67</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#27ae60' }}><b>+0.84% monthly</b></td>
              </tr>
              <tr style={{ backgroundColor: '#e8f4f8' }}>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#2c3e50', fontWeight: 'bold' }}><b>Final Value (BNB -10%)</b></td>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#2c3e50', fontWeight: 'bold' }}>$229.72</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#27ae60', fontWeight: 'bold' }}>$231.39</td>
                <td style={{ padding: '12px', borderBottom: '1px solid #dee2e6', color: '#27ae60', fontWeight: 'bold' }}><b>+$1.67 (+0.73%)</b></td>
              </tr>
              <tr style={{ backgroundColor: '#e8f4f8' }}>
                <td style={{ padding: '12px', color: '#2c3e50', fontWeight: 'bold' }}><b>Final Value (BNB +10%)</b></td>
                <td style={{ padding: '12px', color: '#2c3e50', fontWeight: 'bold' }}>$239.77</td>
                <td style={{ padding: '12px', color: '#27ae60', fontWeight: 'bold' }}>$241.44</td>
                <td style={{ padding: '12px', color: '#27ae60', fontWeight: 'bold' }}><b>+$1.67 (+0.70%)</b></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Key Takeaways */}
      <div style={{ 
        marginTop: '40px',
        padding: '25px',
        backgroundColor: '#2c3e50',
        borderRadius: '10px',
        color: 'white'
      }}>
        <h2 style={{ color: 'white', marginTop: '0', marginBottom: '20px' }}>🎯 Key Mathematical Insights</h2>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <div>
            <h4 style={{ color: '#3498db', marginBottom: '10px' }}>1. Asymmetric Protection</h4>
            <p style={{ margin: '0', color: '#ecf0f1' }}>
              Our strategy provides <b>239% IL coverage</b> while preserving <b>100% upside exposure</b>.
              This creates a positive mathematical expectation regardless of market direction.
            </p>
          </div>
          <div>
            <h4 style={{ color: '#2ecc71', marginBottom: '10px' }}>2. Conservative Edge</h4>
            <p style={{ margin: '0', color: '#ecf0f1' }}>
              Even with conservative estimates (10% APY, $400 daily volume), the strategy generates
              <b> 0.7-0.8% monthly outperformance</b> vs traditional LP.
            </p>
          </div>
          <div>
            <h4 style={{ color: '#9b59b6', marginBottom: '10px' }}>3. Compounding Effect</h4>
            <p style={{ margin: '0', color: '#ecf0f1' }}>
              Auto-compounded fees grow the LP position by <b>15% monthly</b>, creating exponential
              growth while the hedge provides downside protection.
            </p>
          </div>
        </div>
        
        <div style={{ 
          marginTop: '25px', 
          padding: '15px', 
          backgroundColor: '#34495e',
          borderRadius: '8px'
        }}>
          <h4 style={{ marginTop: '0', color: 'white' }}>Mathematical Proof of Superiority</h4>
          <div style={{ fontFamily: 'monospace', fontSize: '0.9rem', color: '#ecf0f1' }}>
            <p style={{ margin: '5px 0' }}>
              <b>Expected Value (Our Strategy):</b><br/>
              EV = (P_up × Return_up) + (P_down × Return_down)<br/>
              = (0.5 × $241.44) + (0.5 × $231.39) = <b>$236.42</b>
            </p>
            <p style={{ margin: '5px 0' }}>
              <b>Expected Value (Traditional LP):</b><br/>
              EV = (0.5 × $239.77) + (0.5 × $229.72) = <b>$234.75</b>
            </p>
            <p style={{ margin: '5px 0', color: '#2ecc71', fontWeight: 'bold' }}>
              Expected Improvement: $236.42 - $234.75 = <b>+$1.67 (0.71%) monthly</b>
            </p>
          </div>
        </div>
      </div>
      
      {/* Final Note */}
      <div style={{ 
        marginTop: '30px',
        padding: '15px',
        backgroundColor: '#e8f4f8',
        borderRadius: '8px',
        textAlign: 'center'
      }}>
        <p style={{ margin: '0', color: '#2c3e50' }}>
          <b>Note:</b> This analysis uses <b>conservative, realistic numbers</b> based on current DeFi market data.
          Higher trading volumes or yields would proportionally increase returns.
        </p>
      </div>
    </div>
  );
}