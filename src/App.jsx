import styled, { createGlobalStyle } from 'styled-components'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import { palette, fonts } from './theme'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext'
import { translations } from './i18n/translations'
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
    background-color: #000;
    overflow-x: hidden;
  }

  a {
    font-family: inherit;
  }

  button, input {
    font-family: inherit;
  }

  ::selection {
    background-color: rgba(147, 197, 253, 0.35);
    color: #ffffff;
  }

  ::-moz-selection {
    background-color: rgba(147, 197, 253, 0.35);
    color: #ffffff;
  }

  ::-webkit-scrollbar {
    width: 10px;
  }

  ::-webkit-scrollbar-track {
    background: #000;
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
  background-color: #000;
  color: #e9eef4;
  display: flex;
  flex-direction: column;
`;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  padding: 0.4rem 0;
  background-color: rgba(0, 0, 0, 0.78);
  border-bottom: 1px solid hsla(0, 0%, 100%, 0.06);
  backdrop-filter: blur(10px);
`;

const HeaderInner = styled.div`
  position: relative;
  width: 100%;
  max-width: 700px;
  height: 48px;
  margin: 0 auto;
  padding: 0 1.5rem;
`;

const LogoLink = styled(Link)`
  position: absolute;
  left: -170px;
  top: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: inherit;
  flex-shrink: 0;

  &:hover {
    text-decoration: none;
  }
`;

const LogoMark = styled.img`
  width: 40px;
  height: 40px;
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

/* Правая группа: переключатель языка + иконки GitHub и X. */
const NavIcons = styled.div`
  position: absolute;
  right: 1.5rem;
  top: 50%;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  gap: 1.25rem;
`;

/* Пилюля переключения языка. Фиксированная ширина и flex-центрирование —
   текст стоит ровно по центру, независимо от длины (RU/EN). */
const LangButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 24px;
  background: transparent;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 6px;
  color: #8d9aa7;
  font-family: ${fonts.sans};
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  cursor: pointer;
  transition: color 0.15s ease, border-color 0.15s ease, background-color 0.15s ease;

  &:hover {
    color: #e9eef4;
    border-color: rgba(255, 255, 255, 0.25);
    background-color: rgba(255, 255, 255, 0.04);
  }

  &:focus-visible {
    outline: 2px solid #3390ff;
    outline-offset: 3px;
  }
`;

const IconLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  color: #8d9aa7;
  transition: color 0.15s ease;
  text-decoration: none;
  flex-shrink: 0;

  svg {
    display: block;
    shape-rendering: geometricPrecision;
    fill: currentColor;
  }

  &:hover {
    color: #e9eef4;
    text-decoration: none;
  }

  &:focus-visible {
    outline: 2px solid #3390ff;
    outline-offset: 3px;
    border-radius: 4px;
  }
`;

const MainContent = styled.main`
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: ${props => props.$top ? 'flex-start' : 'center'};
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

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

// ===== Компонент =====

function AppContent() {
  const { lang, toggleLang } = useLanguage()
  const t = translations[lang]

  return (
    <>
      <GlobalStyle />

      <BrowserRouter>
        <AppWrapper>
          <Header>
            <HeaderInner>
              <LogoLink to="/">
                <LogoMark src="/spartan_helmet_logo.svg" alt="Prometey" />
              </LogoLink>

              <NavIcons>
                <LangButton
                  type="button"
                  onClick={toggleLang}
                  aria-label={t.nav.langSwitchTitle}
                  title={t.nav.langSwitchTitle}
                >
                  {t.nav.langSwitchLabel}
                </LangButton>

                <IconLink
                  href="https://github.com/your-username/immutable-ink"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.nav.githubLabel}
                >
                  <GitHubIcon />
                </IconLink>

                <IconLink
                  href="https://x.com/your-handle"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.nav.xLabel}
                >
                  <XIcon />
                </IconLink>
              </NavIcons>
            </HeaderInner>
          </Header>

          <Routes>
            <Route
              path="/"
              element={
                <MainContent>
                  <Title>{t.home.title}</Title>
                  <Subtitle>{t.home.subtitle}</Subtitle>
                  <ButtonRow>
                    <CTAButton to="/send">{t.home.send}</CTAButton>
                    <SecondaryButton to="/decrypt">{t.home.decrypt}</SecondaryButton>
                  </ButtonRow>
                </MainContent>
              }
            />

            <Route
              path="/send"
              element={
                <MainContent $top>
                  <SendMessage />
                </MainContent>
              }
            />

            <Route
              path="/decrypt"
              element={
                <MainContent $top>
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

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  )
}

export default App