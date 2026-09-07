import styled from 'styled-components'

const ThanksToWrapper = styled.main`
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
  transition: color 1.5s cubic-bezier(0.4, 0, 0.2, 1);
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  font-style: italic;
  letter-spacing: 0.03em;
  opacity: 0.7;
  margin-bottom: 3rem;
  transition: color 1.5s cubic-bezier(0.4, 0, 0.2, 1);
`;

const SectionTitle = styled.h2`
  font-size: 1.8rem;
  font-weight: normal;
  letter-spacing: 0.02em;
  margin: 3rem 0 1.5rem;
  transition: color 1.5s cubic-bezier(0.4, 0, 0.2, 1);
`;

const ThanksList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  margin: 3rem 0;
  text-align: left;
`;

const ThanksItem = styled.div`
  padding: 1.5rem;
  border: 1px solid ${props => props.isDark ? '#333' : '#e0dcd5'};
  border-radius: 12px;
  transition: border-color 0.3s ease, transform 0.3s ease;

  &:hover {
    transform: translateX(5px);
    border-color: ${props => props.isDark ? '#555' : '#c0b8ae'};
  }
`;

const ThanksName = styled.h3`
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
  font-weight: normal;
`;

const ThanksDescription = styled.p`
  font-size: 0.9rem;
  opacity: 0.7;
  line-height: 1.5;
`;

const ResourcesList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin: 2rem 0;
  text-align: left;
`;

const ResourceLink = styled.a`
  display: block;
  padding: 1rem 1.5rem;
  border: 1px solid ${props => props.isDark ? '#333' : '#e0dcd5'};
  border-radius: 12px;
  text-decoration: none;
  color: inherit;
  font-size: 0.9rem;
  transition: border-color 0.3s ease, transform 0.3s ease, background-color 0.3s ease;

  &:hover {
    transform: translateX(5px);
    border-color: ${props => props.isDark ? '#555' : '#c0b8ae'};
    background-color: ${props => props.isDark ? '#1a1a1a' : '#f0ede8'};
  }
`;

const ResourceName = styled.span`
  display: block;
  font-weight: bold;
  margin-bottom: 0.25rem;
`;

const ResourceUrl = styled.span`
  display: block;
  font-size: 0.8rem;
  opacity: 0.6;
`;

const PlaceholderBlock = styled.div`
  margin-top: 4rem;
`;

const Line = styled.div`
  height: 1px;
  margin: 1.5rem auto;
  max-width: 400px;
  background-color: ${props => props.isDark ? '#444' : '#d0cac2'};
  transition: background-color 1.5s cubic-bezier(0.4, 0, 0.2, 1);

  &:nth-child(2) {
    max-width: 300px;
  }

  &:nth-child(3) {
    max-width: 200px;
  }
`;

function ThanksTo({ isDark }) {
  return (
    <ThanksToWrapper>
      <Title>Благодарности</Title>
      <Subtitle>Тем, кто вдохновил этот проект</Subtitle>
      
      <ThanksList>
        <ThanksItem isDark={isDark}>
          <ThanksName>Ethereum Foundation</ThanksName>
          <ThanksDescription>
            За создание децентрализованной платформы, которая делает возможным вечное хранение информации
          </ThanksDescription>
        </ThanksItem>

        <ThanksItem isDark={isDark}>
          <ThanksName>Сообщество IPFS</ThanksName>
          <ThanksDescription>
            За разработку распределенной файловой системы для децентрализованного хранения данных
          </ThanksDescription>
        </ThanksItem>

        <ThanksItem isDark={isDark}>
          <ThanksName>Разработчики React</ThanksName>
          <ThanksDescription>
            За создание библиотеки, которая делает разработку интерфейсов простой и элегантной
          </ThanksDescription>
        </ThanksItem>

        <ThanksItem isDark={isDark}>
          <ThanksName>Все контрибьюторы</ThanksName>
          <ThanksDescription>
            Каждый, кто вносит вклад в развитие децентрализованных технологий и вечного хранения информации
          </ThanksDescription>
        </ThanksItem>
      </ThanksList>

      <SectionTitle>Ресурсы</SectionTitle>
      
      <ResourcesList>
        <ResourceLink 
          href="https://uiverse.io/kiranmayee-abbireddy/average-insect-70" 
          target="_blank" 
          rel="noopener noreferrer"
          isDark={isDark}
        >
          <ResourceName>Background</ResourceName>
          <ResourceUrl>uiverse.io/kiranmayee-abbireddy/average-insect-70</ResourceUrl>
        </ResourceLink>

        <ResourceLink 
          href="https://uiverse.io/AatreyuShau/brown-baboon-8" 
          target="_blank" 
          rel="noopener noreferrer"
          isDark={isDark}
        >
          <ResourceName>Button</ResourceName>
          <ResourceUrl>uiverse.io/AatreyuShau/brown-baboon-8</ResourceUrl>
        </ResourceLink>

        <ResourceLink 
          href="https://uiverse.io/RiccardoRapelli/jolly-chicken-91" 
          target="_blank" 
          rel="noopener noreferrer"
          isDark={isDark}
        >
          <ResourceName>Jolly Chicken</ResourceName>
          <ResourceUrl>uiverse.io/RiccardoRapelli/jolly-chicken-91</ResourceUrl>
        </ResourceLink>

        <ResourceLink 
          href="https://uiverse.io/JkHuger/new-deer-97" 
          target="_blank" 
          rel="noopener noreferrer"
          isDark={isDark}
        >
          <ResourceName>New Deer</ResourceName>
          <ResourceUrl>uiverse.io/JkHuger/new-deer-97</ResourceUrl>
        </ResourceLink>

        <ResourceLink 
          href="https://uiverse.io/preet_7613/fat-rattlesnake-0" 
          target="_blank" 
          rel="noopener noreferrer"
          isDark={isDark}
        >
          <ResourceName>Fat Rattlesnake</ResourceName>
          <ResourceUrl>uiverse.io/preet_7613/fat-rattlesnake-0</ResourceUrl>
        </ResourceLink>

        <ResourceLink 
          href="https://uiverse.io/Nawsome/fresh-panther-41" 
          target="_blank" 
          rel="noopener noreferrer"
          isDark={isDark}
        >
          <ResourceName>Fresh Panther</ResourceName>
          <ResourceUrl>uiverse.io/Nawsome/fresh-panther-41</ResourceUrl>
        </ResourceLink>
      </ResourcesList>

      <PlaceholderBlock>
        <Line isDark={isDark} />
        <Line isDark={isDark} />
        <Line isDark={isDark} />
      </PlaceholderBlock>
    </ThanksToWrapper>
  )
}

export default ThanksTo