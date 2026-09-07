import styled from 'styled-components'
import { useState } from 'react'
import { uploadToIPFS } from '../utils/ipfs'

const SendMessageWrapper = styled.main`
  max-width: 800px;
  margin: 0 auto;
  padding: 4rem 2rem;
  text-align: center;
  position: relative;
  z-index: 100;
`;

const Title = styled.h1`
  font-size: 3.5rem;
  font-weight: normal;
  letter-spacing: 0.02em;
  margin-bottom: 1rem;
  transition: color 0.5s cubic-bezier(0.4, 0, 0.2, 1);
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  font-style: italic;
  letter-spacing: 0.03em;
  opacity: 0.7;
  margin-bottom: 3rem;
  transition: color 0.5s cubic-bezier(0.4, 0, 0.2, 1);
`;

const MessageForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  max-width: 600px;
  margin: 0 auto;
  text-align: left;
`;

const InfoText = styled.p`
  font-size: 0.9rem;
  line-height: 1.6;
  opacity: 0.7;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const CharCount = styled.p`
  font-size: 0.8rem;
  opacity: 0.5;
  text-align: right;
`;

const SubmitButton = styled.button`
  padding: 1rem 2rem;
  background-color: transparent;
  border: 1px solid ${props => props.isDark ? '#333' : '#e0dcd5'};
  border-radius: 25px;
  cursor: pointer;
  font-family: 'Georgia', 'Times New Roman', serif;
  font-size: 1rem;
  letter-spacing: 0.03em;
  color: inherit;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${props => props.isDark ? '#555' : '#c0b8ae'};
    transform: translateY(2px);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

const PlaceholderBlock = styled.div`
  margin-top: 4rem;
`;

const Line = styled.div`
  height: 1px;
  margin: 1.5rem auto;
  max-width: 400px;
  background-color: ${props => props.isDark ? '#444' : '#d0cac2'};
  transition: background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1);

  &:nth-child(2) {
    max-width: 300px;
  }

  &:nth-child(3) {
    max-width: 200px;
  }
`;

const ResultBlock = styled.div`
  margin-top: 2rem;
  padding: 1.5rem;
  border: 1px solid ${props => props.isDark ? '#333' : '#e0dcd5'};
  border-radius: 12px;
  text-align: left;
  background: ${props => props.isDark ? '#1a1a1a' : '#f8f5f0'};
`;

const ErrorBlock = styled.p`
  color: #ff6b6b;
  margin-top: 1rem;
