import styled, { createGlobalStyle } from 'styled-components' // Импортируем styled-components для создания styled-компонентов и глобальных стилей.
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom' // Импортируем компоненты React Router для маршрутизации.
import { palette, fonts } from './theme' // Импортируем цветовую палитру и шрифты из theme.
import SendMessage from './components/SendMessage' // Импортируем компонент отправки сообщения.
import DecryptMessage from './components/DecryptMessage' // Импортируем компонент расшифровки сообщения.
import AuroraBackground from './components/AuroraBackground'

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
  min-height: 100vh; /* Минимальная высота приложения равна высоте viewport. */
  position: relative; /* Создаём систему позиционирования для дочерних элементов. */
  background-color: #000; /* Устанавливаем чёрный фон приложения. */
  color: #e9eef4; /* Устанавливаем основной цвет текста. */
  display: flex; /* Используем flex-контейнер. */
  flex-direction: column; /* Располагаем элементы приложения вертикально. */
`;

const Header = styled.header`
  position: sticky; /* Header остаётся закреплённым при прокрутке. */
  top: 0; /* Закрепляем Header у верхней границы viewport. */
  z-index: 100; /* Header располагается поверх основного контента. */
  display: flex; /* Используем flex-контейнер. */
  align-items: center; /* Выравниваем содержимое Header по вертикали. */
  padding: 0.4rem 0; /* Добавляем вертикальные отступы. */
  background-color: rgba(0, 0, 0, 0.78); /* Задаём полупрозрачный чёрный фон. */
  border-bottom: 1px solid hsla(0, 0%, 100%, 0.06); /* Добавляем нижнюю границу. */
  backdrop-filter: blur(10px); /* Размываем фон позади Header. */
`;

const HeaderInner = styled.div`
  position: relative; /* Создаём систему координат для абсолютного позиционирования логотипа. */
  width: 100%; /* Контейнер занимает всю доступную ширину. */
  max-width: 700px; /* Ширина совпадает с MainContent. */
  height: 48px; /* Фиксируем высоту внутренней области Header. */
  margin: 0 auto; /* Центрируем контейнер относительно viewport. */
  padding: 0 1.5rem; /* Используем те же горизонтальные отступы, что и MainContent. */
`;

const LogoLink = styled(Link)`
  position: absolute; /* Позволяем точно задать положение логотипа. */
  left: -170px; /* Устанавливаем центр логотипа в нужную точку между левым краем и кнопкой. */
  top: 50%; /* Размещаем логотип по вертикальному центру HeaderInner. */
  transform: translate(-50%, -50%); /* Центрируем логотип относительно заданной координаты. */
  display: flex; /* Используем flex для содержимого логотипа. */
  align-items: center; /* Выравниваем содержимое логотипа по вертикали. */
  gap: 0.75rem; /* Задаём расстояние между элементами логотипа. */
  text-decoration: none; /* Убираем подчёркивание ссылки. */
  color: inherit; /* Наследуем цвет от родительского элемента. */
  flex-shrink: 0; /* Запрещаем сжатие логотипа. */

  &:hover {
    text-decoration: none; /* Не добавляем подчёркивание при наведении. */
  }
`;

const LogoMark = styled.img`
  width: 40px; /* Задаём ширину изображения логотипа. */
  height: 40px; /* Задаём высоту изображения логотипа. */
  flex-shrink: 0; /* Запрещаем сжатие изображения. */
  object-fit: contain; /* Сохраняем пропорции SVG. */
`;

const LogoText = styled.span`
  font-size: 1.25rem; /* Задаём размер текста логотипа. */
  font-weight: 600; /* Задаём насыщенность шрифта. */
  letter-spacing: -0.01em; /* Немного уменьшаем межбуквенное расстояние. */
  white-space: nowrap; /* Запрещаем перенос текста. */
`;

const Nav = styled.nav`
  display: flex; /* Используем flex для элементов навигации. */
  gap: 1.25rem; /* Задаём расстояние между ссылками. */
  align-items: center; /* Выравниваем ссылки по вертикали. */
`;

const NavLink = styled(Link)`
  color: #8d9aa7; /* Устанавливаем цвет ссылки. */
  text-decoration: none; /* Убираем подчёркивание. */
  font-size: 0.85rem; /* Задаём размер текста. */
  transition: color 0.15s ease; /* Добавляем плавное изменение цвета. */

  &:hover {
    color: #e9eef4; /* Делаем ссылку светлее при наведении. */
    text-decoration: none; /* Не добавляем подчёркивание. */
  }
`;

const MainContent = styled.main`
  flex: 1; /* Main занимает всё оставшееся вертикальное пространство. */
  display: flex; /* Используем flex-контейнер. */
  flex-direction: column; /* Располагаем элементы вертикально. */
  /* На главной странице контент центрируем по вертикали (justify-content: center).
     На страницах с динамически меняющейся высотой (отправка/расшифровка)
     передаём проп $top — тогда контент прижимается к верху, и рост высоты
     карточки (например, при переключении шифрования) идёт только вниз,
     без "скачка" верхних элементов при перецентровке. */
  justify-content: ${props => props.$top ? 'flex-start' : 'center'};
  align-items: center; /* Центрируем содержимое по горизонтали. */
  text-align: center; /* Центрируем текст. */
  max-width: 700px; /* Ограничиваем максимальную ширину контента. */
  width: 100%; /* Занимаем всю доступную ширину. */
  margin: 0 auto; /* Центрируем MainContent. */
  padding: 2rem 1.5rem; /* Задаём внутренние отступы. */
  position: relative; /* Создаём систему координат для дочерних элементов. */
  z-index: 10; /* Размещаем контент выше фоновых элементов. */
