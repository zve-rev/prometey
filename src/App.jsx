import { useState } from 'react'
import styled, { createGlobalStyle } from 'styled-components'
import { HashRouter, Routes, Route, Link } from 'react-router-dom'
import HowItWorks from './components/HowItWorks'
import ThanksTo from './components/ThanksTo'
import FAQ from './components/FAQ'
import SendMessage from './components/SendMessage'
import { palette, fonts, fontImport } from './theme'

const GlobalStyle = createGlobalStyle`
  ${fontImport}

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    font-size: 16px;
  }

  body {
    font-family: ${fonts.sans};
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    font-feature-settings: "tnum" 1;
  }

  a {
    font-family: inherit;
  }

  button, input {
    font-family: inherit;
  }
`;

const AppWrapper = styled.div`
  min-height: 100vh;
  position: relative;
  background-color: ${p => (p.isDark ? palette.dark.bg : palette.light.bg)};
  color: ${p => (p.isDark ? palette.dark.text : palette.light.text)};
  transition: background-color 0.3s ease, color 0.3s ease;
`;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 0.85rem 2rem;
  background-color: ${p => (p.isDark ? palette.dark.headerBg : palette.light.headerBg)};
  border-bottom: 1px solid ${p => (p.isDark ? palette.dark.headerBorder : palette.light.headerBorder)};
  backdrop-filter: blur(10px);
  transition: background-color 0.3s ease, border-color 0.3s ease;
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

const NavLinks = styled.nav`
  display: flex;
  align-items: center;
  gap: 1.75rem;
  flex: 1;
  justify-content: center;

  @media (max-width: 860px) {
    display: none;
  }
`;

const StyledLink = styled(Link)`
  font-size: 0.9rem;
  font-weight: 500;
  text-decoration: none;
  color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
  transition: color 0.15s ease;

  &:hover {
    color: ${p => (p.isDark ? palette.dark.accent : palette.light.accent)};
    text-decoration: none;
  }
`;

const ToggleTrack = styled.button`
  position: relative;
  flex-shrink: 0;
  width: 44px;
  height: 25px;
  padding: 0;
  border-radius: 999px;
  border: 1px solid ${p => (p.isDark ? palette.dark.cardBorder : palette.light.cardBorder)};
  background-color: ${p => (p.isDark ? palette.dark.sliderTrack : palette.light.sliderTrack)};
  cursor: pointer;
  transition: background-color 0.25s ease, border-color 0.25s ease;
  margin-left: auto;

  &:focus-visible {
    outline: 2px solid ${p => (p.isDark ? palette.dark.accent : palette.light.accent)};
    outline-offset: 2px;
  }
`;

const ToggleKnob = styled.span`
  position: absolute;
  top: 2px;
  left: ${p => (p.isDark ? '21px' : '2px')};
  width: 19px;
  height: 19px;
  border-radius: 50%;
  background-color: ${p => (p.isDark ? palette.dark.sliderThumb : '#ffffff')};
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: left 0.25s cubic-bezier(0.4, 0, 0.2, 1), background-color 0.25s ease;

  svg {
    width: 11px;
    height: 11px;
    color: ${p => (p.isDark ? '#ffffff' : '#8a8f97')};
  }
`;

const MainContent = styled.main`
  max-width: 700px;
  margin: 0 auto;
  padding: 6rem 1.5rem 4.5rem;
  text-align: center;
  position: relative;
  z-index: 10;
`;

const Title = styled.h1`
  font-size: clamp(2.2rem, 5vw, 3.1rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.15;
  margin-bottom: 1rem;
`;

const Subtitle = styled.p`
  font-size: 1.05rem;
  line-height: 1.5;
  color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
  margin-bottom: 2.5rem;
`;

const ButtonContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: 3.5rem;
`;

const CTAButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  border: none;
  border-radius: 10px;
  background-color: ${palette.dark.button};
  color: #ffffff;
  font-family: ${fonts.sans};
  font-size: 0.9rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  padding: 0.95rem 1.8rem;
  cursor: pointer;
  transition: background-color 0.15s ease;

  svg {
    width: 16px;
    height: 16px;
  }

  &:hover {
    background-color: ${palette.dark.buttonHover};
    text-decoration: none;
  }
`;

const Card = styled.div`
  display: flex;
  flex-direction: column;
  text-align: left;
  background-color: ${p => (p.isDark ? palette.dark.card : palette.light.card)};
  border: 1px solid ${p => (p.isDark ? palette.dark.cardBorder : palette.light.cardBorder)};
  border-radius: 16px;
  box-shadow: 0 1px 2px ${p => (p.isDark ? palette.dark.cardShadow : palette.light.cardShadow)};
  transition: background-color 0.3s ease, border-color 0.3s ease;
`;