`;

const HoloInputWrapper = styled.div`
  .input-container {
    position: relative;
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    z-index: 10;
  }

  .input-field-container {
    position: relative;
    width: 100%;
    margin-bottom: 30px;
  }

  .holo-input {
    width: 100%;
    height: 300px;
    background: rgba(0, 12, 36, 0.7);
    border: none;
    outline: none;
    padding: 20px 60px 20px 20px;
    color: rgba(0, 195, 255, 0.9);
    font-family: "Orbitron", sans-serif;
    font-size: 16px;
    letter-spacing: 1px;
    backdrop-filter: blur(5px);
    -webkit-backdrop-filter: blur(5px);
    border-radius: 4px;
    box-shadow:
      0 0 15px rgba(0, 140, 255, 0.3),
      inset 0 0 10px rgba(0, 0, 0, 0.8);
    transition: all 0.3s ease;
    text-shadow: 0 0 5px rgba(0, 160, 255, 0.7);
    z-index: 1;
    resize: vertical;
    line-height: 1.6;
  }

  .holo-input::placeholder {
    color: rgba(0, 110, 200, 0.4);
    transition: all 0.3s ease;
  }

  .input-border {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    border: 1px solid rgba(0, 150, 255, 0.4);
    border-radius: 4px;
    z-index: 2;
  }

  .input-border::before,
  .input-border::after {
    content: "";
    position: absolute;
    width: 20px;
    height: 20px;
    border: 1px solid rgba(0, 150, 255, 0.7);
    z-index: 2;
    transition: all 0.3s ease;
  }

  .input-border::before {
    top: -1px;
    left: -1px;
    border-right: none;
    border-bottom: none;
  }

  .input-border::after {
    bottom: -1px;
    right: -1px;
    border-left: none;
    border-top: none;
  }

  .holo-scan-line {
    position: absolute;
    width: 100%;
    height: 2px;
    background: linear-gradient(
      90deg,
      rgba(0, 0, 0, 0) 0%,
      rgba(0, 150, 255, 0.5) 20%,
      rgba(255, 255, 255, 0.8) 50%,
      rgba(0, 150, 255, 0.5) 80%,
      rgba(0, 0, 0, 0) 100%
    );
    top: 0;
    left: 0;
    opacity: 0;
    filter: blur(1px);
    z-index: 3;
    pointer-events: none;
    transition: opacity 0.3s ease;
  }

  .input-glow {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    background: radial-gradient(
      ellipse at center,
      rgba(0, 150, 255, 0.1) 0%,
      rgba(0, 0, 0, 0) 70%
    );
    opacity: 0;
    border-radius: 4px;
    z-index: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
  }

  .input-active-indicator {
    position: absolute;
    width: 10px;
    height: 10px;
    background: rgba(0, 150, 255, 0.7);
    border-radius: 50%;
    right: 20px;
    top: 25px;
    opacity: 0.3;
    box-shadow: 0 0 10px rgba(0, 150, 255, 0.5);
    transition: all 0.3s ease;
    z-index: 2;
  }

  .input-label {
    position: absolute;
    top: -30px;
    left: 0;
    color: rgba(0, 150, 255, 0.7);
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    transition: all 0.3s ease;
    pointer-events: none;
    text-shadow: 0 0 5px rgba(0, 150, 255, 0.5);
  }

  .input-data-visualization {
    position: absolute;
    width: calc(100% - 40px);
    height: 3px;
    bottom: 12px;
    left: 20px;
    display: flex;
    justify-content: space-between;
    z-index: 2;
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
  }

  .data-segment {
    width: 4%;
    height: 100%;
    background: rgba(0, 150, 255, 0.3);
    transition: all 0.5s ease;
  }

  .data-segment:nth-child(even) {
    height: 5px;
    transform: translateY(-1px);
  }

  .input-particles {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    pointer-events: none;
    z-index: 3;
    overflow: hidden;
    border-radius: 4px;
  }

  .input-particle {
    position: absolute;
    width: 4px;
    height: 4px;
    background: rgba(0, 150, 255, 0.7);
    border-radius: 50%;
    opacity: 0;
    filter: blur(1px);
    transition: all 0.3s ease;
    box-shadow: 0 0 5px rgba(0, 150, 255, 0.7);
  }

  .input-holo-overlay {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    background-image: linear-gradient(
      90deg,
      rgba(0, 150, 255, 0.05) 25%,
      rgba(0, 150, 255, 0.02) 50%,
      rgba(0, 150, 255, 0.05) 75%
    );
    background-size: 8px 100%;
    opacity: 0.5;
    pointer-events: none;
    z-index: 4;
    mix-blend-mode: overlay;
  }

  .interface-lines {
    position: absolute;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    pointer-events: none;
    z-index: 2;
  }

  .interface-line {
    position: absolute;
    background: rgba(0, 150, 255, 0.3);
    transition: all 0.3s ease;
  }

  .interface-line:nth-child(1) {
    width: 20px;
    height: 1px;
    top: 15px;
    right: 15px;
  }

  .interface-line:nth-child(2) {
    width: 1px;
    height: 20px;
    top: 15px;
    right: 15px;
  }

  .interface-line:nth-child(3) {
    width: 1px;
    height: 20px;
    bottom: 15px;
    left: 15px;
  }

  .interface-line:nth-child(4) {
    width: 20px;
    height: 1px;
    bottom: 15px;
    left: 15px;
  }

  .hex-decoration {
    position: absolute;
    width: 30px;
    height: 34px;
    background: transparent;
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
    border: 1px solid rgba(0, 150, 255, 0.3);
    right: -15px;
    top: 50%;
    transform: translateY(-50%);
    opacity: 1;
    transition: all 0.3s ease;
    z-index: 2;
  }

  .input-status {
    position: absolute;
    bottom: -25px;
    right: 0;
    font-size: 12px;
    color: rgba(0, 150, 255, 0.5);
    letter-spacing: 1px;
    opacity: 0;
    transition: all 0.3s ease;
    pointer-events: none;
    text-transform: uppercase;
  }

  @keyframes scan-animation {
    0% {
      top: 0;
      opacity: 0;
    }
    10% {
      opacity: 1;
    }
    90% {
      opacity: 1;
    }
    100% {
      top: 100%;
      opacity: 0;
    }
  }

  @keyframes data-pulse {
    0% {
      transform: scaleY(1);
    }
    50% {
      transform: scaleY(1.8);
    }
    100% {
      transform: scaleY(1);
    }
  }

  @keyframes particle-float {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-10px);
    }
  }

  .holo-input:focus {
    background: rgba(0, 22, 46, 0.8);
    box-shadow:
      0 0 20px rgba(0, 150, 255, 0.4),
      inset 0 0 15px rgba(0, 0, 0, 0.9);
    color: rgba(0, 210, 255, 1);
  }

  .holo-input:focus::placeholder {
    color: rgba(0, 150, 255, 0.3);
    transform: translateX(10px);
  }

  .holo-input:focus ~ .input-border {
    border-color: rgba(0, 180, 255, 0.7);
  }

  .holo-input:focus ~ .input-border::before,
  .holo-input:focus ~ .input-border::after {
    border-color: rgba(0, 180, 255, 1);
    width: 30px;
    height: 30px;
  }

  .holo-input:focus ~ .holo-scan-line {
    opacity: 1;
    animation: scan-animation 2s infinite ease-in-out;
  }

  .holo-input:focus ~ .input-glow {
    opacity: 1;
  }

  .holo-input:focus ~ .input-active-indicator {
    opacity: 1;
    background: rgba(0, 200, 255, 1);
    box-shadow: 0 0 15px rgba(0, 200, 255, 0.7);
    transform: scale(1.2);
  }

  .holo-input:focus ~ .input-label {
    color: rgba(0, 200, 255, 1);
    text-shadow: 0 0 10px rgba(0, 200, 255, 0.7);
    transform: translateY(-5px);
  }

  .holo-input:focus ~ .input-data-visualization {
    opacity: 1;
  }

  .holo-input:focus ~ .input-data-visualization .data-segment {
    animation: data-pulse 2s infinite;
    animation-delay: calc(var(--index) * 0.1s);
  }

  .holo-input:focus ~ .input-status {
    opacity: 1;
  }

  .holo-input:focus ~ .interface-lines .interface-line {
    background: rgba(0, 200, 255, 0.6);
  }

  .holo-input:focus ~ .hex-decoration {
    border-color: rgba(0, 200, 255, 0.6);
    box-shadow: 0 0 10px rgba(0, 200, 255, 0.3);
    transform: translateY(-50%) rotate(30deg);
  }

  .holo-input:focus ~ .input-particles .input-particle {
    opacity: 1;
    animation: particle-float 3s infinite ease-in-out;
    animation-delay: calc(var(--index) * 0.2s);
  }

  .holo-input:hover {
    background: rgba(0, 15, 40, 0.75);
  }

  .holo-input:hover ~ .input-active-indicator {
    opacity: 0.6;
  }

  .holo-input:hover ~ .hex-decoration {
    border-color: rgba(0, 180, 255, 0.5);
  }

  .power-indicator {
    position: absolute;
    width: 100%;
    height: 2px;
    background: linear-gradient(
      90deg,
      rgba(0, 180, 255, 0.7) 0%,
      rgba(0, 180, 255, 0.3) 100%
    );
    bottom: 0;
    left: 0;
    transform: scaleX(0);
    transform-origin: left;
    transition: transform 0.3s ease;
    z-index: 3;
  }

  .holo-input:focus ~ .power-indicator {
    transform: scaleX(1);
  }

  .input-decoration {
    position: absolute;
    top: 50%;
    left: -30px;
    transform: translateY(-50%);
    width: 20px;
    height: 100%;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;
    opacity: 0.7;
    transition: all 0.3s ease;
    z-index: 2;
    pointer-events: none;
  }

  .decoration-dot {
    width: 4px;
    height: 4px;
    background: rgba(0, 150, 255, 0.7);
    border-radius: 50%;
    margin: 3px 0;
  }

  .decoration-line {
    width: 15px;
    height: 1px;
    background: rgba(0, 150, 255, 0.5);
    margin: 3px 0;
  }

  .holo-input:focus ~ .input-decoration {
    opacity: 1;
    transform: translateY(-50%) translateX(-5px);
  }

  .holo-input:focus ~ .input-decoration .decoration-dot {
    background: rgba(0, 200, 255, 1);
    box-shadow: 0 0 5px rgba(0, 200, 255, 0.7);
  }

  .holo-input:focus ~ .input-decoration .decoration-line {
    background: rgba(0, 200, 255, 0.7);
    box-shadow: 0 0 3px rgba(0, 200, 255, 0.5);
  }
