import { useState } from 'react'
import styled, { createGlobalStyle } from 'styled-components'

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Georgia', 'Times New Roman', serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }
`;

const AppWrapper = styled.div`
  min-height: 100vh;
  transition: background-color 0.5s cubic-bezier(0.4, 0, 0.2, 1), 
              color 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  background-color: ${props => props.isDark ? '#0a0a0a' : '#faf8f5'};
  color: ${props => props.isDark ? '#e0e0e0' : '#2c2c2c'};
  position: relative;
  overflow: hidden;
`;

const Header = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 2rem 3rem;
  border-bottom: 1px solid;
  border-bottom-color: ${props => props.isDark ? '#333' : '#e0dcd5'};
  transition: border-bottom-color 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  z-index: 100;
  backdrop-filter: blur(5px);
`;

const LogoText = styled.span`
  font-size: 1.2rem;
  font-weight: normal;
  letter-spacing: 0.05em;
`;

const MainContent = styled.main`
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

// Компонент Pattern (ночное небо) - теперь ярче и заметнее
const PatternWrapper = styled.div`
  position: fixed;
  inset: 0;
  z-index: 0;
  opacity: ${props => props.isDark ? 1 : 0};
  transition: opacity 1.5s ease-in-out;
  pointer-events: none;

  .uiverse-midnight-sky {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    width: 100%;
    height: 100%;
    min-height: 100vh;
    overflow: hidden;
    background-color: #050505;
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .uiverse-midnight-sky .sky-canvas {
    width: 100%;
    height: 100%;
    position: absolute;
    inset: 0;
    background: #050505;
  }

  .uiverse-midnight-sky .stars {
    position: absolute;
    inset: 0;
    background-repeat: repeat;
    pointer-events: none;
  }

  .uiverse-midnight-sky .stars-1 {
    background-image: 
      radial-gradient(2px 2px at 10% 10%, #fff, transparent),
      radial-gradient(2px 2px at 20% 15%, #fff, transparent),
      radial-gradient(1px 1px at 30% 20%, #fff, transparent),
      radial-gradient(2px 2px at 40% 25%, #fff, transparent),
      radial-gradient(1px 1px at 50% 50%, #fff, transparent),
      radial-gradient(2px 2px at 60% 30%, #fff, transparent),
      radial-gradient(1px 1px at 70% 40%, #fff, transparent),
      radial-gradient(2px 2px at 80% 35%, #fff, transparent),
      radial-gradient(1px 1px at 90% 10%, #fff, transparent),
      radial-gradient(2px 2px at 15% 70%, #fff, transparent),
      radial-gradient(1px 1px at 25% 80%, #fff, transparent),
      radial-gradient(2px 2px at 35% 65%, #fff, transparent),
      radial-gradient(1px 1px at 45% 75%, #fff, transparent),
      radial-gradient(2px 2px at 55% 85%, #fff, transparent),
      radial-gradient(1px 1px at 65% 90%, #fff, transparent),
      radial-gradient(2px 2px at 75% 70%, #fff, transparent),
      radial-gradient(1px 1px at 85% 55%, #fff, transparent),
      radial-gradient(2px 2px at 95% 45%, #fff, transparent);
    background-size: 150px 150px;
    animation: twinkle 3s ease-in-out infinite;
    opacity: 0.9;
  }

  .uiverse-midnight-sky .stars-2 {
    background-image: 
      radial-gradient(3px 3px at 20% 40%, #fff, transparent),
      radial-gradient(2px 2px at 40% 60%, #fff, transparent),
      radial-gradient(3px 3px at 60% 85%, #fff, transparent),
      radial-gradient(2px 2px at 85% 65%, #fff, transparent),
      radial-gradient(3px 3px at 10% 90%, #fff, transparent),
      radial-gradient(2px 2px at 70% 15%, #fff, transparent),
      radial-gradient(3px 3px at 90% 40%, #fff, transparent);
    background-size: 250px 250px;
    animation: twinkle 5s ease-in-out infinite 1s;
    opacity: 0.8;
  }

  .uiverse-midnight-sky .stars-3 {
    background-image: 
      radial-gradient(4px 4px at 40% 70%, #fff, transparent),
      radial-gradient(3px 3px at 10% 80%, #fff, transparent),
      radial-gradient(4px 4px at 80% 40%, #fff, transparent),
      radial-gradient(3px 3px at 50% 20%, #fff, transparent),
      radial-gradient(4px 4px at 30% 50%, #fff, transparent);
    background-size: 350px 350px;
    animation: twinkle 7s ease-in-out infinite 2s;
    opacity: 0.7;
  }

  .uiverse-midnight-sky .meteor {
    position: absolute;
    width: 3px;
    height: 3px;
    background: #fff;
    border-radius: 50%;
    box-shadow: 0 0 15px 3px rgba(255, 255, 255, 0.7);
    opacity: 0;
    pointer-events: none;
  }

  .uiverse-midnight-sky .meteor::after {
    content: "";
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 100px;
    height: 2px;
    background: linear-gradient(90deg, #fff, rgba(255, 255, 255, 0.5), transparent);
  }

  .uiverse-midnight-sky .m1 {
    top: 10%;
    left: 110%;
    animation: shoot 8s linear infinite;
  }
  .uiverse-midnight-sky .m2 {
    top: 30%;
    left: 110%;
    animation: shoot 12s linear infinite 4s;
  }
  .uiverse-midnight-sky .m3 {
    top: 50%;
    left: 110%;
    animation: shoot 10s linear infinite 2s;
  }

  .uiverse-midnight-sky .moon {
    position: absolute;
    top: 15%;
    right: 15%;
    width: 100px;
    height: 100px;
    border-radius: 50%;
    background: transparent;
    box-shadow: 20px 20px 0 0 #fdfbd3;
    filter: drop-shadow(0 0 25px rgba(253, 251, 211, 0.8));
    z-index: 10;
  }

  @keyframes twinkle {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.3;
    }
  }

  @keyframes shoot {
    0% {
      transform: translateX(0) translateY(0) rotate(-35deg);
      opacity: 0;
    }
    5% {
      opacity: 1;
    }
    15% {
      transform: translateX(-1500px) translateY(1000px) rotate(-35deg);
      opacity: 0;
    }
    100% {
      transform: translateX(-1500px) translateY(1000px) rotate(-35deg);
      opacity: 0;
    }
  }
`;

const StyledWrapper = styled.div`
  .switch {
    position: relative;
    display: inline-block;
    width: 60px;
    height: 34px;
  }

  .switch #input {
    opacity: 0;
    width: 0;
    height: 0;
  }

  .slider {
    position: absolute;
    cursor: pointer;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-color: #2196f3;
    -webkit-transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    z-index: 0;
    overflow: hidden;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  }

  .sun-moon {
    position: absolute;
    content: "";
    height: 26px;
    width: 26px;
    left: 4px;
    bottom: 4px;
    background-color: yellow;
    -webkit-transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    box-shadow: 0 0 10px rgba(255, 255, 0, 0.5);
  }

  #input:checked + .slider {
    background-color: #1a1a1a;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
  }

  #input:focus + .slider {
    box-shadow: 0 0 0 3px rgba(33, 150, 243, 0.3);
  }

  #input:checked + .slider .sun-moon {
    -webkit-transform: translateX(26px) rotate(360deg);
    -ms-transform: translateX(26px) rotate(360deg);
    transform: translateX(26px) rotate(360deg);
    background-color: #f0f0f0;
    -webkit-transition: all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    transition: all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.3);
  }

  .moon-dot {
    opacity: 0;
    transition: opacity 0.5s ease 0.2s;
    fill: #888;
  }

  #input:checked + .slider .sun-moon .moon-dot {
    opacity: 1;
  }

  .slider.round {
    border-radius: 34px;
  }

  .slider.round .sun-moon {
    border-radius: 50%;
  }

  #moon-dot-1 {
    left: 10px;
    top: 3px;
    position: absolute;
    width: 6px;
    height: 6px;
    z-index: 4;
  }

  #moon-dot-2 {
    left: 2px;
    top: 10px;
    position: absolute;
    width: 10px;
    height: 10px;
    z-index: 4;
  }

  #moon-dot-3 {
    left: 16px;
    top: 18px;
    position: absolute;
    width: 3px;
    height: 3px;
    z-index: 4;
  }

  #light-ray-1 {
    left: -8px;
    top: -8px;
    position: absolute;
    width: 43px;
    height: 43px;
    z-index: -1;
    fill: white;
    opacity: 10%;
    transition: all 0.5s ease;
  }

  #light-ray-2 {
    left: -50%;
    top: -50%;
    position: absolute;
    width: 55px;
    height: 55px;
    z-index: -1;
    fill: white;
    opacity: 10%;
    transition: all 0.5s ease;
  }

  #light-ray-3 {
    left: -18px;
    top: -18px;
    position: absolute;
    width: 60px;
    height: 60px;
    z-index: -1;
    fill: white;
    opacity: 10%;
    transition: all 0.5s ease;
  }

  .cloud-light {
    position: absolute;
    fill: #eee;
    animation-name: cloud-move;
    animation-duration: 8s;
    animation-iteration-count: infinite;
    animation-timing-function: ease-in-out;
    transition: opacity 0.5s ease;
  }

  .cloud-dark {
    position: absolute;
    fill: #ccc;
    animation-name: cloud-move;
    animation-duration: 8s;
    animation-iteration-count: infinite;
    animation-delay: 1s;
    animation-timing-function: ease-in-out;
    transition: opacity 0.5s ease;
  }

  #cloud-1 {
    left: 30px;
    top: 15px;
    width: 40px;
  }

  #cloud-2 {
    left: 44px;
    top: 10px;
    width: 20px;
  }

  #cloud-3 {
    left: 18px;
    top: 24px;
    width: 30px;
  }

  #cloud-4 {
    left: 36px;
    top: 18px;
    width: 40px;
  }

  #cloud-5 {
    left: 48px;
    top: 14px;
    width: 20px;
  }

  #cloud-6 {
    left: 22px;
    top: 26px;
    width: 30px;
  }

  @keyframes cloud-move {
    0% {
      transform: translateX(0px);
    }

    25% {
      transform: translateX(3px);
    }

    75% {
      transform: translateX(-3px);
    }

    100% {
      transform: translateX(0px);
    }
  }

  .stars {
    transform: translateY(-32px);
    opacity: 0;
    transition: all 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55);
  }

  .star {
    fill: white;
    position: absolute;
    -webkit-transition: all 0.6s ease;
    transition: all 0.6s ease;
    animation-name: star-twinkle;
    animation-duration: 2s;
    animation-iteration-count: infinite;
    animation-timing-function: ease-in-out;
  }

  #input:checked + .slider .stars {
    -webkit-transform: translateY(0);
    -ms-transform: translateY(0);
    transform: translateY(0);
    opacity: 1;
    transition: all 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) 0.1s;
  }

  #star-1 {
    width: 20px;
    top: 2px;
    left: 3px;
    animation-delay: 0.3s;
  }

  #star-2 {
    width: 6px;
    top: 16px;
    left: 3px;
  }

  #star-3 {
    width: 12px;
    top: 20px;
    left: 10px;
    animation-delay: 0.6s;
  }

  #star-4 {
    width: 18px;
    top: 0px;
    left: 18px;
    animation-delay: 1.3s;
  }

  @keyframes star-twinkle {
    0% {
      transform: scale(1);
      opacity: 0.8;
    }

    25% {
      transform: scale(1.3);
      opacity: 1;
    }

    50% {
      transform: scale(1);
      opacity: 0.8;
    }

    75% {
      transform: scale(0.9);
      opacity: 0.6;
    }

    100% {
      transform: scale(1);
      opacity: 0.8;
    }
  }

  @keyframes rotate-center {
    0% {
      -webkit-transform: translateX(0) rotate(0deg);
      transform: translateX(0) rotate(0deg);
    }
    100% {
      -webkit-transform: translateX(26px) rotate(360deg);
      transform: translateX(26px) rotate(360deg);
    }
  }
`;

function App() {
  const [isDark, setIsDark] = useState(false)

  return (
    <>
      <GlobalStyle />
      <AppWrapper isDark={isDark}>
        {/* Ночное небо - теперь яркое и заметное */}
        <PatternWrapper isDark={isDark}>
          <div className="uiverse-midnight-sky">
            <div className="sky-canvas">
              <div className="stars stars-1" />
              <div className="stars stars-2" />
              <div className="stars stars-3" />
              <div className="meteor m1" />
              <div className="meteor m2" />
              <div className="meteor m3" />
              <div className="moon" />
            </div>
          </div>
        </PatternWrapper>

        <Header isDark={isDark}>
          <LogoText>Immutable Ink</LogoText>
          
          <StyledWrapper>
            <label className="switch">
              <input 
                id="input" 
                type="checkbox" 
                checked={isDark}
                onChange={() => setIsDark(!isDark)}
              />
              <div className="slider round">
                <div className="sun-moon">
                  <svg id="moon-dot-1" className="moon-dot" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="50" />
                  </svg>
                  <svg id="moon-dot-2" className="moon-dot" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="50" />
                  </svg>
                  <svg id="moon-dot-3" className="moon-dot" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="50" />
                  </svg>
                  <svg id="light-ray-1" className="light-ray" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="50" />
                  </svg>
                  <svg id="light-ray-2" className="light-ray" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="50" />
                  </svg>
                  <svg id="light-ray-3" className="light-ray" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="50" />
                  </svg>
                  <svg id="cloud-1" className="cloud-dark" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="50" />
                  </svg>
                  <svg id="cloud-2" className="cloud-dark" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="50" />
                  </svg>
                  <svg id="cloud-3" className="cloud-dark" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="50" />
                  </svg>
                  <svg id="cloud-4" className="cloud-light" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="50" />
                  </svg>
                  <svg id="cloud-5" className="cloud-light" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="50" />
                  </svg>
                  <svg id="cloud-6" className="cloud-light" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="50" />
                  </svg>
                </div>
                <div className="stars">
                  <svg id="star-1" className="star" viewBox="0 0 20 20">
                    <path d="M 0 10 C 10 10,10 10 ,0 10 C 10 10 , 10 10 , 10 20 C 10 10 , 10 10 , 20 10 C 10 10 , 10 10 , 10 0 C 10 10,10 10 ,0 10 Z" />
                  </svg>
                  <svg id="star-2" className="star" viewBox="0 0 20 20">
                    <path d="M 0 10 C 10 10,10 10 ,0 10 C 10 10 , 10 10 , 10 20 C 10 10 , 10 10 , 20 10 C 10 10 , 10 10 , 10 0 C 10 10,10 10 ,0 10 Z" />
                  </svg>
                  <svg id="star-3" className="star" viewBox="0 0 20 20">
                    <path d="M 0 10 C 10 10,10 10 ,0 10 C 10 10 , 10 10 , 10 20 C 10 10 , 10 10 , 20 10 C 10 10 , 10 10 , 10 0 C 10 10,10 10 ,0 10 Z" />
                  </svg>
                  <svg id="star-4" className="star" viewBox="0 0 20 20">
                    <path d="M 0 10 C 10 10,10 10 ,0 10 C 10 10 , 10 10 , 10 20 C 10 10 , 10 10 , 20 10 C 10 10 , 10 10 , 10 0 C 10 10,10 10 ,0 10 Z" />
                  </svg>
                </div>
              </div>
            </label>
          </StyledWrapper>
        </Header>

        <MainContent>
          <Title>Immutable Ink</Title>
          <Subtitle>Вечные слова, неизгладимые мысли</Subtitle>
          <PlaceholderBlock>
            <Line isDark={isDark} />
            <Line isDark={isDark} />
            <Line isDark={isDark} />
          </PlaceholderBlock>
        </MainContent>
      </AppWrapper>
    </>
  )
}

export default App