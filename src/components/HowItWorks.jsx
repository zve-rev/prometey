import styled from 'styled-components'

const HowItWorksWrapper = styled.main`
  position: relative;
  z-index: 100;
  text-align: center;
`;

const FirstScreen = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 6rem 2rem 4rem;
`;

const GearboxWrapper = styled.div`
  margin-bottom: 2rem;
  display: block;
  visibility: visible;
  opacity: 1;

  @keyframes clockwise {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
    }
  }

  @keyframes counter-clockwise {
    0% {
      transform: rotate(0deg);
    }
    100% {
      transform: rotate(-360deg);
    }
  }

  .gearbox {
    background: #111;
    height: 150px;
    width: 200px;
    position: relative;
    border: none;
    overflow: hidden;
    border-radius: 6px;
    box-shadow: 0px 0px 0px 1px rgba(255, 255, 255, 0.1);
    display: block;
    visibility: visible;
  }

  .gearbox .overlay {
    border-radius: 6px;
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    z-index: 10;
    box-shadow: inset 0px 0px 20px black;
    transition: background 0.2s;
    background: transparent;
  }

  .gear {
    position: absolute;
    height: 60px;
    width: 60px;
    box-shadow: 0px -1px 0px 0px #888888, 0px 1px 0px 0px black;
    border-radius: 30px;
  }

  .gear.large {
    height: 120px;
    width: 120px;
    border-radius: 60px;
  }

  .gear.large:after {
    height: 96px;
    width: 96px;
    border-radius: 48px;
    margin-left: -48px;
    margin-top: -48px;
  }

  .gear.one {
    top: 12px;
    left: 10px;
  }

  .gear.two {
    top: 61px;
    left: 60px;
  }

  .gear.three {
    top: 110px;
    left: 10px;
  }

  .gear.four {
    top: 13px;
    left: 128px;
  }

  .gear:after {
    content: "";
    position: absolute;
    height: 36px;
    width: 36px;
    border-radius: 36px;
    background: #111;
    top: 50%;
    left: 50%;
    margin-left: -18px;
    margin-top: -18px;
    z-index: 3;
    box-shadow: 0px 0px 10px rgba(255, 255, 255, 0.1), inset 0px 0px 10px rgba(0, 0, 0, 0.1), inset 0px 2px 0px 0px #090909, inset 0px -1px 0px 0px #888888;
  }

  .gear-inner {
    position: relative;
    height: 100%;
    width: 100%;
    background: #555;
    border-radius: 30px;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .large .gear-inner {
    border-radius: 60px;
  }

  .gear.one .gear-inner {
    animation: counter-clockwise 3s infinite linear;
  }

  .gear.two .gear-inner {
    animation: clockwise 3s infinite linear;
  }

  .gear.three .gear-inner {
    animation: counter-clockwise 3s infinite linear;
  }

  .gear.four .gear-inner {
    animation: counter-clockwise 6s infinite linear;
  }

  .gear-inner .bar {
    background: #555;
    height: 16px;
    width: 76px;
    position: absolute;
    left: 50%;
    margin-left: -38px;
    top: 50%;
    margin-top: -8px;
    border-radius: 2px;
    border-left: 1px solid rgba(255, 255, 255, 0.1);
    border-right: 1px solid rgba(255, 255, 255, 0.1);
  }

  .large .gear-inner .bar {
    margin-left: -68px;
    width: 136px;
  }

  .gear-inner .bar:nth-child(2) {
    transform: rotate(60deg);
  }

  .gear-inner .bar:nth-child(3) {
    transform: rotate(120deg);
  }

  .gear-inner .bar:nth-child(4) {
    transform: rotate(90deg);
  }

  .gear-inner .bar:nth-child(5) {
    transform: rotate(30deg);
  }

  .gear-inner .bar:nth-child(6) {
    transform: rotate(150deg);
  }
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

const Description = styled.p`
  font-size: 1rem;
  line-height: 1.6;
  opacity: 0.8;
  margin-bottom: 2rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
`;

const ScrollButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.5rem;
  background-color: transparent;
  border: 1px solid ${props => props.isDark ? '#333' : '#e0dcd5'};
  border-radius: 25px;
  cursor: pointer;
  font-family: 'Georgia', 'Times New Roman', serif;
  font-size: 0.95rem;
  letter-spacing: 0.03em;
  color: inherit;
  transition: all 0.3s ease;

  &:hover {
    border-color: ${props => props.isDark ? '#555' : '#c0b8ae'};
    transform: translateY(2px);
  }
`;

const ArrowIcon = styled.span`
  display: inline-block;
  animation: bounce 2s infinite;

  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% {
      transform: translateY(0);
    }
    40% {
      transform: translateY(5px);
    }
    60% {
      transform: translateY(3px);
    }
  }
