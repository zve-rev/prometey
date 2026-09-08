import styled from 'styled-components'
import { palette, fonts } from '../theme'

const Wrapper = styled.main`
  max-width: 680px;
  margin: 0 auto;
  padding: 4.5rem 1.5rem 4rem;
  position: relative;
  z-index: 10;
  text-align: center;
`;

const Title = styled.h1`
  font-size: clamp(1.9rem, 4vw, 2.4rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 0.6rem;
`;

const Subtitle = styled.p`
  font-size: 1rem;
  color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
  margin-bottom: 2.5rem;
`;

const Card = styled.div`
  display: flex;
  flex-direction: column;
  text-align: left;
  background-color: ${p => (p.isDark ? palette.dark.card : palette.light.card)};
  border: 1px solid ${p => (p.isDark ? palette.dark.cardBorder : palette.light.cardBorder)};
  border-radius: 16px;
  box-shadow: 0 1px 2px ${p => (p.isDark ? palette.dark.cardShadow : palette.light.cardShadow)};
`;

const FAQRow = styled.div`
  padding: 16px;

  & + & {
    border-top: 1px solid ${p => (p.isDark ? palette.dark.cardRowSeparator : palette.light.cardRowSeparator)};
  }
`;

const QuestionRow = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 0.7rem;
  margin-bottom: 0.5rem;
`;

const QuestionMark = styled.span`
  flex-shrink: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background-color: ${p => (p.isDark ? palette.dark.accentSoft : palette.light.accentSoft)};
  color: ${p => (p.isDark ? palette.dark.accent : palette.light.accent)};
  font-family: ${fonts.mono};
  font-size: 0.78rem;
  font-weight: 700;
  margin-top: 0.1rem;
`;

const Question = styled.h3`
  font-size: 0.98rem;
  font-weight: 600;
`;

const Answer = styled.p`
  font-size: 0.88rem;
  line-height: 1.6;
  color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
  margin-left: 2.15rem;
`;

const faqs = [
  {
    question: 'Что такое Immutable Ink?',
    answer:
      'Immutable Ink — это платформа для вечного хранения посланий в блокчейне Ethereum. Каждое послание становится неизменяемой частью истории.',
  },
  {
    question: 'Как работает хранение в блокчейне?',
    answer:
      'Ваше послание записывается в транзакцию и сохраняется в блокчейне Ethereum навсегда. Никто не может изменить или удалить его после записи.',
  },
  {
    question: 'Сколько стоит отправить послание?',
    answer:
      'Стоимость зависит от текущей цены газа в сети Ethereum. Вы платите только за транзакцию, необходимую для записи вашего послания.',
  },
  {
    question: 'Могу ли я удалить своё послание?',
    answer:
      'Нет. После записи в блокчейн послание становится неизменяемым. Это главная особенность Immutable Ink — вечное хранение информации.',
  },
  {
    question: 'Нужен ли мне криптокошелёк?',
    answer:
      'Да, для отправки послания вам потребуется Ethereum-кошелёк, например MetaMask, для подписания транзакции.',
  },
]

function FAQ({ isDark }) {
  return (
    <Wrapper>
      <Title>FAQ</Title>
      <Subtitle isDark={isDark}>Часто задаваемые вопросы</Subtitle>

      <Card isDark={isDark}>
        {faqs.map((item, i) => (
          <FAQRow key={item.question} isDark={isDark}>
            <QuestionRow>
              <QuestionMark isDark={isDark}>{String(i + 1).padStart(2, '0')}</QuestionMark>
              <Question>{item.question}</Question>
            </QuestionRow>
            <Answer isDark={isDark}>{item.answer}</Answer>
          </FAQRow>
        ))}
      </Card>
    </Wrapper>
  )
}

export default FAQ
