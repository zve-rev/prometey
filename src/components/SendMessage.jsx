import React, { useState } from 'react'
import styled, { keyframes, css } from 'styled-components'
import { fonts } from '../theme'
import { uploadToIPFS } from '../services/ipfs'
import { generateKey, encryptText, packEncryptedMessage } from '../services/crypto'
import { useMetaMask } from '../hooks/useMetaMask'
import { useSaveText } from '../hooks/useContract'
import { getTxUrl } from '../services/contract'
import { useLanguage } from '../i18n/LanguageContext'
import { translations } from '../i18n/translations'

// ===== Основные стили =====

const SendContainer = styled.div`
  max-width: 600px;
  width: 100%;
  padding: 1.25rem 2rem 2rem;
  background:
  radial-gradient(
    120% 100% at 0% 0%,
    rgba(51, 144, 255, 0.08) 0%,
    rgba(51, 144, 255, 0) 55%
  ),
  linear-gradient(
    145deg,
    rgba(24, 32, 46, 0.72) 0%,
    rgba(14, 19, 28, 0.68) 100%
  );
  border: 1px solid rgba(140, 165, 200, 0.14);
  border-radius: 18px;
  backdrop-filter: blur(20px);
  box-shadow:
    0 20px 60px rgba(0, 0, 0, 0.45),
    inset 0 1px 0 rgba(255, 255, 255, 0.05);
  text-align: left;
  position: relative;
  overflow: hidden;
  align-self: flex-start;
`;

const ModeSelector = styled.div`
  display: flex;
  gap: 0.45rem;
  margin-bottom: 0.75rem;
  padding: 0.28rem;
  background: rgba(10, 14, 20, 0.55);
  border-radius: 11px;
  border: 1px solid rgba(140, 165, 200, 0.10);
  position: relative;
`;

const ModeButton = styled.button`
  flex: 1;
  padding: 0 0.6rem;
  border: none;
  border-radius: 8px;
  background-color: transparent;
  color: #e9eef4;
  cursor: pointer;
  font-size: 0.88rem;
  font-weight: 400;
  transition: none;
  position: relative;
  z-index: 1;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.3rem;

  img {
    width: 45px;
    height: 45px;
  }

  &:hover { color: #e9eef4; }
  &.active { color: #e9eef4; font-weight: 400; }
`;

const ActiveIndicator = styled.div`
  position: absolute;
  top: 0.28rem;
  bottom: 0.28rem;
  left: 0.28rem;
  width: calc(50% - 0.28rem);
  background-color: rgba(51, 144, 255, 0.18);
  border-radius: 8px;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 0;
  pointer-events: none;

  &.right { transform: translateX(100%); }
`;

const InfoBanner = styled.div`
  margin-bottom: 1rem;
  padding: 0.9rem;
  background: rgba(51, 144, 255, 0.06);
  border: 1px solid rgba(51, 144, 255, 0.18);
  border-radius: 11px;
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  font-size: 0.85rem;
  color: #8d9aa7;
  line-height: 1.45;
  transition: background-color 0.3s ease, border-color 0.3s ease;
  min-height: 55px;
  box-sizing: border-box;

  svg {
    flex-shrink: 0;
    margin-top: 2px;
    color: #3390ff;
    width: 15px;
    height: 15px;
  }
`;

const InfoLink = styled.a`
  color: #3390ff;
  text-decoration: none;
  cursor: pointer;
  transition: color 0.15s ease;
  &:hover { color: #5ca8ff; text-decoration: underline; }
`;

const WalletRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 1rem;
  min-height: 42px;
`;

const WalletButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1.2rem;
  border: none;
  border-radius: 9px;
  color: #ffffff;
  font-family: ${fonts.sans};
  font-size: 0.85rem;
  font-weight: 400;
  cursor: pointer;
  transition: background-color 0.15s ease;

  background-color: ${props => props.connected ? '#2ecc71' : 'rgba(196, 101, 20, 0.92)'};

  &:hover {
    background-color: ${props => props.connected ? '#2ecc71' : 'rgba(179, 90, 18, 0.92)'};
  }

  &:disabled {
    cursor: ${props => props.connected ? 'default' : 'not-allowed'};
    background-color: ${props => props.connected ? 'rgba(46, 204, 113, 0.4)' : 'rgba(196, 101, 20, 0.3)'};
    &:hover {
      background-color: ${props => props.connected ? 'rgba(46, 204, 113, 0.4)' : 'rgba(196, 101, 20, 0.3)'};
    }
  }

  img { width: 16px; height: 16px; }
`;