const CardTitle = styled.div`
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
  padding: 15px 16px 14px;
  border-bottom: 1px solid ${p => (p.isDark ? palette.dark.cardRowSeparator : palette.light.cardRowSeparator)};
`;

const CardRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin: 0 16px;
  padding: 13px 0;

  & + & {
    border-top: 1px solid ${p => (p.isDark ? palette.dark.cardRowSeparator : palette.light.cardRowSeparator)};
  }
`;

const RowName = styled.span`
  color: ${p => (p.isDark ? palette.dark.textMuted : palette.light.textMuted)};
  font-weight: 500;
  font-size: 0.9rem;
`;

const RowValue = styled.span`
  font-family: ${fonts.mono};
  font-size: 0.9rem;
  font-weight: 500;
`;

function SunIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2.5V5M12 19V21.5M4.2 4.2L6 6M18 18L19.8 19.8M2.5 12H5M19 12H21.5M4.2 19.8L6 18M18 6L19.8 4.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M20 13.5A8.5 8.5 0 1 1 10.5 4a6.7 6.7 0 0 0 9.5 9.5Z" fill="currentColor" />
    </svg>
  )
}

function InkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path
        d="M12 2.5C12 2.5 6.5 9.2 6.5 13.6a5.5 5.5 0 0 0 11 0C17.5 9.2 12 2.5 12 2.5Z"
        fill="currentColor"
      />
    </svg>
  )
}

function App() {
  const [isDark, setIsDark] = useState(false)

  return (
    <>
      <GlobalStyle />
      <HashRouter>
        <AppWrapper isDark={isDark}>
          <Header isDark={isDark}>
            <LogoLink to="/">
              <LogoMark viewBox="0 0 24 24" fill="none">
                <path d="M12 2L21 8.5L12 22L3 8.5L12 2Z" fill={isDark ? palette.dark.accent : palette.light.accent} />
              </LogoMark>
              <LogoText>Immutable Ink</LogoText>
            </LogoLink>

            <NavLinks>
              <StyledLink to="/send" isDark={isDark}>Отправить послание</StyledLink>
              <StyledLink to="/how-it-works" isDark={isDark}>Как это работает</StyledLink>
              <StyledLink to="/faq" isDark={isDark}>FAQ</StyledLink>
              <StyledLink to="/thanks-to" isDark={isDark}>Благодарности</StyledLink>
            </NavLinks>

            <ToggleTrack isDark={isDark} onClick={() => setIsDark(!isDark)} aria-label="Переключить тему">
              <ToggleKnob isDark={isDark}>
                {isDark ? <MoonIcon /> : <SunIcon />}
              </ToggleKnob>
            </ToggleTrack>
          </Header>

          <Routes>
            <Route
              path="/"
              element={
                <MainContent>
                  <Title>Immutable Ink</Title>
                  <Subtitle isDark={isDark}>Вечные слова, неизгладимые мысли</Subtitle>

                  <ButtonContainer>
                    <Link to="/send" style={{ textDecoration: 'none' }}>
                      <CTAButton>
                        <InkIcon />
                        Оставить послание в блокчейне
                      </CTAButton>
                    </Link>
                  </ButtonContainer>

                  <Card isDark={isDark}>
                    <CardTitle isDark={isDark}>Параметры сети</CardTitle>
                    <CardRow isDark={isDark}>
                      <RowName isDark={isDark}>Хранилище</RowName>
                      <RowValue>IPFS</RowValue>
                    </CardRow>
                    <CardRow isDark={isDark}>
                      <RowName isDark={isDark}>Изменения</RowName>
                      <RowValue>Никогда</RowValue>
                    </CardRow>
                    <CardRow isDark={isDark}>
                      <RowName isDark={isDark}>Доступ</RowName>
                      <RowValue>Публичный</RowValue>
                    </CardRow>
                  </Card>
                </MainContent>
              }
            />

            <Route path="/send" element={<SendMessage isDark={isDark} />} />
            <Route path="/how-it-works" element={<HowItWorks isDark={isDark} />} />
            <Route path="/faq" element={<FAQ isDark={isDark} />} />
            <Route path="/thanks-to" element={<ThanksTo isDark={isDark} />} />
          </Routes>
        </AppWrapper>
      </HashRouter>
    </>
  )
}

export default App
