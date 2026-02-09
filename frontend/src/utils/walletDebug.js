export function checkWalletConnection() {
  console.log("=== WALLET DEBUG ===");
  console.log("window.ethereum:", window.ethereum ? "✅ Available" : "❌ Not available");
  
  if (window.ethereum) {
    window.ethereum.request({ method: 'eth_accounts' })
      .then(accounts => {
        console.log("Current accounts:", accounts);
        console.log("First account:", accounts[0]);
      })
      .catch(err => console.error("Error:", err));
  }
}