const WalletWarning = styled.div`
  margin-bottom: 1rem;
  padding: 0.6rem 0.9rem;
  background: rgba(231, 76, 60, 0.08);
  border: 1px solid rgba(231, 76, 60, 0.25);
  border-radius: 9px;
  font-size: 0.8rem;
  color: #e74c3c;
  line-height: 1.4;
`;

// ===== Внутренний эффект активного тумблера шифрования =====

const glideA = keyframes`
  0%   { transform: translateX(-120%); opacity: 0; }
  18%  { opacity: 0.9; }
  58%  { transform: translateX(340%); opacity: 0.9; }
  72%  { opacity: 0; }
  100% { transform: translateX(340%); opacity: 0; }
`

const EncryptToggle = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: 1rem;
  padding: 0.7rem 0.9rem;
  border-radius: 11px;
  cursor: pointer;
  user-select: none;
  width: fit-content;
  position: relative;
  overflow: hidden;
  transition: border-color 0.25s ease, background 0.3s ease, box-shadow 0.25s ease;

  ${props => props.checked
    ? css`
        background: linear-gradient(
          180deg,
          rgba(76, 212, 113, 0.13) 0%,
          rgba(76, 212, 113, 0.07) 100%
        );
        border: 1px solid rgba(76, 212, 113, 0.32);
        box-shadow:
          inset 0 1px 0 rgba(210, 255, 225, 0.14),
          inset 0 -1px 0 rgba(0, 0, 0, 0.15);

        /* Единственный широкий мягкий блик — проходит за 4.5 секунды. */
        &::before {
          content: '';
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          width: 55%;
          background: linear-gradient(
            90deg,
            rgba(200, 255, 225, 0) 0%,
            rgba(200, 255, 225, 0.28) 50%,
            rgba(200, 255, 225, 0) 100%
          );
          animation: ${glideA} 4.5s cubic-bezier(0.45, 0, 0.55, 1) infinite;
          pointer-events: none;
          z-index: 0;
          will-change: transform, opacity;
        }
      `
    : css`
        background: rgba(10, 14, 20, 0.55);
        border: 1px solid rgba(140, 165, 200, 0.12);
      `
  }

  &:hover {
    border-color: ${props => props.checked
      ? 'rgba(76, 212, 113, 0.5)'
      : 'rgba(140, 165, 200, 0.25)'};
  }

  /* Отключаем анимацию для пользователей с prefers-reduced-motion. */
  @media (prefers-reduced-motion: reduce) {
    &::before {
      animation: none !important;
    }
  }
`;

/* Контент всегда выше блика. */
const ToggleContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  min-width: 0;
  position: relative;
  z-index: 1;
`;

const ToggleLabel = styled.div`
  font-size: 0.85rem;
  color: ${props => props.checked ? '#4cd471' : '#e9eef4'};
  font-weight: 500;
  transition: color 0.2s ease;
  display: flex;
  align-items: center;
  gap: 0.4rem;

  svg { width: 14px; height: 14px; }
`;

const TextAreaWrapper = styled.div`
  position: relative;
  margin-bottom: 1rem;
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 200px;
  padding: 1.1rem;
  background: rgba(10, 14, 20, 0.7);
  border: 1px solid rgba(140, 165, 200, 0.12);
  border-radius: 11px;
  color: #e9eef4;
  font-family: ${fonts.sans};
  font-size: 0.95rem;
  line-height: 1.55;
  resize: none;
  outline: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
  display: block;
  box-sizing: border-box;

  &::placeholder { color: rgba(141, 154, 167, 0.5); }

  &:focus {
    border-color: #3390ff;
    box-shadow: 0 0 0 3px rgba(51, 144, 255, 0.12);
  }
`;

const CharCounter = styled.div`
  position: absolute;
  bottom: 0.7rem;
  right: 1rem;
  font-size: 0.78rem;
  color: ${props => props.isNearLimit ? '#e74c3c' : '#8d9aa7'};
  transition: color 0.2s ease;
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

  &:disabled { cursor: not-allowed; }
`;

const SendButton = styled(BaseButton)`
  background-color: #3390ff;
  svg { width: 15px; height: 15px; }
  &:hover { background-color: #2a82ea; }
  &:disabled {
    background-color: rgba(51, 144, 255, 0.4);
    &:hover { background-color: rgba(51, 144, 255, 0.4); }
  }
`;