`;

const SecondScreen = styled.section`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 4rem 2rem;
  overflow: visible;
`;

const SectionTitle = styled.h2`
  font-size: 2.5rem;
  font-weight: normal;
  letter-spacing: 0.02em;
  margin-bottom: 2rem;
  transition: color 0.5s cubic-bezier(0.4, 0, 0.2, 1);
`;

const PatternWrapper = styled.div`
  width: 100%;
  max-width: 500px;
  display: block;
  visibility: visible;
  opacity: 1;

  .press * {
    border: 0;
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  
  .press {
    background: #86a6f9;
    position: relative;
    width: 100%;
    height: 400px;
    margin: 0 auto;
    overflow: hidden;
    font-size: 12px;
    color: #17181c;
    font-family: serif;
    line-height: 1.5;
    border-radius: 20px;
    display: block;
    visibility: visible;
  }
  
  .press-container {
    display: block;
  }
  
  .press .sheet {
    overflow: hidden;
  }
  
  .press .sheet,
  .press .sheet:before,
  .press .roll {
    position: absolute;
  }
  
  .press .sheet,
  .press .roll {
    top: 50%;
    left: 50%;
  }
  
  .press .sheet {
    width: 4em;
    height: 6em;
    transform: translate(-50%, -50%) rotateX(-45deg) rotateZ(-45deg);
  }
  
  .press .sheet:before {
    animation: print 0.5s ease-in-out infinite;
    background:
      linear-gradient(#0000 5.2em, currentColor 5.2em 5.3em, #0000 5.3em 5.5em)
        0.4em 0 / 3.2em 6em,
      linear-gradient(#0000 5.5em, currentColor 5.5em 5.7em, #0000 5.7em) 0.6em 0 /
        2.8em 6em,
      linear-gradient(
          90deg,
          #e3e4e8 0.4em,
          #0000 0.4em 1.9em,
          #e3e4e8 1.9em 2.1em,
          #0000 2.1em 3.6em,
          #e3e4e8 3.6em
        )
        0 0 / 4em 6em,
      repeating-linear-gradient(
          #e3e4e8 0 0.4em,
          #0000 0.4em 5em,
          #e3e4e8 5em 6em,
          #0000 6em
        )
        0 0 / 4em 6em,
      linear-gradient(#0000 3.4em, currentColor 3.4em) 100% 0 / 50% 6em,
      repeating-linear-gradient(currentColor 0 0.2em, #e3e4e8 0.2em 0.4em) 0 0 /
        4em 6em;
    background-repeat: repeat-y;
    color: #17181c;
    content: "";
    display: block;
    top: -6em;
    left: 0;
    width: 100%;
    height: calc(100% + 6em);
  }
  
  .press .sheet:nth-child(1):before,
  .press .sheet:nth-child(5):before {
    color: #c7cad1;
  }
  
  .press .sheet:nth-child(n + 7):nth-child(-n + 9) {
    height: 0.4em;
  }
  
  .press .sheet:nth-child(1) {
    height: 42em;
    transform: translate(-50%, -50%) rotateX(-45deg) rotateZ(-45deg)
      translate(-17.4em, 9.4em) rotateX(-90deg);
  }
  
  .press .sheet:nth-child(3) {
    transform: translate(-50%, -50%) rotateX(-45deg) rotateZ(-45deg)
      translate(-2.5em, -2.5em);
  }
  
  .press .sheet:nth-child(5) {
    transform: translate(-50%, -50%) rotateX(-45deg) rotateZ(-45deg)
      translate(-0.5em, -0.7em) rotateX(-75deg);
  }
  
  .press .sheet:nth-child(7) {
    transform: translate(-50%, -50%) rotateX(-45deg) rotateZ(-45deg)
      translate(1.7em, -1.85em) rotateX(-15deg);
  }
  
  .press .sheet:nth-child(7):before {
    background-position-y: 5.2em;
  }
  
  .press .sheet:nth-child(8) {
    transform: translate(-50%, -50%) rotateX(-45deg) rotateZ(-45deg)
      translate(1.7em, -1.5em) rotateX(15deg);
  }
  
  .press .sheet:nth-child(8):before {
    background-position-y: 4.8em;
  }
  
  .press .sheet:nth-child(9) {
    transform: translate(-50%, -50%) rotateX(-45deg) rotateZ(-45deg)
      translate(1.6em, -1.05em) rotateX(45deg);
  }
  
  .press .sheet:nth-child(9):before {
    background-position-y: 4.4em;
  }
  
  .press .sheet:nth-child(10):before,
  .press .sheet:nth-child(11):before {
    background-position-y: 4em;
  }
  
  .press .sheet:nth-child(10) {
    transform: translate(-50%, -50%) rotateX(-45deg) rotateZ(-45deg)
      translate(-0.5em, 1.95em) rotateX(75deg);
  }
  
  .press .sheet:nth-child(11) {
    height: 29em;
    transform: translate(-50%, -50%) rotateX(-45deg) rotateZ(-45deg)
      translate(-2.5em, 19.25em);
  }
  
  .press .roll {
    background-color: #2e3138;
    background-image: radial-gradient(
      1em 2em at 0.5em 50%,
      #17181c 49%,
      #17181c00 50%
    );
    border-radius: 0.5em 0.5em 0.5em 0.5em / 1em 1em 1em 1em;
    width: 8em;
    height: 2em;
  }
  
  .press .roll:nth-child(2) {
    transform: translate(-50%, -50%) rotateX(-45deg) rotateZ(-45deg)
      translate(-3em, -4.5em) skewX(-22.5deg);
  }
  
  .press .roll:nth-child(4) {
    transform: translate(-50%, -50%) rotateX(-45deg) rotateZ(-45deg)
      translate(-2em, -0.5em) skewX(-22.5deg);
  }
  
  .press .roll:nth-child(6) {
    transform: translate(-50%, -50%) rotateX(-45deg) rotateZ(-45deg)
      translate(1em, -1em) skewX(-22.5deg);
  }
  
  .press .roll:nth-child(12) {
    transform: translate(-50%, -50%) rotateX(-45deg) rotateZ(-45deg)
      translate(-2em, 4.45em) skewX(-22.5deg);
  }
  
  @keyframes print {
    from {
      transform: translateY(0);
    }
    to {
      transform: translateY(6em);
    }
  }
`;

function HowItWorks({ isDark }) {
  const scrollToSection = () => {
    const section = document.getElementById('write-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <HowItWorksWrapper>
      <FirstScreen>
        <GearboxWrapper>
          <div className="gearbox">
            <div className="overlay" />
            <div className="gear one">
              <div className="gear-inner">
                <div className="bar" />
                <div className="bar" />
                <div className="bar" />
              </div>
            </div>
            <div className="gear two">
              <div className="gear-inner">
                <div className="bar" />
                <div className="bar" />
                <div className="bar" />
              </div>
            </div>
            <div className="gear three">
              <div className="gear-inner">
                <div className="bar" />
                <div className="bar" />
                <div className="bar" />
              </div>
            </div>
            <div className="gear four large">
              <div className="gear-inner">
                <div className="bar" />
                <div className="bar" />
                <div className="bar" />
                <div className="bar" />
                <div className="bar" />
                <div className="bar" />
              </div>
            </div>
          </div>
        </GearboxWrapper>

        <Title>Как это работает</Title>
        <Subtitle>Пошаговое руководство</Subtitle>
        
        <Description>
          Immutable Ink позволяет навсегда сохранить ваши слова в блокчейне Ethereum.
          Каждое послание становится неизменяемой частью истории.
        </Description>

        <ScrollButton isDark={isDark} onClick={scrollToSection}>
          Листать дальше
          <ArrowIcon>↓</ArrowIcon>
        </ScrollButton>
      </FirstScreen>

      <SecondScreen id="write-section">
        <SectionTitle>Вы пишете текст</SectionTitle>
        
        <PatternWrapper>
          <div className="press">
            <div className="sheet" />
            <div className="roll" />
            <div className="sheet" />
            <div className="roll" />
            <div className="sheet" />
            <div className="roll" />
            <div className="sheet" />
            <div className="sheet" />
            <div className="sheet" />
            <div className="sheet" />
            <div className="sheet" />
            <div className="roll" />
          </div>
        </PatternWrapper>
      </SecondScreen>
    </HowItWorksWrapper>
  )
}

export default HowItWorks