`;

function SendMessage({ isDark }) {
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState(null)
  const maxLength = 500

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    
    try {
      const ipfsResult = await uploadToIPFS(message)
      setResult(ipfsResult)
      console.log('Загружено в IPFS:', ipfsResult)
    } catch (err) {
      setError('Ошибка при загрузке в IPFS. Убедитесь, что IPFS демон запущен.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <SendMessageWrapper>
      <Title>Отправить послание</Title>
      <Subtitle>Запишите ваши слова в вечность</Subtitle>

      <InfoText>
        Ваше послание будет навсегда записано в IPFS.
        После отправки его невозможно будет изменить или удалить.
      </InfoText>

      <MessageForm onSubmit={handleSubmit}>
        <HoloInputWrapper>
          <div className="input-container">
            <div className="input-field-container">
              <textarea 
                className="holo-input" 
                placeholder="..."
                value={message}
                onChange={(e) => setMessage(e.target.value.slice(0, maxLength))}
                maxLength={maxLength}
              />
              <div className="input-border" />
              <div className="holo-scan-line" />
              <div className="input-glow" />
              <div className="input-active-indicator" />
              <div className="input-label"></div>
              <div className="input-data-visualization">
                {[...Array(20)].map((_, i) => (
                  <div key={i} className="data-segment" style={{'--index': i + 1}} />
                ))}
              </div>
              <div className="input-particles">
                <div className="input-particle" style={{'--index': 1, top: '20%', left: '10%'}} />
                <div className="input-particle" style={{'--index': 2, top: '65%', left: '25%'}} />
                <div className="input-particle" style={{'--index': 3, top: '40%', left: '40%'}} />
                <div className="input-particle" style={{'--index': 4, top: '75%', left: '60%'}} />
                <div className="input-particle" style={{'--index': 5, top: '30%', left: '75%'}} />
                <div className="input-particle" style={{'--index': 6, top: '60%', left: '90%'}} />
              </div>
              <div className="input-holo-overlay" />
              <div className="interface-lines">
                <div className="interface-line" />
                <div className="interface-line" />
                <div className="interface-line" />
                <div className="interface-line" />
              </div>
              <div className="hex-decoration" />
              <div className="input-status"></div>
              <div className="power-indicator" />
              <div className="input-decoration">
                <div className="decoration-dot" />
                <div className="decoration-line" />
                <div className="decoration-dot" />
                <div className="decoration-line" />
                <div className="decoration-dot" />
                <div className="decoration-line" />
                <div className="decoration-dot" />
              </div>
            </div>
          </div>
        </HoloInputWrapper>

        <CharCount>
          {message.length} / {maxLength}
        </CharCount>
        
        <SubmitButton 
          type="submit" 
          isDark={isDark}
          disabled={!message.trim() || loading}
        >
          {loading ? 'Загрузка...' : 'Отправить в IPFS'}
        </SubmitButton>
      </MessageForm>

      {error && <ErrorBlock>{error}</ErrorBlock>}

      {result && (
        <ResultBlock isDark={isDark}>
          <h3>✅ Послание загружено в IPFS!</h3>
          <p><strong>CID:</strong> {result.cid}</p>
          <p><strong>Локальный просмотр:</strong></p>
          <a href={result.url} target="_blank" rel="noopener noreferrer" style={{ color: '#4a9eff' }}>
            {result.url}
          </a>
        </ResultBlock>
      )}

      <PlaceholderBlock>
        <Line isDark={isDark} />
        <Line isDark={isDark} />
        <Line isDark={isDark} />
      </PlaceholderBlock>
    </SendMessageWrapper>
  )
}

export default SendMessage