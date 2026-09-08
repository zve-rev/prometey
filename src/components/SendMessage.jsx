import styled from 'styled-components'
import { useState } from 'react'
import { uploadToIPFS } from '../utils/ipfs'
import { palette, fonts } from '../theme'

const Wrapper = styled.main`
  max-width: 620px;
  margin: 0 auto;
  padding: 4.5rem 1.5rem 4rem;
  position: relative;
  z-index: 10;
`;

const Title = styled.h1`
  font-size: clamp(1.9rem, 4vw, 2.4rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  text-align: center;
  margin-bottom: 0.6rem;
`;

const Subtitle = styled.p`
  font-size: 1rem;
  text-align: center;
  color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
  margin-bottom: 2rem;
`;

const Card = styled.div`
  display: flex;
  flex-direction: column;
  background-color: ${p => (p.isDark ? palette.dark.card : palette.light.card)};
  border: 1px solid ${p => (p.isDark ? palette.dark.cardBorder : palette.light.cardBorder)};
  border-radius: 16px;
  box-shadow: 0 1px 2px ${p => (p.isDark ? palette.dark.cardShadow : palette.light.cardShadow)};
`;

const Card2 = styled(Card)`
  margin-top: 18px;
`;

const CardTitle = styled.div`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
  padding: 15px 16px 14px;
  border-bottom: 1px solid ${p => (p.isDark ? palette.dark.cardRowSeparator : palette.light.cardRowSeparator)};
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 180px;
  border: none;
  background: transparent;
  resize: vertical;
  font-family: ${fonts.mono};
  font-size: 0.92rem;
  line-height: 1.6;
  color: inherit;
  padding: 16px;

  &::placeholder {
    color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
  }

  &:focus {
    outline: none;
  }
`;

const CardFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  padding: 0 16px 14px;
`;

const CharCount = styled.span`
  font-family: ${fonts.mono};
  font-size: 0.78rem;
  color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const SubmitButton = styled.button`
  border: none;
  border-radius: 10px;
  background-color: ${palette.dark.button};
  color: #ffffff;
  font-family: ${fonts.sans};
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  padding: 0.95rem 0;
  cursor: pointer;
  transition: background-color 0.15s ease;

  &:hover:not(:disabled) {
    background-color: ${palette.dark.buttonHover};
  }

  &:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }
`;

const ErrorBox = styled.div`
  margin-top: 1.25rem;
  padding: 16px;
  border-radius: 12px;
  border: 1px solid ${palette.dark.danger};
  background-color: ${p => (p.isDark ? palette.dark.dangerSoft : palette.light.dangerSoft)};
  color: ${palette.dark.danger};
  font-size: 0.88rem;
  line-height: 1.5;
`;

const ReceiptHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  padding: 14px 16px;
  border-bottom: 1px solid ${p => (p.isDark ? palette.dark.cardRowSeparator : palette.light.cardRowSeparator)};
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border-radius: 6px;
  padding: 5px 10px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: ${p => (p.isDark ? palette.dark.success : palette.light.success)};
  background-color: ${p => (p.isDark ? palette.dark.successSoft : palette.light.successSoft)};

  &::before {
    content: '';
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background-color: currentColor;
  }
`;

const CardRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin: 0 16px;
  padding: 13px 0;

  & + & {
    border-top: 1px solid ${p => (p.isDark ? palette.dark.cardRowSeparator : palette.light.cardRowSeparator)};
  }
`;

const RowName = styled.span`
  color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
  font-weight: 500;
  font-size: 0.9rem;
  flex-shrink: 0;
`;

const RowValue = styled.a`
  font-family: ${fonts.mono};
  font-size: 0.85rem;
  color: ${p => (p.isDark ? palette.dark.accent : palette.light.accent)};
  text-decoration: none;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  max-width: 60%;

  &:hover {
    text-decoration: underline;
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
    <Wrapper>
      <Title>Отправить послание</Title>
      <Subtitle isDark={isDark}>Запишите ваши слова в вечность</Subtitle>

      <Form onSubmit={handleSubmit}>
        <Card isDark={isDark}>
          <CardTitle isDark={isDark}>Послание</CardTitle>
          <TextArea
            isDark={isDark}
            placeholder="Напишите ваше послание здесь..."
            value={message}
            onChange={(e) => setMessage(e.target.value.slice(0, maxLength))}
            maxLength={maxLength}
          />
          <CardFooter>
            <CharCount isDark={isDark}>{message.length} / {maxLength}</CharCount>
          </CardFooter>
        </Card>

        <SubmitButton type="submit" disabled={!message.trim() || loading}>
          {loading ? 'Загрузка...' : 'Отправить в IPFS'}
        </SubmitButton>
      </Form>

      {error && <ErrorBox isDark={isDark}>{error}</ErrorBox>}

      {result && (
        <Card2 isDark={isDark}>
          <ReceiptHeader isDark={isDark}>
            <StatusBadge isDark={isDark}>Сохранено</StatusBadge>
          </ReceiptHeader>
          <CardRow isDark={isDark}>
            <RowName isDark={isDark}>CID</RowName>
            <RowValue as="span">{result.cid}</RowValue>
          </CardRow>
          <CardRow isDark={isDark}>
            <RowName isDark={isDark}>Локальный просмотр</RowName>
            <RowValue href={result.url} target="_blank" rel="noopener noreferrer">
              {result.url}
            </RowValue>
          </CardRow>
        </Card2>
      )}
    </Wrapper>
  )
}

export default SendMessage
