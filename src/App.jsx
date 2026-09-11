import styled, { createGlobalStyle } from 'styled-components'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { palette, fonts } from './theme'
import SendMessage from './components/SendMessage'
import DecryptMessage from './components/DecryptMessage'

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
    overflow-y: scroll;
    scrollbar-gutter: stable;
  }

  body {
    font-family: ${fonts.sans};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-feature-settings: "tnum" 1;
    background-color: #09090b;
    overflow-x: hidden;
  }

  a {
    font-family: inherit;
  }

  button, input {
    font-family: inherit;
  }

  ::-webkit-scrollbar {
    width: 10px;
  }

  ::-webkit-scrollbar-track {
    background: #09090b;
  }

  ::-webkit-scrollbar-thumb {
    background: #2a343d;
    border-radius: 5px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #3a454f;
  }
`;

// ===== Паттерн radar на фоне =====

const PatternLayer = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
  overflow: hidden;
  pointer-events: none;

  .radar-pattern {
    position: relative;
    width: 100%;
    height: 100%;
    background-color: #09090b;

    background-image: linear-gradient(
        rgba(139, 92, 246, 0.1) 0.1em,
        transparent 0.1em
      ),
      linear-gradient(90deg, rgba(139, 92, 246, 0.1) 0.1em, transparent 0.1em);
    background-size: 3em 3em;
    overflow: hidden;
  }

  .radar-pattern::before {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: 150vw;
    height: 150vh;
    transform: translate(-50%, -50%);
    background: repeating-radial-gradient(
      circle,
      transparent 0,
      transparent 2.9em,
      rgba(139, 92, 246, 0.2) 3em
    );
    z-index: 1;
  }

  .radar-pattern::after {
    content: "";
    position: absolute;
    top: 50%;
    left: 50%;
    width: 40em;
    height: 40em;
    margin-top: -20em;
    margin-left: -20em;
    border-radius: 50%;
    background: conic-gradient(
      from 0deg,
      transparent 75%,
      rgba(139, 92, 246, 0.5) 100%
    );
    animation: radar-spin 4s linear infinite;
    z-index: 2;
  }

  .radar-center {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 1em;
    height: 1em;
    transform: translate(-50%, -50%);
    background-color: #a78bfa;
    border-radius: 50%;
    z-index: 3;
    animation: pulse-dot 2s ease-in-out infinite;
  }

  @keyframes radar-spin {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes pulse-dot {
    0%,
    100% {
      box-shadow: 0 0 0.8em 0.2em rgba(139, 92, 246, 0.6);
    }
    50% {
      box-shadow: 0 0 2em 0.5em rgba(139, 92, 246, 1);
    }
  }
`;

// ===== Обёртка приложения =====

const AppWrapper = styled.div`
  min-height: 100vh;
  position: relative;
  background-color: #09090b;
  color: #e9eef4;
  display: flex;
  flex-direction: column;
  overflow: hidden;
`;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 0.4rem 2rem;
  background-color: rgba(9, 9, 11, 0.78);
  border-bottom: 1px solid hsla(0, 0%, 100%, 0.06);
  backdrop-filter: blur(10px);
`;

const LogoLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;
  margin-left: 0.5rem;

  &:hover {
    text-decoration: none;
  }
`;

const LogoMark = styled.img`
  width: 56px;
  height: 56px;
  flex-shrink: 0;
  object-fit: contain;
`;

const LogoText = styled.span`
  font-size: 1.25rem;
  font-weight: 600;
  letter-spacing: -0.01em;
  white-space: nowrap;
`;

const Nav = styled.nav`
  display: flex;
  gap: 1.25rem;
  align-items: center;
`;

const NavLink = styled(Link)`
  color: #8d9aa7;
  text-decoration: none;
  font-size: 0.85rem;
  transition: color 0.15s ease;

  &:hover {
    color: #e9eef4;
    text-decoration: none;
  }
`;

const MainContent = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  max-width: 700px;
  width: 100%;
  margin: 0 auto;
  padding: 2rem 1.5rem;
  position: relative;
  z-index: 10;
`;

const Title = styled.h1`
  font-size: clamp(2.2rem, 5vw, 3.1rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin-bottom: 1rem;
  text-shadow: 0 2px 15px rgba(0, 0, 0, 0.4);
`;

const Subtitle = styled.p`
  font-size: 1.05rem;
  line-height: 1.5;
  color: #8d9aa7;
  margin-bottom: 2.5rem;
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.3);
`;

const ButtonRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 0.75rem;
  flex-wrap: wrap;
`;

const CTAButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border: none;
  border-radius: 10px;
  background-color: #3390ff;
  color: #ffffff;
  font-family: ${fonts.sans};
  font-size: 0.85rem;
  font-weight: 400;
  padding: 0.85rem 1.5rem;
  cursor: pointer;
  transition: background-color 0.15s ease;
  text-decoration: none;

  svg {
    width: 15px;
    height: 15px;
  }

  &:hover {
    background-color: #2a82ea;
    text-decoration: none;
  }
`;

const SecondaryButton = styled(Link)`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 10px;
  background-color: transparent;
  color: #e9eef4;
  font-family: ${fonts.sans};
  font-size: 0.85rem;
  font-weight: 400;
  padding: 0.85rem 1.5rem;
  cursor: pointer;
  transition: background-color 0.15s ease, border-color 0.15s ease;
  text-decoration: none;

  svg {
    width: 15px;
    height: 15px;
  }

  &:hover {
    background-color: rgba(255, 255, 255, 0.05);
    border-color: rgba(255, 255, 255, 0.25);
    text-decoration: none;
  }
`;

// ===== Иконки =====

function PenLineIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  )
}

function KeyRoundIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
      <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
    </svg>
  )
}

function App() {
  return (
    <>
      <GlobalStyle />
      <BrowserRouter>
        <AppWrapper>
          <PatternLayer aria-hidden="true">
            <div className="radar-pattern">
              <div className="radar-center" />
            </div>
          </PatternLayer>

          <Header>
            <LogoLink to="/">
              <LogoMark src="/spartan_helmet_logo.svg" alt="Prometey" />
            </LogoLink>
          </Header>

          <Routes>
            <Route
              path="/"
              element={
                <MainContent>
                  <Title>Prometey</Title>
                  <Subtitle>На страже вашей безопасности.</Subtitle>

                  <ButtonRow>
                    <CTAButton to="/send">
                      <PenLineIcon />
                      Отправить сообщение
                    </CTAButton>

                    <SecondaryButton to="/decrypt">
                      <KeyRoundIcon />
                      Расшифровать
                    </SecondaryButton>
                  </ButtonRow>
                </MainContent>
              }
            />

            <Route
              path="/send"
              element={
                <MainContent>
                  <SendMessage />
                </MainContent>
              }
            />

            <Route
              path="/decrypt"
              element={
                <MainContent>
                  <DecryptMessage />
                </MainContent>
              }
            />
          </Routes>
        </AppWrapper>
      </BrowserRouter>
    </>
  )
}

export default App