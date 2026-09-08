import styled from 'styled-components'
import { palette, fonts } from '../theme'

const Wrapper = styled.main`
  position: relative;
  z-index: 10;
  text-align: center;
`;

const FirstScreen = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 6rem 1.5rem 4rem;
`;

const BlockRow = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-bottom: 2.25rem;
`;

const Block = styled.div`
  width: 14px;
  height: 14px;
  border-radius: 4px;
  animation: pulse 1.8s ease-in-out infinite;
  animation-delay: ${p => p.$delay || '0s'};
  background-color: ${p => (p.isDark ? palette.dark.cardBorder : palette.light.cardBorder)};

  @keyframes pulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.35; background-color: ${p => (p.isDark ? palette.dark.accent : palette.light.accent)}; }
  }
`;

const Title = styled.h1`
  font-size: clamp(2.1rem, 4.5vw, 2.9rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.05rem;
  color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
  margin-bottom: 2.5rem;
`;

const Description = styled.p`
  font-size: 1rem;
  line-height: 1.65;
  color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
  margin-bottom: 2.5rem;
  max-width: 540px;
`;

const ScrollButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border: 1px solid ${p => (p.isDark ? palette.dark.cardBorder : palette.light.cardBorder)};
  border-radius: 10px;
  background-color: transparent;
  color: inherit;
  font-family: ${fonts.sans};
  font-size: 0.85rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  padding: 0.8rem 1.4rem;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease;

  &:hover {
    border-color: ${p => (p.isDark ? palette.dark.accent : palette.light.accent)};
    color: ${p => (p.isDark ? palette.dark.accent : palette.light.accent)};
  }
`;

const ArrowIcon = styled.span`
  display: inline-block;
  animation: bounce 2s infinite;
  text-transform: none;

  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
    40% { transform: translateY(4px); }
    60% { transform: translateY(2px); }
  }
`;

const SecondScreen = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 1.5rem;
`;

const SectionTitle = styled.h2`
  font-size: clamp(1.6rem, 3.5vw, 2.1rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  margin-bottom: 2.5rem;
`;

const StepsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  max-width: 920px;
  width: 100%;

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

const StepCard = styled.div`
  text-align: left;
  background-color: ${p => (p.isDark ? palette.dark.card : palette.light.card)};
  border: 1px solid ${p => (p.isDark ? palette.dark.cardBorder : palette.light.cardBorder)};
  border-radius: 16px;
  box-shadow: 0 1px 2px ${p => (p.isDark ? palette.dark.cardShadow : palette.light.cardShadow)};
  padding: 1.4rem;
`;

const StepNumber = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background-color: ${p => (p.isDark ? palette.dark.accentSoft : palette.light.accentSoft)};
  color: ${p => (p.isDark ? palette.dark.accent : palette.light.accent)};
  font-family: ${fonts.mono};
  font-size: 0.8rem;
  font-weight: 700;
  margin-bottom: 0.9rem;
`;

const StepTitle = styled.h3`
  font-size: 1.02rem;
  font-weight: 600;
  margin-bottom: 0.4rem;
`;

const StepText = styled.p`
  font-size: 0.88rem;
  line-height: 1.55;
  color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
`;

const steps = [
  {
    title: 'Вы пишете текст',
    text: 'Введите послание в форме — до 500 символов, любые слова, которые хотите сохранить навсегда.',
  },
  {
    title: 'Загрузка в IPFS',
    text: 'Текст хешируется и распределяется по узлам IPFS, получая уникальный неизменяемый идентификатор — CID.',
  },
  {
    title: 'Ссылка остаётся навсегда',
    text: 'CID можно сохранить или поделиться им — по этому адресу послание останется доступным и неизменным.',
  },
]

function HowItWorks({ isDark }) {
  const scrollToSection = () => {
    const section = document.getElementById('write-section')
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <Wrapper>
      <FirstScreen>
        <BlockRow>
          <Block isDark={isDark} $delay="0s" />
          <Block isDark={isDark} $delay="0.2s" />
          <Block isDark={isDark} $delay="0.4s" />
          <Block isDark={isDark} $delay="0.6s" />
          <Block isDark={isDark} $delay="0.8s" />
        </BlockRow>

        <Title>Как это работает</Title>
        <Subtitle isDark={isDark}>Пошаговое руководство</Subtitle>

        <Description isDark={isDark}>
          Immutable Ink позволяет навсегда сохранить ваши слова в децентрализованном хранилище.
          Каждое послание становится неизменяемой частью истории.
        </Description>

        <ScrollButton isDark={isDark} onClick={scrollToSection}>
          Листать дальше
          <ArrowIcon>↓</ArrowIcon>
        </ScrollButton>
      </FirstScreen>

      <SecondScreen id="write-section">
        <SectionTitle>Три шага до вечности</SectionTitle>

        <StepsGrid>
          {steps.map((step, i) => (
            <StepCard key={step.title} isDark={isDark}>
              <StepNumber>{String(i + 1).padStart(2, '0')}</StepNumber>
              <StepTitle>{step.title}</StepTitle>
              <StepText isDark={isDark}>{step.text}</StepText>
            </StepCard>
          ))}
        </StepsGrid>
      </SecondScreen>
    </Wrapper>
  )
}

export default HowItWorks
