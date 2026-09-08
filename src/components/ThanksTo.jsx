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

const SectionLabel = styled.h2`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
  margin: 3rem 0 0.9rem;
  text-align: left;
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

const CardRow = styled.div`
  padding: 16px;

  & + & {
    border-top: 1px solid ${p => (p.isDark ? palette.dark.cardRowSeparator : palette.light.cardRowSeparator)};
  }
`;

const ThanksName = styled.h3`
  font-size: 0.98rem;
  font-weight: 600;
  margin-bottom: 0.3rem;
`;

const ThanksDescription = styled.p`
  font-size: 0.88rem;
  line-height: 1.55;
  color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
`;

const ResourceRow = styled.a`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  padding: 14px 16px;
  text-decoration: none;
  color: inherit;
  transition: background-color 0.15s ease;

  &:hover {
    background-color: ${p => (p.isDark ? palette.dark.muted : palette.light.muted)};
    text-decoration: none;
  }

  & + & {
    border-top: 1px solid ${p => (p.isDark ? palette.dark.cardRowSeparator : palette.light.cardRowSeparator)};
  }
`;

const ResourceName = styled.span`
  font-weight: 600;
  font-size: 0.92rem;
`;

const ResourceUrl = styled.span`
  font-family: ${fonts.mono};
  font-size: 0.78rem;
  color: ${p => (p.isDark ? palette.dark.accent : palette.light.accent)};
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`;

function ThanksTo({ isDark }) {
  return (
    <Wrapper>
      <Title>Благодарности</Title>
      <Subtitle isDark={isDark}>Тем, кто вдохновил этот проект</Subtitle>

      <Card isDark={isDark}>
        <CardRow isDark={isDark}>
          <ThanksName>Ethereum Foundation</ThanksName>
          <ThanksDescription isDark={isDark}>
            За создание децентрализованной платформы, которая делает возможным вечное хранение информации
          </ThanksDescription>
        </CardRow>

        <CardRow isDark={isDark}>
          <ThanksName>Сообщество IPFS</ThanksName>
          <ThanksDescription isDark={isDark}>
            За разработку распределенной файловой системы для децентрализованного хранения данных
          </ThanksDescription>
        </CardRow>

        <CardRow isDark={isDark}>
          <ThanksName>Разработчики React</ThanksName>
          <ThanksDescription isDark={isDark}>
            За создание библиотеки, которая делает разработку интерфейсов простой и элегантной
          </ThanksDescription>
        </CardRow>

        <CardRow isDark={isDark}>
          <ThanksName>Все контрибьюторы</ThanksName>
          <ThanksDescription isDark={isDark}>
            Каждый, кто вносит вклад в развитие децентрализованных технологий и вечного хранения информации
          </ThanksDescription>
        </CardRow>
      </Card>

      <SectionLabel isDark={isDark}>Ресурсы</SectionLabel>

      <Card isDark={isDark}>
        <ResourceRow href="https://rsms.me/inter/" target="_blank" rel="noopener noreferrer" isDark={isDark}>
          <ResourceName>Шрифт Inter</ResourceName>
          <ResourceUrl isDark={isDark}>rsms.me/inter</ResourceUrl>
        </ResourceRow>

        <ResourceRow href="https://design.ubuntu.com/font/" target="_blank" rel="noopener noreferrer" isDark={isDark}>
          <ResourceName>Шрифт Ubuntu Mono</ResourceName>
          <ResourceUrl isDark={isDark}>design.ubuntu.com/font</ResourceUrl>
        </ResourceRow>

        <ResourceRow href="https://ipfs.tech" target="_blank" rel="noopener noreferrer" isDark={isDark}>
          <ResourceName>IPFS</ResourceName>
          <ResourceUrl isDark={isDark}>ipfs.tech</ResourceUrl>
        </ResourceRow>
      </Card>
    </Wrapper>
  )
}

export default ThanksTo
