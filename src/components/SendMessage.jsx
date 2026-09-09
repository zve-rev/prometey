import React, { useState } from 'react'
import styled from 'styled-components'
import { fonts } from '../theme'

// ===== Основные стили =====
const SendContainer = styled.div`
  max-width: 640px;
  width: 100%;
  padding: 2.5rem;
  background: linear-gradient(145deg, rgba(22, 29, 37, 0.95), rgba(14, 21, 27, 0.9));
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 20px;
  backdrop-filter: blur(20px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  text-align: left;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, #3390ff, transparent);
  }
`;

const SendHeader = styled.div`
  margin-bottom: 2rem;
  text-align: center;
`;

const SendTitle = styled.h2`
  font-size: 1.75rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: #e9eef4;
`;

const SendDescription = styled.p`
  font-size: 0.95rem;
  color: #8d9aa7;
  line-height: 1.6;
`;

const ModeSelector = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  padding: 0.25rem;
  background: rgba(14, 21, 27, 0.5);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.06);
  position: relative;
`;

const ModeButton = styled.button`
  flex: 1;
  padding: 0.4rem 0.5rem;
  border: none;
  border-radius: 8px;
  background-color: transparent;
  color: #e9eef4;
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: 400;
  transition: none;
  position: relative;
  z-index: 1;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.25rem;

  img {
    width: 40px;
    height: 40px;
  }

  &:hover {
    color: #e9eef4;
  }

  &.active {
    color: #e9eef4;
    font-weight: 400;
  }
`;

const ActiveIndicator = styled.div`
  position: absolute;
  top: 0.25rem;
  bottom: 0.25rem;
  left: 0.25rem;
  width: calc(50% - 0.25rem);
  background-color: rgba(51, 144, 255, 0.15);
  border-radius: 8px;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 0;
  pointer-events: none;

  &.right {
    transform: translateX(100%);
  }
`;

const TextAreaWrapper = styled.div`
  position: relative;
  margin-bottom: 1rem;
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 220px;
  padding: 1.25rem;
  background: rgba(14, 21, 27, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  color: #e9eef4;
  font-family: ${fonts.sans};
  font-size: 1rem;
  line-height: 1.6;
  resize: none;
  outline: none;
  transition: all 0.2s ease;
  display: block;

  &::placeholder {
    color: rgba(141, 154, 167, 0.5);
  }

  &:focus {
    border-color: #3390ff;
    box-shadow: 0 0 0 3px rgba(51, 144, 255, 0.1);
  }
`;

const CharCounter = styled.div`
  position: absolute;
  bottom: 0.75rem;
  right: 1rem;
  font-size: 0.75rem;
  color: ${props => props.isNearLimit ? '#e74c3c' : '#8d9aa7'};
  transition: color 0.2s ease;
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 1.5rem;
  min-height: 45px;
  align-items: center;
`;

// Общие стили для обеих кнопок
const BaseButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border: none;
  border-radius: 10px;
  color: #ffffff;
  font-family: ${fonts.sans};
  font-size: 0.85rem;
  font-weight: 400;
  padding: 0.85rem 1.5rem;
  cursor: pointer;
  transition: background-color 0.15s ease;
  text-decoration: none;
  height: 45px;
  white-space: nowrap;
  min-width: 160px;
  justify-content: center;

  &:disabled {
    cursor: not-allowed;
  }
`;

const SendButton = styled(BaseButton)`
  background-color: #3390ff;

  svg {
    width: 15px;
    height: 15px;
  }

  &:hover {
    background-color: #2a82ea;
  }

  &:disabled {
    background-color: rgba(51, 144, 255, 0.4);
    
    &:hover {
      background-color: rgba(51, 144, 255, 0.4);
    }
  }
`;

const MetaMaskButton = styled(BaseButton)`
  background-color: #f6851b;

  img {
    width: 18px;
    height: 18px;
  }

  &:hover {
    background-color: #e2761b;
  }

  &:disabled {
    background-color: rgba(246, 133, 27, 0.4);
    
    &:hover {
      background-color: rgba(246, 133, 27, 0.4);
    }
  }
`;

const InfoBanner = styled.div`
  margin-top: 1.5rem;
  padding: 1rem;
  background: rgba(51, 144, 255, 0.05);
  border: 1px solid rgba(51, 144, 255, 0.15);
  border-radius: 12px;
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  font-size: 0.85rem;
  color: #8d9aa7;
  line-height: 1.5;
  transition: all 0.3s ease;
  min-height: 60px;

  svg {
    flex-shrink: 0;
    margin-top: 2px;
    color: #3390ff;
  }
`;

// ===== Иконки =====
function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 2L11 13" />
      <path d="M22 2L15 22L11 13L2 9L22 2Z" />
    </svg>
  )
}

function SendHorizontalIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" />
      <path d="M6 12h16" />
    </svg>
  )
}

function InfoIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  )
}

// ===== Компонент =====
function SendMessage() {
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [saveMode, setSaveMode] = useState('guest')
  
  const MAX_LENGTH = 1000

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!message.trim()) return
    
    setIsSubmitting(true)
    
    // Здесь будет логика отправки
    console.log('Отправляем сообщение:', message)
    console.log('Режим:', saveMode)
    
    // Имитация отправки
    setTimeout(() => {
      setIsSubmitting(false)
      setMessage('')
      
      if (saveMode === 'web3') {
        alert('Здесь будет интеграция с MetaMask')
      } else {
        alert('Сообщение сохранено! (демо)')
      }
    }, 1500)
  }

  return (
    <SendContainer>
      <SendHeader>
        <SendTitle>Оставить послание</SendTitle>
        <SendDescription>
          Ваше сообщение будет навсегда сохранено в децентрализованной сети IPFS
        </SendDescription>
      </SendHeader>

      <ModeSelector>
        <ActiveIndicator className={saveMode === 'web3' ? 'right' : ''} />
        <ModeButton
          className={saveMode === 'guest' ? 'active' : ''}
          onClick={() => setSaveMode('guest')}
        >
          Продолжить анонимно
        </ModeButton>
        <ModeButton
          className={saveMode === 'web3' ? 'active' : ''}
          onClick={() => setSaveMode('web3')}
        >
          Продолжить с
          <img src="/MetaMask-logo-white.svg" alt="MetaMask" />
        </ModeButton>
      </ModeSelector>
      
      <form onSubmit={handleSubmit}>
        <TextAreaWrapper>
          <TextArea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={saveMode === 'web3' ? 'Введите сообщение для сохранения через MetaMask...' : 'Введите ваше послание...'}
            maxLength={MAX_LENGTH}
            autoFocus
          />
          <CharCounter isNearLimit={message.length > MAX_LENGTH * 0.9}>
            {message.length} / {MAX_LENGTH}
          </CharCounter>
        </TextAreaWrapper>
        
        <ButtonContainer>
          {saveMode === 'web3' ? (
            <MetaMaskButton type="submit" disabled={!message.trim() || isSubmitting}>
              <img src="/MetaMask-icon-fox.svg" alt="MetaMask" />
              {isSubmitting ? 'Отправка...' : 'Отправить'}
            </MetaMaskButton>
          ) : (
            <SendButton type="submit" disabled={!message.trim() || isSubmitting}>
              <SendHorizontalIcon />
              {isSubmitting ? 'Отправка...' : 'Отправить'}
            </SendButton>
          )}
        </ButtonContainer>
      </form>

      <InfoBanner>
        <InfoIcon />
        <span>
          {saveMode === 'web3' 
            ? 'Сообщение будет подписано вашим кошельком MetaMask и записано в блокчейн Ethereum Sepolia от вашего имени'
            : 'Сообщение будет загружено в IPFS анонимно, а его идентификатор (CID) записан в блокчейн Ethereum Sepolia'
          }
        </span>
      </InfoBanner>
    </SendContainer>
  )
}

export default SendMessage