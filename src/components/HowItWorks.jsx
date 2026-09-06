import styled from 'styled-components'

const HowItWorksWrapper = styled.main`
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

const CardContainer = styled.div`
  margin: 3rem 0;
  display: flex;
  justify-content: center;
  position: relative;
  z-index: 100;
`;

const CardWrapper = styled.div`
  .card {
    width: 195px;
    height: 285px;
    background: #313131;
    border-radius: 20px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    color: white;
    transition: 0.2s ease-in-out;
    position: relative;
    cursor: pointer;
  }

  .img {
    height: 60%;
    position: absolute;
    transition: 0.2s ease-in-out;
    z-index: 1;
  }

  .textBox {
    opacity: 0;
    display: flex;
    flex-direction: column;
    align-items: start;
    justify-content: end;
    width: 100%;
    height: 100%;
    gap: 0em;
    padding: 1em;
    z-index: 5;
    transition: 0.2s ease-in-out;
  }

  .textBox > .head {
    font-size: 1em;
    font-weight: bold;
  }

  .textBox > .price {
    font-size: 1em;
    font-weight: bold;
  }

  .textBox > .discription {
    font-size: 0.8em;
    color: lightgrey;
    font-weight: light;
  }

  .card:hover > .textBox {
    opacity: 1;
    gap: 0.5em;
  }

  .card:hover > .img {
    filter: blur(3px);
    animation: anim 3s infinite ease-in-out;
  }

  @keyframes anim {
    50% {
      transform: translateY(-10%) rotate(5deg);
    }
  }

  .card:hover {
    transform: scale(1.04);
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

const Description = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  opacity: 0.8;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

function HowItWorks({ isDark }) {
  return (
    <HowItWorksWrapper>
      <Title>Как это работает</Title>
      <Subtitle>Пошаговое руководство</Subtitle>
      
      <Description>
        Immutable Ink позволяет навсегда сохранить ваши слова в блокчейне Ethereum.
        Каждое послание становится неизменяемой частью истории.
      </Description>

      {/* Карточка Ethereum */}
      <CardContainer>
        <CardWrapper>
          <div className="card">
            <svg xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 0 784.37 1277.39" clipRule="evenodd" fillRule="evenodd" imageRendering="optimizeQuality" textRendering="geometricPrecision" shapeRendering="geometricPrecision" version="1.1" height="100%" width="100%" xmlSpace="preserve" xmlns="http://www.w3.org/2000/svg" className="img">
              <g id="Layer_x0020_1">
                <metadata id="CorelCorpID_0Corel-Layer" />
                <g id="_1421394342400">
                  <g>
                    <polygon points="392.07,0 383.5,29.11 383.5,873.74 392.07,882.29 784.13,650.54" fillRule="nonzero" fill="#343434" />
                    <polygon points="392.07,0 -0,650.54 392.07,882.29 392.07,472.33" fillRule="nonzero" fill="#8C8C8C" />
                    <polygon points="392.07,956.52 387.24,962.41 387.24,1263.28 392.07,1277.38 784.37,724.89" fillRule="nonzero" fill="#3C3C3B" />
                    <polygon points="392.07,1277.38 392.07,956.52 -0,724.89" fillRule="nonzero" fill="#8C8C8C" />
                    <polygon points="392.07,882.29 784.13,650.54 392.07,472.33" fillRule="nonzero" fill="#141414" />
                    <polygon points="0,650.54 392.07,882.29 392.07,472.33" fillRule="nonzero" fill="#393939" />
                  </g>
                </g>
              </g>
            </svg>
            <div className="textBox">
              <p className="head">Ethereum</p>
              <p className="discription">Cryptocurrency</p>
              <p className="price">1.654,34€</p>
            </div>
          </div>
        </CardWrapper>
      </CardContainer>

      <PlaceholderBlock>
        <Line isDark={isDark} />
        <Line isDark={isDark} />
        <Line isDark={isDark} />
      </PlaceholderBlock>
    </HowItWorksWrapper>
  )
}

export default HowItWorks