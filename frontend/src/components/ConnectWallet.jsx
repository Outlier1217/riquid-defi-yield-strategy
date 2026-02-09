import { useWeb3 } from "../contexts/Web3Context";

export default function ConnectWallet() {
  const { account, connectWallet } = useWeb3();

  return (
    <div>
      {account ? (
        <div style={{ 
          padding: '10px 20px', 
          backgroundColor: '#d4edda', 
          borderRadius: 8,
          border: '1px solid #c3e6cb',
          display: 'inline-block'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ 
              width: '10px', 
              height: '10px', 
              backgroundColor: '#28a745', 
              borderRadius: '50%' 
            }}></div>
            <span style={{ color: '#155724' }}>Connected: </span>
            <span style={{ fontWeight: 'bold', color: '#007bff' }}>
              {account.substring(0, 6)}...{account.substring(account.length - 4)}
            </span>
          </div>
        </div>
      ) : (
        <button 
          onClick={connectWallet}
          style={{
            padding: '10px 20px',
            backgroundColor: '#f6851b',
            color: 'white',
            border: 'none',
            borderRadius: 5,
            cursor: 'pointer',
            fontWeight: 'bold',
            fontSize: '14px'
          }}
        >
          🔗 Connect MetaMask
        </button>
      )}
    </div>
  );
}