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
  background: linear-gradient(135deg, #e9eef4 0%, #8d9aa7 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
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
`;

const ModeButton = styled.button`
  flex: 1;
  padding: 0.65rem 1rem;
  border: none;
  border-radius: 8px;
  background-color: ${props => props.active ? 'rgba(51, 144, 255, 0.15)' : 'transparent'};
  color: ${props => props.active ? '#3390ff' : '#8d9aa7'};
  cursor: pointer;
  font-size: 0.85rem;
  font-weight: ${props => props.active ? '600' : '400'};
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    color: ${props => props.active ? '#3390ff' : '#e9eef4'};
    background-color: ${props => props.active ? 'rgba(51, 144, 255, 0.15)' : 'rgba(255, 255, 255, 0.03)'};
  }

  ${props => props.active && `
    &::after {
      content: '';
      position: absolute;
      bottom: -1px;
      left: 20%;
      right: 20%;
      height: 2px;
      background: #3390ff;
      border-radius: 2px;
    }
  `}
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
  resize: vertical;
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
`;

const SendButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  border: none;
  border-radius: 12px;
  background: linear-gradient(135deg, #3390ff 0%, #2a82ea 100%);
  color: #ffffff;
  font-family: ${fonts.sans};
  font-size: 0.9rem;
  font-weight: 600;
  padding: 0.9rem 2rem;
  cursor: pointer;
  transition: all 0.2s ease;
  text-decoration: none;
  position: relative;
  overflow: hidden;

  svg {
    width: 16px;
    height: 16px;
    transition: transform 0.2s ease;
  }

  &:hover {
    background: linear-gradient(135deg, #3b98ff 0%, #3390ff 100%);
    transform: translateY(-1px);
    box-shadow: 0 8px 24px rgba(51, 144, 255, 0.3);

    svg {
      transform: translateX(2px);
    }
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    background: rgba(51, 144, 255, 0.3);
    cursor: not-allowed;
    transform: none;
    box-shadow: none;

    &:hover {
      transform: none;
      box-shadow: none;

      svg {
        transform: none;
      }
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
        alert('Web3 режим: здесь будет интеграция с MetaMask')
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
          Ваше сообщение будет навсегда сохранено в децентрализованной сети
        </SendDescription>
      </SendHeader>

      <ModeSelector>
        <ModeButton
          active={saveMode === 'guest'}
          onClick={() => setSaveMode('guest')}
        >
          Гостевой режим
        </ModeButton>
        <ModeButton
          active={saveMode === 'web3'}
          onClick={() => setSaveMode('web3')}
        >
          Web3 режим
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
          <SendButton type="submit" disabled={!message.trim() || isSubmitting}>
            <SendIcon />
            {isSubmitting ? 'Сохранение...' : saveMode === 'web3' ? 'Сохранить через MetaMask' : 'Сохранить навсегда'}
          </SendButton>
        </ButtonContainer>
      </form>

      <InfoBanner>
        <InfoIcon />
        <span>
          {saveMode === 'web3' 
            ? 'Web3 режим: сообщение будет подписано вашим кошельком MetaMask и записано в блокчейн от вашего имени'
            : 'Сообщение будет загружено в IPFS, а его идентификатор (CID) записан в блокчейн Ethereum Sepolia'
          }
        </span>
      </InfoBanner>
    </SendContainer>
  )
}

export default SendMessage