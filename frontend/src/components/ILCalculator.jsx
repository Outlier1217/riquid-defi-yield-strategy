import { useState, useEffect } from "react";

const BASE_PRICE = 800; // initial BNB price

export default function ILCalculator({ initialAmount, priceChange, newPrice }) {
  const [result, setResult] = useState(null);

  useEffect(() => {
    if (!initialAmount || initialAmount <= 0) return;

    // ================================
    // 1️⃣ PRICE RATIO
    // ================================
    const priceRatio = newPrice / BASE_PRICE;

    // ================================
    // 2️⃣ IMPERMANENT LOSS % (CORRECT)
    // ================================
    // IL formula for 50/50 AMM
    const ilFraction = (2 * Math.sqrt(priceRatio)) / (1 + priceRatio) - 1;
    const ilPercent = ilFraction * 100;

    // ================================
    // 3️⃣ VALUE CALCULATIONS (FIXED)
    // ================================
    const initialValue = parseFloat(initialAmount);

    // HODL value (just holding without LP)
    const hodlValue = (initialValue / 2) * priceRatio + (initialValue / 2);

    // LP value after price change (with IL)
    const lpValue = initialValue + (initialValue * ilFraction);

    // IL in dollars
    const ilAmount = lpValue - hodlValue; // This will be negative

    // ================================
    // 4️⃣ HEDGE REWARD (MORE REALISTIC)
    // ================================
    // More realistic: 8% APY, 30 days, 40% allocation
    const hedgeReward = initialValue * 0.08 * (30 / 365) * 0.4;

    // ================================
    // 5️⃣ NET IMPACT
    // ================================
    const netImpact = hedgeReward + ilAmount;

    // ================================
    // 6️⃣ EFFECTIVENESS (FIXED)
    // ================================
    let hedgeEffectiveness;
    if (ilAmount >= 0) {
      hedgeEffectiveness = "N/A (No IL)";
    } else if (Math.abs(ilAmount) < 0.01) {
      hedgeEffectiveness = "∞";
    } else {
      const effectiveness = (hedgeReward / Math.abs(ilAmount)) * 100;
      hedgeEffectiveness = Math.min(effectiveness, 500).toFixed(1); // Cap at 500%
    }

    // Final value with hedge
    const finalValueWithHedge = (hodlValue + netImpact).toFixed(2);

    setResult({
      ilPercent: Math.abs(ilPercent).toFixed(4),
      ilAmount: Math.abs(ilAmount).toFixed(2),
      hodlValue: hodlValue.toFixed(2),
      lpValue: lpValue.toFixed(2),
      hedgeReward: hedgeReward.toFixed(2),
      netImpact: netImpact.toFixed(2),
      hedgeEffectiveness,
      finalValueWithHedge,
    });
  }, [initialAmount, priceChange, newPrice]);

  if (!result) return null;

  // Determine colors based on price change
  const isPriceDown = priceChange < 0;
  
  // FIXED COLOR SCHEME - Text visible hone wala
  const containerBg = isPriceDown ? "#fff0f0" : "#f0fff4";
  const containerBorder = isPriceDown ? "#ffcccc" : "#c6ffc6";
  const conclusionBg = isPriceDown ? "#ffe6e6" : "#e6ffe6";

  return (
    <div
      style={{
        padding: "20px",
        border: `2px solid ${containerBorder}`,
        borderRadius: "10px",
        marginTop: "20px",
        backgroundColor: containerBg,
        color: "#333", // Dark text for visibility
      }}
    >
      <h3 style={{ color: isPriceDown ? "#d32f2f" : "#2e7d32", marginTop: 0 }}>
        🛡️ Hedge Strategy Impact Analysis
      </h3>
      <p style={{ color: "#555" }}>
        BNB price changed by{" "}
        <b style={{ color: isPriceDown ? "#d32f2f" : "#2e7d32" }}>
          {priceChange}%
        </b>{" "}
        (${newPrice})
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        {/* WITHOUT STRATEGY */}
        <div
          style={{
            padding: "15px",
            backgroundColor: "#f8f9fa",
            borderRadius: "8px",
            border: "1px solid #dee2e6",
          }}
        >
          <h4 style={{ color: "#495057", marginTop: 0 }}>📉 Without Strategy</h4>
          <p style={{ color: "#6c757d", margin: "8px 0" }}>
            <b>Impermanent Loss:</b> -{result.ilPercent}%
          </p>
          <p style={{ color: "#6c757d", margin: "8px 0" }}>
            <b>IL Amount:</b> -${result.ilAmount}
          </p>
          <p style={{ color: "#6c757d", margin: "8px 0" }}>
            <b>Final Value:</b> ${result.lpValue}
          </p>
          <p style={{ fontSize: "12px", color: "#adb5bd", margin: "8px 0" }}>
            (HODL Value: ${result.hodlValue})
          </p>
        </div>

        {/* WITH STRATEGY */}
        <div
          style={{
            padding: "15px",
            backgroundColor: "#e8f4fd",
            borderRadius: "8px",
            border: "1px solid #c6e0ff",
          }}
        >
          <h4 style={{ color: "#0d6efd", marginTop: 0 }}>🛡️ With Our Strategy</h4>
          <p style={{ color: "#0d6efd", margin: "8px 0" }}>
            <b>Hedge Reward:</b> +${result.hedgeReward}
          </p>
          <p style={{ color: "#0d6efd", margin: "8px 0" }}>
            <b>Net Impact:</b>{" "}
            <span
              style={{
                color: parseFloat(result.netImpact) > 0 ? "#198754" : "#dc3545",
                fontWeight: "bold",
              }}
            >
              {parseFloat(result.netImpact) > 0 ? "+" : ""}${result.netImpact}
            </span>
          </p>
          <p style={{ color: "#0d6efd", margin: "8px 0" }}>
            <b>Final Value:</b>{" "}
            <span style={{ color: "#198754", fontWeight: "bold" }}>
              ${result.finalValueWithHedge}
            </span>
          </p>
        </div>

        {/* EFFICIENCY */}
        <div
          style={{
            padding: "15px",
            backgroundColor: "#fff3cd",
            borderRadius: "8px",
            border: "1px solid #ffc107",
          }}
        >
          <h4 style={{ color: "#664d03", marginTop: 0 }}>📊 Efficiency Analysis</h4>
          <p style={{ color: "#664d03", margin: "8px 0" }}>
            <b>Hedge Effectiveness:</b> {result.hedgeEffectiveness}%
          </p>
          <div style={{ fontSize: "13px", color: "#856404", margin: "8px 0" }}>
            {result.hedgeEffectiveness === "∞" || 
             result.hedgeEffectiveness === "N/A (No IL)" ? (
              <span>✅ Perfect hedge coverage</span>
            ) : parseFloat(result.hedgeEffectiveness) >= 100 ? (
              <span>✅ Full protection + profit</span>
            ) : parseFloat(result.hedgeEffectiveness) >= 50 ? (
              <span>🟡 Good protection</span>
            ) : (
              <span>⚠️ Partial protection</span>
            )}
          </div>
          <p style={{ fontSize: "12px", color: "#856404", margin: "8px 0" }}>
            {result.hedgeEffectiveness !== "∞" && 
             result.hedgeEffectiveness !== "N/A (No IL)" &&
             `Covers ${Math.min(parseFloat(result.hedgeEffectiveness), 100).toFixed(1)}% of IL`}
          </p>
        </div>
      </div>

      <div
        style={{
          marginTop: "15px",
          padding: "15px",
          backgroundColor: conclusionBg,
          borderRadius: "8px",
          border: `1px solid ${isPriceDown ? "#f5c6cb" : "#c3e6cb"}`,
        }}
      >
        <h4 style={{ 
          color: isPriceDown ? "#721c24" : "#155724", 
          marginTop: 0,
          marginBottom: "10px"
        }}>
          📝 Conclusion
        </h4>
        <ul style={{ 
          color: isPriceDown ? "#721c24" : "#155724", 
          margin: 0,
          paddingLeft: "20px"
        }}>
          <li style={{ marginBottom: "8px" }}>
            <b>Without hedge:</b> You lose{" "}
            <b style={{ color: "#dc3545" }}>${result.ilAmount}</b> to impermanent loss
          </li>
          <li style={{ marginBottom: "8px" }}>
            <b>With 40% stable hedge:</b> You earn{" "}
            <b style={{ color: "#198754" }}>${result.hedgeReward}</b> from rewards
          </li>
          <li style={{ marginBottom: "8px" }}>
            <b>Net result:</b>{" "}
            <b
              style={{
                color: parseFloat(result.netImpact) > 0 ? "#198754" : "#dc3545",
              }}
            >
              {parseFloat(result.netImpact) > 0 ? "Profit" : "Reduced Loss"} of $
              {Math.abs(parseFloat(result.netImpact)).toFixed(2)}
            </b>
          </li>
          {result.hedgeEffectiveness !== "∞" && 
           result.hedgeEffectiveness !== "N/A (No IL)" && (
            <li>
              <b>Hedge coverage:</b>{" "}
              {Math.min(parseFloat(result.hedgeEffectiveness), 100).toFixed(1)}% of IL covered
            </li>
          )}
        </ul>
      </div>

      {/* Small disclaimer */}
      <p style={{ 
        fontSize: "11px", 
        color: "#6c757d", 
        marginTop: "15px",
        textAlign: "center",
        fontStyle: "italic"
      }}>
        Note: Calculations assume 8% APY on hedge portion, 30-day period
      </p>
    </div>
  );
}