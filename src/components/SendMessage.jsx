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

const TextArea = styled.textarea`
  width: 100%;
  min-height: 200px;
  padding: 1.5rem;
  border: 1px solid ${props => props.isDark ? '#333' : '#e0dcd5'};
  border-radius: 12px;
  background: transparent;
  resize: vertical;
  font-family: 'Georgia', 'Times New Roman', serif;
  font-size: 1rem;
  line-height: 1.6;
  color: inherit;
  transition: border-color 0.3s ease;
  
  &::placeholder {
    opacity: 0.5;
    font-style: italic;
  }

  &:focus {
    outline: none;
    border-color: ${props => props.isDark ? '#555' : '#c0b8ae'};
  }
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
        <TextArea 
          isDark={isDark}
          placeholder="Напишите ваше послание здесь..."
          value={message}
          onChange={(e) => setMessage(e.target.value.slice(0, maxLength))}
          maxLength={maxLength}
        />
        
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