`;

const Title = styled.h1`
  font-size: clamp(2.2rem, 5vw, 3.1rem); /* Задаём адаптивный размер заголовка. */
  font-weight: 700; /* Используем жирное начертание. */
  letter-spacing: -0.02em; /* Немного уменьшаем межбуквенное расстояние. */
  line-height: 1.15; /* Задаём высоту строки. */
  margin-bottom: 1rem; /* Добавляем отступ после заголовка. */
  text-shadow: 0 2px 15px rgba(0, 0, 0, 0.4); /* Добавляем тень. */
`;

const Subtitle = styled.p`
  font-size: 1.05rem; /* Задаём размер подзаголовка. */
  line-height: 1.5; /* Задаём высоту строки. */
  color: #8d9aa7; /* Устанавливаем приглушённый цвет текста. */
  margin-bottom: 2.5rem; /* Добавляем отступ до кнопок. */
  text-shadow: 0 1px 10px rgba(0, 0, 0, 0.3); /* Добавляем тень. */
`;

const ButtonRow = styled.div`
  display: flex; /* Используем flex-контейнер для кнопок. */
  justify-content: center; /* Центрируем кнопки по горизонтали. */
  gap: 0.75rem; /* Задаём расстояние между кнопками. */
  flex-wrap: wrap; /* Разрешаем перенос кнопок. */
`;

const CTAButton = styled(Link)`
  display: inline-flex; /* Используем inline-flex для кнопки. */
  align-items: center; /* Центрируем содержимое по вертикали. */
  gap: 0.5rem; /* Задаём расстояние между иконкой и текстом. */
  border: none; /* Убираем границу. */
  border-radius: 10px; /* Скругляем углы. */
  background-color: #3390ff; /* Задаём синий фон. */
  color: #ffffff; /* Устанавливаем белый цвет текста. */
  font-family: ${fonts.sans}; /* Используем основной шрифт. */
  font-size: 0.85rem; /* Задаём размер текста. */
  font-weight: 400; /* Используем обычное начертание. */
  padding: 0.85rem 1.5rem; /* Задаём внутренние отступы. */
  cursor: pointer; /* Показываем указатель мыши. */
  transition: background-color 0.15s ease; /* Плавно изменяем фон. */
  text-decoration: none; /* Убираем подчёркивание. */

  svg {
    width: 15px; /* Задаём ширину иконки. */
    height: 15px; /* Задаём высоту иконки. */
  }

  &:hover {
    background-color: #2a82ea; /* Затемняем кнопку при наведении. */
    text-decoration: none; /* Не добавляем подчёркивание. */
  }
`;

const SecondaryButton = styled(Link)`
  display: inline-flex; /* Используем inline-flex для кнопки. */
  align-items: center; /* Центрируем содержимое по вертикали. */
  gap: 0.5rem; /* Задаём расстояние между иконкой и текстом. */
  border: 1px solid rgba(255, 255, 255, 0.15); /* Добавляем границу. */
  border-radius: 10px; /* Скругляем углы. */
  background-color: transparent; /* Оставляем фон прозрачным. */
  color: #e9eef4; /* Устанавливаем светлый цвет текста. */
  font-family: ${fonts.sans}; /* Используем основной шрифт. */
  font-size: 0.85rem; /* Задаём размер текста. */
  font-weight: 400; /* Используем обычное начертание. */
  padding: 0.85rem 1.5rem; /* Задаём внутренние отступы. */
  cursor: pointer; /* Показываем указатель мыши. */
  transition: background-color 0.15s ease, border-color 0.15s ease; /* Плавно изменяем фон и границу. */
  text-decoration: none; /* Убираем подчёркивание. */

  svg {
    width: 15px; /* Задаём ширину иконки. */
    height: 15px; /* Задаём высоту иконки. */
  }

  &:hover {
    background-color: rgba(255, 255, 255, 0.05); /* Добавляем фон при наведении. */
    border-color: rgba(255, 255, 255, 0.25); /* Делаем границу ярче. */
    text-decoration: none; /* Не добавляем подчёркивание. */
  }
`;

function PenLineIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  )
}

function KeyRoundIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a2 2 0 0 1 2-2h1a1 1 0 0 0 1-1v-1a2 2 0 0 1 2-2h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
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
          <AuroraBackground />
          <Header>
            <HeaderInner>
              <LogoLink to="/">
                <LogoMark
                  src="/spartan_helmet_logo.svg"
                  alt="Prometey"
                />
              </LogoLink>
            </HeaderInner>
          </Header>

          <Routes>
            <Route
              path="/"
              element={
                <MainContent>
                  <Title>
                    Prometey
                  </Title>

                  <Subtitle>
                    На страже вашей безопасности.
                  </Subtitle>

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

export default App