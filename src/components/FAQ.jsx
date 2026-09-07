import styled from 'styled-components'

const FAQWrapper = styled.main`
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

const FAQList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin: 3rem 0;
  text-align: left;
`;

const FAQItem = styled.div`
  padding: 1.5rem;
  border: 1px solid ${props => props.isDark ? '#333' : '#e0dcd5'};
  border-radius: 12px;
  transition: border-color 0.3s ease, transform 0.3s ease;

  &:hover {
    transform: translateX(5px);
    border-color: ${props => props.isDark ? '#555' : '#c0b8ae'};
  }
`;

const Question = styled.h3`
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  font-weight: normal;
`;

const Answer = styled.p`
  font-size: 0.9rem;
  opacity: 0.7;
  line-height: 1.5;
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

function FAQ({ isDark }) {
  return (
    <FAQWrapper>
      <Title>FAQ</Title>
      <Subtitle>Часто задаваемые вопросы</Subtitle>
      
      <FAQList>
        <FAQItem isDark={isDark}>
          <Question>Что такое Immutable Ink?</Question>
          <Answer>
            Immutable Ink — это платформа для вечного хранения посланий в блокчейне Ethereum. 
            Каждое послание становится неизменяемой частью истории.
          </Answer>
        </FAQItem>

        <FAQItem isDark={isDark}>
          <Question>Как работает хранение в блокчейне?</Question>
          <Answer>
            Ваше послание записывается в транзакцию и сохраняется в блокчейне Ethereum навсегда. 
            Никто не может изменить или удалить его после записи.
          </Answer>
        </FAQItem>

        <FAQItem isDark={isDark}>
          <Question>Сколько стоит отправить послание?</Question>
          <Answer>
            Стоимость зависит от текущей цены газа в сети Ethereum. 
            Вы платите только за транзакцию, необходимую для записи вашего послания.
          </Answer>
        </FAQItem>

        <FAQItem isDark={isDark}>
          <Question>Могу ли я удалить своё послание?</Question>
          <Answer>
            Нет. После записи в блокчейн послание становится неизменяемым. 
            Это главная особенность Immutable Ink — вечное хранение информации.
          </Answer>
        </FAQItem>

        <FAQItem isDark={isDark}>
          <Question>Нужен ли мне криптокошелёк?</Question>
          <Answer>
            Да, для отправки послания вам потребуется Ethereum-кошелёк, 
            например MetaMask, для подписания транзакции.
          </Answer>
        </FAQItem>
      </FAQList>

      <PlaceholderBlock>
        <Line isDark={isDark} />
        <Line isDark={isDark} />
        <Line isDark={isDark} />
      </PlaceholderBlock>
    </FAQWrapper>
  )
}

export default FAQ