import React, { useState } from 'react'
import styled from 'styled-components'
import { fonts } from '../theme'
import { getFromIPFS } from '../services/ipfs'
import { decryptText, unpackEncryptedMessage } from '../services/crypto'

// ===== Основные стили =====

const ReadContainer = styled.div`
  max-width: 600px;
  width: 100%;
  padding: 1.25rem 2rem 2rem;
  background: linear-gradient(145deg, rgba(22, 29, 37, 0.95), rgba(14, 21, 27, 0.9));
  border: 1px solid rgba(255, 255, 255, 0.08);
  border-radius: 18px;
  backdrop-filter: blur(20px);
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  text-align: left;
  position: relative;
  overflow: hidden;
`;

const Header = styled.div`
  margin-bottom: 1.25rem;
  text-align: center;
`;

const Title = styled.h2`
  font-size: 1.35rem;
  font-weight: 700;
  margin: 0 0 0.5rem;
  color: #e9eef4;
`;

const Description = styled.p`
  font-size: 0.9rem;
  color: #8d9aa7;
  line-height: 1.5;
  margin: 0;
`;

const FieldWrapper = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  font-size: 0.8rem;
  color: #8d9aa7;
  margin-bottom: 0.4rem;
  font-weight: 500;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.9rem 1rem;
  background: rgba(14, 21, 27, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 11px;
  color: #e9eef4;
  font-family: ${fonts.mono};
  font-size: 0.85rem;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  box-sizing: border-box;

  &::placeholder {
    color: rgba(141, 154, 167, 0.5);
    font-family: ${fonts.sans};
  }

  &:focus {
    border-color: #3390ff;
    box-shadow: 0 0 0 3px rgba(51, 144, 255, 0.1);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 1.25rem;
  min-height: 42px;
  align-items: center;
`;

const BaseButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border: none;
  border-radius: 9px;
  color: #ffffff;
  font-family: ${fonts.sans};
  font-size: 0.85rem;
  font-weight: 400;
  padding: 0.75rem 1.4rem;
  cursor: pointer;
  transition: background-color 0.15s ease;
  text-decoration: none;
  height: 42px;
  white-space: nowrap;
  min-width: 150px;
  justify-content: center;
  box-sizing: border-box;

  &:disabled {
    cursor: not-allowed;
  }
`;

const DecryptButton = styled(BaseButton)`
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

const ResetButton = styled(BaseButton)`
  background-color: transparent;
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: #8d9aa7;
  min-width: 120px;

  &:hover {
    background-color: rgba(255, 255, 255, 0.05);
    color: #e9eef4;
  }
`;

// ===== Стили для результата =====

const MessageBox = styled.div`
  margin-top: 1.25rem;
  padding: 1rem;
  background: rgba(76, 212, 113, 0.08);
  border: 1px solid rgba(76, 212, 113, 0.25);
  border-radius: 11px;
  animation: fadeIn 0.3s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const MessageTitle = styled.div`
  font-weight: 600;
  margin-bottom: 0.6rem;
  color: #4cd471;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.9rem;
`;

const MessageText = styled.div`
  padding: 0.9rem;
  background: rgba(14, 21, 27, 0.6);
  border-radius: 8px;
  color: #e9eef4;
  font-size: 0.95rem;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-word;
`;

const ErrorBox = styled.div`
  margin-top: 1.25rem;
  padding: 0.9rem;
  background: rgba(231, 76, 60, 0.08);
  border: 1px solid rgba(231, 76, 60, 0.3);
  border-radius: 11px;
  color: #e74c3c;
  font-size: 0.85rem;
  line-height: 1.45;
  display: flex;
  align-items: flex-start;
  gap: 0.6rem;
  animation: fadeIn 0.3s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  svg {
    flex-shrink: 0;
    margin-top: 2px;
  }
`;

const InfoBanner = styled.div`
  margin-top: 1.25rem;
  padding: 0.9rem;
  background: rgba(51, 144, 255, 0.05);
  border: 1px solid rgba(51, 144, 255, 0.15);
  border-radius: 11px;
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  font-size: 0.85rem;
  color: #8d9aa7;
  line-height: 1.45;

  svg {
    flex-shrink: 0;
    margin-top: 2px;
    color: #3390ff;
    width: 15px;
    height: 15px;
  }
`;

// ===== Иконки =====

function DecryptIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 9.9-1" />
    </svg>
  )
}

function SuccessIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function ErrorIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  )
}

function InfoIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  )
}

// ===== Компонент =====

function ReadMessage() {
  const [cid, setCid] = useState('')
  const [key, setKey] = useState('')
  const [isDecrypting, setIsDecrypting] = useState(false)
  const [decryptedText, setDecryptedText] = useState(null)
  const [error, setError] = useState(null)

  const canDecrypt = cid.trim() && key.trim() && !isDecrypting

  const handleDecrypt = async (e) => {
    e.preventDefault()
    if (!canDecrypt) return

    setIsDecrypting(true)
    setError(null)
    setDecryptedText(null)

    try {
      // 1. Скачиваем зашифрованный JSON из IPFS по CID.
      const encryptedJson = await getFromIPFS(cid.trim())

      // 2. Разбираем JSON — получаем iv и ciphertext.
      const { iv, ciphertext } = unpackEncryptedMessage(encryptedJson)

      // 3. Расшифровываем с помощью ключа пользователя.
      const text = await decryptText(ciphertext, iv, key.trim())

      setDecryptedText(text)
    } catch (err) {
      console.error('Ошибка расшифровки:', err)

      // Разные сообщения для разных типов ошибок.
      let errorMessage = 'Не удалось расшифровать сообщение.'

      if (err.message?.includes('fetch') || err.message?.includes('Failed to fetch')) {
        errorMessage = 'Не удалось получить данные из IPFS. Проверьте CID и убедитесь, что IPFS-узел запущен.'
      } else if (err.name === 'OperationError') {
        errorMessage = 'Неверный ключ или повреждённые данные. Проверьте ключ и CID.'
      } else if (err.message?.includes('JSON')) {
        errorMessage = 'По этому CID хранятся не зашифрованные данные.'
      } else if (err.message) {
        errorMessage = err.message
      }

      setError(errorMessage)
    } finally {
      setIsDecrypting(false)
    }
  }

  const handleReset = () => {
    setCid('')
    setKey('')
    setDecryptedText(null)
    setError(null)
  }

  return (
    <ReadContainer>
      <Header>
        <Title>Восстановить послание</Title>
        <Description>
          Введите CID и ключ, чтобы расшифровать сохранённое сообщение
        </Description>
      </Header>

      <form onSubmit={handleDecrypt}>
        <FieldWrapper>
          <Label>CID (идентификатор в IPFS)</Label>
          <Input
            type="text"
            value={cid}
            onChange={(e) => setCid(e.target.value)}
            placeholder="QmXyZ..."
            disabled={isDecrypting}
            spellCheck={false}
            autoComplete="off"
          />
        </FieldWrapper>

        <FieldWrapper>
          <Label>Ключ расшифровки</Label>
          <Input
            type="text"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            placeholder="a7f3c9..."
            disabled={isDecrypting}
            spellCheck={false}
            autoComplete="off"
          />
        </FieldWrapper>

        <ButtonContainer>
          <DecryptButton type="submit" disabled={!canDecrypt}>
            <DecryptIcon />
            {isDecrypting ? 'Расшифровка...' : 'Расшифровать'}
          </DecryptButton>
        </ButtonContainer>
      </form>

      {decryptedText && (
        <MessageBox>
          <MessageTitle>
            <SuccessIcon />
            Сообщение расшифровано
          </MessageTitle>
          <MessageText>{decryptedText}</MessageText>
          <ButtonContainer style={{ marginTop: '1rem' }}>
            <ResetButton onClick={handleReset}>
              Восстановить другое
            </ResetButton>
          </ButtonContainer>
        </MessageBox>
      )}

      {error && (
        <ErrorBox>
          <ErrorIcon />
          <span>{error}</span>
        </ErrorBox>
      )}

      <InfoBanner>
        <InfoIcon />
        <span>
          Расшифровка происходит локально в вашем браузере. Ключ никуда не отправляется.
        </span>
      </InfoBanner>
    </ReadContainer>
  )
}

export default ReadMessage