const MetaMaskButton = styled(BaseButton)`
  background-color: #c46514;
  img { width: 17px; height: 17px; }
  &:hover { background-color: #b35a12; }
  &:disabled {
    background-color: rgba(196, 101, 20, 0.25);
    &:hover { background-color: rgba(196, 101, 20, 0.25); }
  }
`;

const ResultBox = styled.div`
  margin-top: 1rem;
  padding: 0.9rem;
  background: rgba(76, 212, 113, 0.08);
  border: 1px solid rgba(76, 212, 113, 0.25);
  border-radius: 11px;
  font-size: 0.85rem;
  color: #e9eef4;
  animation: fadeIn 0.3s ease;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-5px); }
    to { opacity: 1; transform: translateY(0); }
  }
`;

const ResultTitle = styled.div`
  font-weight: 600;
  margin-bottom: 0.6rem;
  color: #4cd471;
  display: flex;
  align-items: center;
  gap: 0.4rem;
`;

const ResultRow = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.4rem;
  font-size: 0.8rem;
  min-width: 0;

  span:first-child {
    color: #8d9aa7;
    min-width: 55px;
    flex-shrink: 0;
  }

  a {
    color: #3390ff;
    text-decoration: none;
    transition: color 0.15s ease;
    word-break: break-all;
    &:hover { color: #5ca8ff; text-decoration: underline; }
  }
`;

const CopyableCode = styled.code`
  background: rgba(0, 0, 0, 0.35);
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  font-size: 0.75rem;
  color: #e9eef4;
  font-family: ${fonts.mono};
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: background 0.15s ease, color 0.15s ease;
  border: 1px solid transparent;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-width: 100%;
  min-width: 0;

  &:hover {
    background: rgba(51, 144, 255, 0.15);
    border-color: rgba(51, 144, 255, 0.3);
    color: #5ca8ff;
  }

  &:active { transform: scale(0.98); }
  svg { flex-shrink: 0; opacity: 0.7; }
  &:hover svg { opacity: 1; }
`;

const CopiedHint = styled.span`
  color: #4cd471;
  font-size: 0.75rem;
  margin-left: 0.4rem;
  animation: fadeIn 0.2s ease;
  white-space: nowrap;
  flex-shrink: 0;

  @keyframes fadeIn {
    from { opacity: 0; transform: translateX(-5px); }
    to { opacity: 1; transform: translateX(0); }
  }
`;

const WarningText = styled.div`
  margin-top: 0.5rem;
  padding-top: 0.5rem;
  border-top: 1px solid rgba(140, 165, 200, 0.10);
  font-size: 0.75rem;
  color: ${props => props.tone === 'danger' ? '#e74c3c' : '#8d9aa7'};
  line-height: 1.4;
  display: flex;
  align-items: flex-start;
  gap: 0.4rem;

  svg {
    flex-shrink: 0;
    margin-top: 1px;
    width: 13px;
    height: 13px;
  }
`;

const TxStatus = styled.div`
  margin-top: 0.75rem;
  padding: 0.6rem 0.9rem;
  border-radius: 9px;
  font-size: 0.78rem;
  line-height: 1.4;
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;

  background: ${props => {
    if (props.tone === 'error') return 'rgba(231, 76, 60, 0.08)'
    if (props.tone === 'success') return 'rgba(76, 212, 113, 0.08)'
    return 'rgba(51, 144, 255, 0.08)'
  }};

  border: 1px solid ${props => {
    if (props.tone === 'error') return 'rgba(231, 76, 60, 0.25)'
    if (props.tone === 'success') return 'rgba(76, 212, 113, 0.25)'
    return 'rgba(51, 144, 255, 0.25)'
  }};

  color: ${props => {
    if (props.tone === 'error') return '#e74c3c'
    if (props.tone === 'success') return '#4cd471'
    return '#5ca8ff'
  }};

  svg {
    flex-shrink: 0;
    margin-top: 1px;
    width: 14px;
    height: 14px;
  }

  a { color: inherit; text-decoration: underline; }
`;

// ===== Иконки =====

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
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  )
}

function CircleCheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  )
}

function CopyIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  )
}

function AlertIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  )
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 10 0v4" />
    </svg>
  )
}

function UnlockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
      <path d="M7 11V7a5 5 0 0 1 9.9-1" />
    </svg>
  )
}

function SpinnerIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  )
}

// ===== Компонент =====

function SendMessage() {
  const { lang } = useLanguage()
  const t = translations[lang].send

  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [saveMode, setSaveMode] = useState('guest')
  const [shouldEncrypt, setShouldEncrypt] = useState(false)
  const [result, setResult] = useState(null)
  const [copiedField, setCopiedField] = useState(null)

  const {
    isConnected,
    isConnecting,
    error: walletError,
    isSepolia,
    connect
  } = useMetaMask()

  const {
    save: saveToChain,
    status: txStatus,
    txHash,
    error: txError,
    reset: resetTx,
    isPending
  } = useSaveText()

  const MAX_LENGTH = 1000

  const copyToClipboard = async (text, field) => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text)
      } else {
        const textArea = document.createElement('textarea')
        textArea.value = text
        textArea.style.position = 'fixed'
        textArea.style.opacity = '0'
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand('copy')
        document.body.removeChild(textArea)
      }
      setCopiedField(field)
      setTimeout(() => setCopiedField(null), 2000)
    } catch (error) {
      console.error(t.alerts.copyFailed, error)
    }
  }

  const prepareAndUpload = async () => {
    if (shouldEncrypt) {
      const key = await generateKey()
      const { iv, ciphertext } = await encryptText(message, key)
      const packed = packEncryptedMessage({ iv, ciphertext })
      const { cid } = await uploadToIPFS(packed, 'encrypted.json')
      return { cid, key, encrypted: true }
    }
    const { cid } = await uploadToIPFS(message, 'message.txt')
    return { cid, encrypted: false }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!message.trim()) return

    if (saveMode === 'web3') {
      if (!isConnected) {
        alert(t.alerts.connectFirst)
        return
      }
      if (!isSepolia) {
        alert(t.alerts.switchToSepolia)
        return
      }
    }

    setIsSubmitting(true)
    setResult(null)
    setCopiedField(null)
    resetTx()

    try {
      if (saveMode === 'guest') {
        const prepared = await prepareAndUpload()
        setResult({ ...prepared, mode: 'guest' })
        setMessage('')
      } else {
        const prepared = await prepareAndUpload()
        await saveToChain(prepared.cid)
        setResult({ ...prepared, mode: 'web3' })
        setMessage('')
      }
    } catch (error) {
      console.error('Send error:', error)
      if (saveMode === 'guest') {
        alert(t.alerts.sendErrorPrefix + error.message)
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  const submitDisabled =
    !message.trim() ||
    isSubmitting ||
    (saveMode === 'web3' && (!isConnected || !isSepolia)) ||
    (saveMode === 'web3' && isPending)

  return (
    <SendContainer>
      <ModeSelector>
        <ActiveIndicator className={saveMode === 'web3' ? 'right' : ''} />

        <ModeButton
          type="button"
          className={saveMode === 'guest' ? 'active' : ''}
          onClick={() => { setSaveMode('guest'); resetTx(); }}
        >
          {t.modeGuest}
        </ModeButton>

        <ModeButton
          type="button"
          className={saveMode === 'web3' ? 'active' : ''}
          onClick={() => { setSaveMode('web3'); resetTx(); }}
        >
          {t.modeWeb3Prefix}
          <img src="/MetaMask-logo-white.svg" alt="MetaMask" />
        </ModeButton>
      </ModeSelector>

      <EncryptToggle checked={shouldEncrypt}>
        <input
          type="checkbox"
          checked={shouldEncrypt}
          onChange={(e) => setShouldEncrypt(e.target.checked)}
          style={{ display: 'none' }}
        />
        <ToggleContent>
          <ToggleLabel checked={shouldEncrypt}>
            {shouldEncrypt ? <LockIcon /> : <UnlockIcon />}
            {shouldEncrypt ? t.encryptOn : t.encryptOff}
          </ToggleLabel>
        </ToggleContent>
      </EncryptToggle>

      <InfoBanner>
        <InfoIcon />
        <span>
          {saveMode === 'web3'
            ? shouldEncrypt
              ? <>{t.info.web3EncryptedPrefix}<InfoLink>{t.info.aboutEncryption}</InfoLink>{t.info.and}<InfoLink>{t.info.howToMetaMask}</InfoLink></>
              : <>{t.info.web3PlainPrefix}<InfoLink>{t.info.howToMetaMask}</InfoLink></>
            : shouldEncrypt
              ? <>{t.info.guestEncryptedPrefix}<InfoLink>{t.info.aboutEncryption}</InfoLink></>
              : t.info.guestPlain}
        </span>
      </InfoBanner>

      {saveMode === 'web3' && (
        <>
          <WalletRow>
            <WalletButton
              connected={isConnected}
              onClick={isConnected ? undefined : connect}
              disabled={isConnected || isConnecting}
            >
              <img src="/MetaMask-icon-fox.svg" alt="MetaMask" />
              {isConnecting ? t.wallet.connecting : isConnected ? t.wallet.connected : t.wallet.connect}
            </WalletButton>
          </WalletRow>
          {walletError && <WalletWarning>{walletError}</WalletWarning>}
        </>
      )}

      <form onSubmit={handleSubmit}>
        <TextAreaWrapper>
          <TextArea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={saveMode === 'web3' ? t.placeholder.web3 : t.placeholder.guest}
            maxLength={MAX_LENGTH}
            autoFocus
          />
          <CharCounter isNearLimit={message.length > MAX_LENGTH * 0.9}>
            {message.length} / {MAX_LENGTH}
          </CharCounter>
        </TextAreaWrapper>

        <ButtonContainer>
          {saveMode === 'web3' ? (
            <MetaMaskButton type="submit" disabled={submitDisabled}>
              <img src="/MetaMask-icon-fox.svg" alt="MetaMask" />
              {isPending
                ? (txStatus === 'pending' ? t.submit.confirmInMetaMask : t.submit.awaitingBlock)
                : t.submit.send}
            </MetaMaskButton>
          ) : (
            <SendButton type="submit" disabled={submitDisabled}>
              <SendHorizontalIcon />
              {isSubmitting ? t.submit.sending : t.submit.send}
            </SendButton>
          )}
        </ButtonContainer>
      </form>

      {saveMode === 'web3' && txStatus !== 'idle' && (
        <TxStatus tone={
          txStatus === 'error' ? 'error'
            : txStatus === 'success' ? 'success'
              : 'info'
        }>
          {txStatus === 'pending' && <><SpinnerIcon /> {t.tx.pending}</>}
          {txStatus === 'confirming' && (
            <>
              <SpinnerIcon /> {t.tx.confirmingPrefix}
              {txHash && <> <a href={getTxUrl(txHash)} target="_blank" rel="noopener noreferrer">{t.tx.hashLink}</a></>}
            </>
          )}
          {txStatus === 'success' && <><CircleCheckIcon /> {t.tx.success}</>}
          {txStatus === 'error' && <><AlertIcon /> {txError || t.tx.errorFallback}</>}
        </TxStatus>
      )}

      {result && (
        <ResultBox>
          <ResultTitle>
            <CircleCheckIcon />
            {result.mode === 'web3'
              ? (result.encrypted ? t.result.title.web3Encrypted : t.result.title.web3Plain)
              : (result.encrypted ? t.result.title.guestEncrypted : t.result.title.guestPlain)}
          </ResultTitle>

          <ResultRow>
            <span>{t.result.cid}</span>
            <CopyableCode onClick={() => copyToClipboard(result.cid, 'cid')}>
              {result.cid}
              <CopyIcon />
            </CopyableCode>
            {copiedField === 'cid' && <CopiedHint>{t.result.copied}</CopiedHint>}
          </ResultRow>

          {result.encrypted && (
            <ResultRow>
              <span>{t.result.key}</span>
              <CopyableCode onClick={() => copyToClipboard(result.key, 'key')}>
                {result.key}
                <CopyIcon />
              </CopyableCode>
              {copiedField === 'key' && <CopiedHint>{t.result.copied}</CopiedHint>}
            </ResultRow>
          )}

          {result.mode === 'web3' && txHash && (
            <ResultRow>
              <span>{t.result.tx}</span>
              <a href={getTxUrl(txHash)} target="_blank" rel="noopener noreferrer">
                {txHash.slice(0, 10)}...{txHash.slice(-8)} ↗
              </a>
            </ResultRow>
          )}

          <ResultRow>
            <span>{t.result.link}</span>
            <a
              href={`http://127.0.0.1:8080/ipfs/${result.cid}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {result.encrypted ? t.result.openEncrypted : t.result.openPlain}
            </a>
          </ResultRow>

          {result.encrypted ? (
            <WarningText tone="danger">
              <AlertIcon />
              {t.result.warningSaveKey}
            </WarningText>
          ) : (
            <WarningText tone="muted">
              <AlertIcon />
              {t.result.warningPlain}
            </WarningText>
          )}
        </ResultBox>
      )}
    </SendContainer>
  )
}

export default SendMessage