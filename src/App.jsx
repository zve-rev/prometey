import styled, { createGlobalStyle } from 'styled-components'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { palette, fonts, fontImport } from './theme'
import SendMessage from './components/SendMessage'
import ReadMessage from './components/ReadMessage'  // ← новый импорт

const GlobalStyle = createGlobalStyle`
  ${fontImport}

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
    background-color: #0e151b;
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
    background: #0e151b;
  }

  ::-webkit-scrollbar-thumb {
    background: #2a343d;
    border-radius: 5px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #3a454f;
  }
`;

const AppWrapper = styled.div`
  min-height: 100vh;
  position: relative;
  background-color: #0e151b;
  color: #e9eef4;
  background-image: 
    linear-gradient(rgba(14, 21, 27, 0.7), rgba(14, 21, 27, 0.8)),
    url('/hero.webp');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: space-between;  /* ← чтобы логотип слева, ссылки справа */
  gap: 1.5rem;
  padding: 0.85rem 2rem;
  background-color: rgba(14, 21, 27, 0.78);
  border-bottom: 1px solid hsla(0, 0%, 100%, 0.06);
  backdrop-filter: blur(10px);
`;

const LogoLink = styled(Link)`
  display: flex;
  align-items: center;
  gap: 0.55rem;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;

  &:hover {
    text-decoration: none;
  }
`;

const LogoMark = styled.svg`
  width: 22px;
  height: 22px;
  flex-shrink: 0;
`;

const LogoText = styled.span`
  font-size: 1rem;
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

function PenLineIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  )
}

function KeyIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="7.5" cy="15.5" r="5.5" />
      <path d="m21 2-9.6 9.6" />
      <path d="m15.5 7.5 3 3L22 7l-3-3" />
    </svg>
  )
}

function App() {
  return (
    <>
      <GlobalStyle />
      <BrowserRouter>
        <AppWrapper>
          <Header>
            <LogoLink to="/">
              <LogoMark viewBox="0 0 24 24" fill="none">
                <path d="M12 2L21 8.5L12 22L3 8.5L12 2Z" fill="#4aa3ff" />
              </LogoMark>
              <LogoText>Prometey</LogoText>
            </LogoLink>

            <Nav>
              <NavLink to="/send">Отправить</NavLink>
              <NavLink to="/read">Восстановить</NavLink>
            </Nav>
          </Header>

          <Routes>
            <Route
              path="/"
              element={
                <MainContent>
                  <Title>Prometey</Title>
                  <Subtitle>Дорога к децентрализованному интернету</Subtitle>

                  <ButtonRow>
                    <CTAButton to="/send">
                      <PenLineIcon />
                      Отправить послание
                    </CTAButton>

                    <SecondaryButton to="/read">
                      <KeyIcon />
                      Восстановить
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
              path="/read"
              element={
                <MainContent>
                  <ReadMessage />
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