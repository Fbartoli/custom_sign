import { useState } from 'react'
import { useAccount, useSignMessage } from 'wagmi'

function App() {
  const account = useAccount()
  const [customMessage, setCustomMessage] = useState('')

  const { signMessage, isPending } = useSignMessage()

  return (
    <>
      <div>
        <h2>Account</h2>

        <div>
          status: {account.status}
          <br />
          addresses: {JSON.stringify(account.addresses)}
          <br />
          chainId: {account.chainId}
        </div>

      </div>

      <div>
        <h2>Sign Custom Message</h2>
        <div>
          <textarea
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            placeholder="Enter your custom message to sign..."
            rows={4}
            cols={50}
            style={{ 
              width: '100%', 
              maxWidth: '400px', 
              padding: '8px',
              border: '1px solid #ccc',
              borderRadius: '4px'
            }}
          />
        </div>
        <br />
        <button
          type="button"
          onClick={() => signMessage({ message: customMessage })}
          disabled={!customMessage.trim() || account.status !== 'connected' || isPending}
          style={{
            padding: '8px 16px',
            backgroundColor: account.status === 'connected' && customMessage.trim() ? '#007bff' : '#ccc',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: account.status === 'connected' && customMessage.trim() ? 'pointer' : 'not-allowed'
          }}
        >
          {isPending ? 'Signing...' : 'Sign Message'}
        </button>
        
      </div>
    </>
  )
}

export default App
