import React from 'react'
import styled from 'styled-components'
import { useMetaMask } from '../hooks/useMetaMask'

const Button = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.25rem;
  border: none;
  border-radius: 10px;
  background-color: ${props => props.connected ? '#2ecc71' : '#f6851b'};
  color: white;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.2s;
  
  &:hover {
    opacity: 0.9;
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`

const AccountInfo = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 0.25rem;
`

const NetworkBadge = styled.span`
  font-size: 0.7rem;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  background-color: ${props => props.network === 'Sepolia' ? '#2ecc71' : '#e74c3c'};
  color: white;
`

function MetaMaskButton() {
  const {
    account,
    isConnected,
    isConnecting,
    error,
    network,
    connect,
    disconnect
  } = useMetaMask()

  const shortAddress = account ? 
    `${account.substring(0, 6)}...${account.substring(account.length - 4)}` : 
    ''

  return (
    <div>
      {isConnected ? (
        <AccountInfo>
          <Button connected onClick={disconnect}>
            <MetaMaskIcon />
            {shortAddress}
          </Button>
          <NetworkBadge network={network}>
            {network || 'Unknown'}
          </NetworkBadge>
        </AccountInfo>
      ) : (
        <Button onClick={connect} disabled={isConnecting}>
          <MetaMaskIcon />
          {isConnecting ? 'Подключение...' : 'Подключить MetaMask'}
        </Button>
      )}
      
      {error && (
        <div style={{ color: '#e74c3c', fontSize: '0.8rem', marginTop: '0.5rem' }}>
          {error}
        </div>
      )}
    </div>
  )
}

function MetaMaskIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.2l6.5 3.6-2.5 2.4-4-2.9-4 2.9-2.5-2.4L12 4.2zM5 9.5l2.5 2.4L5 19.3V9.5zm14 0v9.8l-2.5-7.4L19 9.5zm-7 3.2l3.5 2.5-1 4.5-2.5-1.5-2.5 1.5-1-4.5 3.5-2.5z"/>
    </svg>
  )
}

export default MetaMaskButton