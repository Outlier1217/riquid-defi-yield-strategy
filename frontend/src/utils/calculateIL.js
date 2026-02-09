export function calculateImpermanentLoss(initialAmount, priceChange) {
  const initialPrice = 800; // Starting BNB price
  const newPrice = initialPrice * (1 + priceChange / 100);
  
  // LP composition
  const initialBnb = (initialAmount / 2) / initialPrice;
  const initialUsdc = initialAmount / 2;
  
  // Value if held
  const heldValue = (initialBnb * newPrice) + initialUsdc;
  
  // Value in LP (constant product formula)
  const k = initialBnb * initialUsdc;
  const newBnbInLP = Math.sqrt(k * initialPrice / newPrice);
  const newUsdcInLP = Math.sqrt(k * newPrice / initialPrice);
  const lpValue = (newBnbInLP * newPrice) + newUsdcInLP;
  
  const ilAmount = lpValue - heldValue;
  const ilPercent = ((lpValue / heldValue - 1) * 100);
  
  return {
    ilPercent: ilPercent.toFixed(2),
    ilAmount: Math.abs(ilAmount).toFixed(2),
    lpValue: lpValue.toFixed(2),
    heldValue: heldValue.toFixed(2),
    isProfit: ilAmount > 0
  };
}