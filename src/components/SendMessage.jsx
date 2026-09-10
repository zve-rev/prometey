import React, { useState } from 'react' // Импортирует React и хук useState для хранения состояния компонента.
import styled from 'styled-components' // Импортирует styled-components для создания стилизованных React-компонентов.
import { fonts } from '../theme' // Импортирует настройки шрифтов из файла темы.
import { uploadToIPFS } from '../services/ipfs' // Импортирует функцию загрузки в IPFS.

// ===== Основные стили =====

const SendContainer = styled.div`
  max-width: 600px; /* Ограничивает максимальную ширину карточки 600px. */
  width: 100%; /* Позволяет карточке занимать всю доступную ширину родителя. */
  padding: 1.25rem 2rem 2rem; /* Сверху 20px, по бокам 32px, снизу 32px. */
  background: linear-gradient(145deg, rgba(22, 29, 37, 0.95), rgba(14, 21, 27, 0.9)); /* Задаёт градиентный фон карточки. */
  border: 1px solid rgba(255, 255, 255, 0.08); /* Добавляет тонкую полупрозрачную границу. */
  border-radius: 18px; /* Скругляет углы карточки. */
  backdrop-filter: blur(20px); /* Размывает содержимое, находящееся позади карточки. */
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4); /* Добавляет внешнюю тень. */
  text-align: left; /* Выравнивает содержимое по левому краю по умолчанию. */
  position: relative; /* Создаёт контекст позиционирования для дочерних элементов. */
  overflow: hidden; /* Обрезает содержимое, выходящее за границы карточки. */
`;

const SendHeader = styled.div`
  margin-bottom: 1.15rem; /* Задаёт расстояние между заголовком и переключателем режима. */
  text-align: center; /* Центрирует заголовок и описание. */
`;

const SendTitle = styled.h2`
  font-size: 1.6rem; /* Задаёт размер шрифта заголовка. */
  font-weight: 700; /* Делает заголовок жирным. */
  margin: 0 0 0.75rem; /* Задаёт расстояние до описания. */
  color: #e9eef4; /* Задаёт цвет заголовка. */
`;

const SendDescription = styled.p`
  font-size: 0.95rem; /* Задаёт размер шрифта описания. */
  color: #8d9aa7; /* Задаёт приглушённый цвет описания. */
  line-height: 1.5; /* Задаёт межстрочный интервал. */
  margin: 0; /* Убирает стандартные margin браузера у paragraph. */
`;

const ModeSelector = styled.div`
  display: flex; /* Размещает кнопки выбора режима в одну строку. */
  gap: 0.45rem; /* Задаёт расстояние между кнопками. */
  margin-bottom: 1.25rem; /* Задаёт расстояние до textarea. */
  padding: 0.28rem; /* Создаёт внутренний отступ вокруг кнопок. */
  background: rgba(14, 21, 27, 0.5); /* Задаёт полупрозрачный фон переключателя. */
  border-radius: 11px; /* Скругляет углы переключателя. */
  border: 1px solid rgba(255, 255, 255, 0.06); /* Добавляет тонкую границу. */
  position: relative; /* Необходим для абсолютного позиционирования ActiveIndicator. */
`;

const ModeButton = styled.button`
  flex: 1; /* Каждая кнопка занимает одинаковую долю доступной ширины. */
  padding: 0.5rem 0.6rem; /* Задаёт вертикальные и горизонтальные внутренние отступы. */
  border: none; /* Убирает стандартную границу кнопки. */
  border-radius: 8px; /* Скругляет углы кнопки. */
  background-color: transparent; /* Делает фон кнопки прозрачным. */
  color: #e9eef4; /* Задаёт цвет текста кнопки. */
  cursor: pointer; /* Показывает указатель мыши при наведении. */
  font-size: 0.88rem; /* Задаёт размер текста. */
  font-weight: 400; /* Задаёт обычную толщину шрифта. */
  transition: none; /* Отключает анимацию самой кнопки. */
  position: relative; /* Создаёт контекст позиционирования для содержимого. */
  z-index: 1; /* Размещает кнопку выше ActiveIndicator. */
  white-space: nowrap; /* Запрещает перенос текста кнопки на новую строку. */
  display: inline-flex; /* Использует flex-layout для содержимого кнопки. */
  align-items: center; /* Выравнивает содержимое по вертикали. */
  justify-content: center; /* Центрирует содержимое по горизонтали. */
  gap: 0.3rem; /* Задаёт расстояние между текстом и иконкой. */

  img {
    width: 35px; /* Задаёт ширину логотипа MetaMask. */
    height: 35px; /* Задаёт высоту логотипа MetaMask. */
  }

  &:hover {
    color: #e9eef4; /* Сохраняет цвет текста при наведении. */
  }

  &.active {
    color: #e9eef4; /* Задаёт цвет текста активной кнопки. */
    font-weight: 400; /* Сохраняет обычную толщину шрифта активной кнопки. */
  }
`;

const ActiveIndicator = styled.div`
  position: absolute; /* Позволяет свободно позиционировать индикатор внутри ModeSelector. */
  top: 0.28rem; /* Задаёт верхний отступ индикатора. */
  bottom: 0.28rem; /* Задаёт нижний отступ индикатора. */
  left: 0.28rem; /* Задаёт начальную позицию индикатора слева. */
  width: calc(50% - 0.28rem); /* Задаёт ширину одной половины переключателя. */
  background-color: rgba(51, 144, 255, 0.15); /* Задаёт полупрозрачный синий фон активного состояния. */
  border-radius: 8px; /* Скругляет углы индикатора. */
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1); /* Плавно перемещает индикатор между режимами. */
  z-index: 0; /* Размещает индикатор под кнопками. */
  pointer-events: none; /* Не позволяет индикатору перехватывать события мыши. */

  &.right {
    transform: translateX(100%); /* Перемещает индикатор на вторую половину переключателя. */
  }
`;

const TextAreaWrapper = styled.div`
  position: relative; /* Создаёт контекст позиционирования для счётчика символов. */
  margin-bottom: 1rem; /* Задаёт расстояние между textarea и кнопкой отправки. */
`;

const TextArea = styled.textarea`
  width: 100%; /* Растягивает textarea на всю ширину родителя. */
  min-height: 200px; /* Задаёт минимальную высоту поля. */
  padding: 1.1rem; /* Задаёт внутренний отступ текста. */
  background: rgba(14, 21, 27, 0.7); /* Задаёт тёмный полупрозрачный фон. */
  border: 1px solid rgba(255, 255, 255, 0.1); /* Добавляет границу textarea. */
  border-radius: 11px; /* Скругляет углы textarea. */
  color: #e9eef4; /* Задаёт цвет вводимого текста. */
  font-family: ${fonts.sans}; /* Использует основной sans-serif шрифт проекта. */
  font-size: 0.95rem; /* Задаёт размер текста. */
  line-height: 1.55; /* Задаёт межстрочный интервал. */
  resize: none; /* Запрещает пользователю изменять размер textarea. */
  outline: none; /* Убирает стандартный outline браузера. */
  transition:
    border-color 0.2s ease, /* Анимирует изменение цвета границы. */
    box-shadow 0.2s ease; /* Анимирует появление подсветки при фокусе. */
  display: block; /* Убирает нежелательное поведение inline-элемента. */
  box-sizing: border-box; /* Включает padding и border в вычисляемую ширину 100%. */

  &::placeholder {
    color: rgba(141, 154, 167, 0.5); /* Задаёт приглушённый цвет placeholder. */
  }

  &:focus {
    border-color: #3390ff; /* Подсвечивает границу синим при фокусе. */
    box-shadow: 0 0 0 3px rgba(51, 144, 255, 0.1); /* Добавляет внешнюю подсветку при фокусе. */
  }
`;

const CharCounter = styled.div`
  position: absolute; /* Позволяет расположить счётчик поверх textarea. */
  bottom: 0.7rem; /* Размещает счётчик ближе к нижнему краю textarea. */
  right: 1rem; /* Размещает счётчик справа. */
  font-size: 0.78rem; /* Задаёт небольшой размер текста счётчика. */
  color: ${props => props.isNearLimit ? '#e74c3c' : '#8d9aa7'}; /* Красит счётчик красным при приближении к лимиту. */
  transition: color 0.2s ease; /* Плавно меняет цвет счётчика. */
`;

const ButtonContainer = styled.div`
  display: flex; /* Использует flex-layout для кнопки. */
  justify-content: center; /* Центрирует кнопку по горизонтали. */
  margin-top: 1.25rem; /* Задаёт расстояние между textarea и кнопкой. */
  min-height: 42px; /* Резервирует минимальную высоту под кнопку. */
  align-items: center; /* Центрирует кнопку по вертикали. */
`;

// ===== Общие стили для обеих кнопок =====

const BaseButton = styled.button`
  display: inline-flex; /* Использует flex-layout для содержимого кнопки. */
  align-items: center; /* Центрирует содержимое по вертикали. */
  gap: 0.5rem; /* Задаёт расстояние между иконкой и текстом. */
  border: none; /* Убирает стандартную границу кнопки. */
  border-radius: 9px; /* Скругляет углы кнопки. */
  color: #ffffff; /* Задаёт белый цвет текста. */
  font-family: ${fonts.sans}; /* Использует основной шрифт проекта. */
  font-size: 0.85rem; /* Задаёт размер текста кнопки. */
  font-weight: 400; /* Задаёт обычную толщину текста. */
  padding: 0.75rem 1.4rem; /* Задаёт внутренние отступы кнопки. */
  cursor: pointer; /* Показывает указатель мыши. */
  transition: background-color 0.15s ease; /* Плавно изменяет цвет фона при наведении. */
  text-decoration: none; /* Убирает возможное подчёркивание текста. */
  height: 42px; /* Задаёт фиксированную высоту кнопки. */
  white-space: nowrap; /* Запрещает перенос текста. */
  min-width: 150px; /* Задаёт минимальную ширину кнопки. */
  justify-content: center; /* Центрирует содержимое кнопки. */
  box-sizing: border-box; /* Включает padding и border в расчёт размеров. */

  &:disabled {
    cursor: not-allowed; /* Показывает, что кнопка недоступна. */
  }
`;

const SendButton = styled(BaseButton)`
  background-color: #3390ff; /* Задаёт синий фон обычной кнопки отправки. */

  svg {
    width: 15px; /* Задаёт ширину иконки отправки. */
    height: 15px; /* Задаёт высоту иконки отправки. */
  }

  &:hover {
    background-color: #2a82ea; /* Затемняет кнопку при наведении. */
  }

  &:disabled {
    background-color: rgba(51, 144, 255, 0.4); /* Делает кнопку полупрозрачной в disabled-состоянии. */

    &:hover {
      background-color: rgba(51, 144, 255, 0.4); /* Запрещает изменение цвета disabled-кнопки при наведении. */
    }
  }
`;

const MetaMaskButton = styled(BaseButton)`
  background-color: #c46514; /* Приглушённый оранжевый для активной кнопки MetaMask. */

  img {
    width: 17px; /* Задаёт ширину иконки MetaMask. */
    height: 17px; /* Задаёт высоту иконки MetaMask. */
  }

  &:hover {
    background-color: #b35a12; /* Темнее при наведении. */
  }

  &:disabled {
    background-color: rgba(196, 101, 20, 0.25); /* Делает кнопку полупрозрачной в disabled-состоянии. */

    &:hover {
      background-color: rgba(196, 101, 20, 0.25); /* Не изменяет цвет disabled-кнопки при наведении. */
    }
  }
`;

const InfoBanner = styled.div`
  margin-top: 1.25rem; /* Задаёт расстояние между кнопкой и информационным блоком. */
  padding: 0.9rem; /* Задаёт внутренний отступ информационного блока. */
  background: rgba(51, 144, 255, 0.05); /* Задаёт очень слабый синий фон. */
  border: 1px solid rgba(51, 144, 255, 0.15); /* Добавляет синюю полупрозрачную границу. */
  border-radius: 11px; /* Скругляет углы информационного блока. */
  display: flex; /* Размещает иконку и текст в flex-контейнере. */
  align-items: flex-start; /* Выравнивает элементы по верхнему краю. */
  gap: 0.7rem; /* Задаёт расстояние между иконкой и текстом. */
  font-size: 0.85rem; /* Задаёт размер текста. */
  color: #8d9aa7; /* Задаёт цвет текста. */
  line-height: 1.45; /* Задаёт межстрочный интервал. */
  transition:
    background-color 0.3s ease, /* Анимирует изменение фона. */
    border-color 0.3s ease; /* Анимирует изменение цвета границы. */
  min-height: 55px; /* Гарантирует минимальную высоту информационного блока. */
  box-sizing: border-box; /* Включает padding и border в расчёт размеров. */

  svg {
    flex-shrink: 0; /* Запрещает иконке уменьшаться при нехватке места. */
    margin-top: 2px; /* Немного опускает иконку относительно текста. */
    color: #3390ff; /* Задаёт синий цвет иконки. */
    width: 15px; /* Задаёт ширину иконки. */
    height: 15px; /* Задаёт высоту иконки. */
  }
`;

// ===== Стили для блока результата =====

const ResultBox = styled.div`
  margin-top: 1rem; /* Задаёт расстояние от информационного блока. */
  padding: 0.9rem; /* Задаёт внутренний отступ. */
  background: rgba(76, 212, 113, 0.08); /* Задаёт слабый зелёный фон. */
  border: 1px solid rgba(76, 212, 113, 0.25); /* Добавляет зелёную границу. */
  border-radius: 11px; /* Скругляет углы. */
  font-size: 0.85rem; /* Задаёт размер текста. */
  color: #e9eef4; /* Задаёт цвет текста. */
  animation: fadeIn 0.3s ease; /* Плавно появляется. */

  @keyframes fadeIn {
    from {
      opacity: 0;
      transform: translateY(-5px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

const ResultTitle = styled.div`
  font-weight: 600; /* Делает заголовок блока жирным. */
  margin-bottom: 0.6rem; /* Задаёт расстояние до строк с данными. */
  color: #4cd471; /* Задаёт зелёный цвет заголовка. */
  display: flex; /* Размещает иконку и текст в одну строку. */
  align-items: center; /* Центрирует элементы по вертикали. */
  gap: 0.4rem; /* Задаёт расстояние между иконкой и текстом. */
`;

const ResultRow = styled.div`
  display: flex; /* Размещает метку и значение в одну строку. */
  align-items: flex-start; /* Выравнивает элементы по верхнему краю. */
  gap: 0.5rem; /* Задаёт расстояние между меткой и значением. */
  margin-bottom: 0.4rem; /* Задаёт расстояние между строками. */
  font-size: 0.8rem; /* Задаёт размер текста строки. */

  span:first-child {
    color: #8d9aa7; /* Задаёт приглушённый цвет метки. */
    min-width: 55px; /* Резервирует минимальную ширину для метки. */
    flex-shrink: 0; /* Запрещает метке сжиматься. */
  }

  code {
    background: rgba(0, 0, 0, 0.3); /* Задаёт тёмный фон для кода. */
    padding: 0.15rem 0.4rem; /* Задаёт внутренний отступ коду. */
    border-radius: 4px; /* Скругляет углы кода. */
    font-size: 0.75rem; /* Задаёт размер шрифта кода. */
    word-break: break-all; /* Разрешает перенос длинных CID. */
    color: #e9eef4; /* Задаёт цвет текста кода. */
    font-family: ${fonts.mono}; /* Использует моноширинный шрифт. */
  }

  a {
    color: #3390ff; /* Задаёт синий цвет ссылки. */
    text-decoration: none; /* Убирает подчёркивание. */
    transition: color 0.15s ease; /* Плавно меняет цвет. */

    &:hover {
      color: #5ca8ff; /* Осветляет ссылку при наведении. */
      text-decoration: underline; /* Добавляет подчёркивание при наведении. */
    }
  }
`;

// ===== Иконки =====

function SendHorizontalIcon() {
  return (
    <svg
      viewBox="0 0 24 24" // Определяет систему координат SVG.
      fill="none" // Убирает заливку SVG.
      stroke="currentColor" // Использует текущий цвет текста элемента.
      strokeWidth="2" // Задаёт толщину линии SVG.
      strokeLinecap="round" // Скругляет концы линий.
      strokeLinejoin="round" // Скругляет соединения линий.
    >
      <path d="M3.714 3.048a.498.498 0 0 0-.683.627l2.843 7.627a2 2 0 0 1 0 1.396l-2.842 7.627a.498.498 0 0 0 .682.627l18-8.5a.5.5 0 0 0 0-.904z" /> {/* Рисует основную форму иконки отправки. */}
      <path d="M6 12h16" /> {/* Рисует горизонтальную линию внутри иконки. */}
    </svg>
  )
}

function InfoIcon() {
  return (
    <svg
      width="15" // Задаёт ширину SVG.
      height="15" // Задаёт высоту SVG.
      viewBox="0 0 24 24" // Определяет систему координат SVG.
      fill="none" // Убирает заливку SVG.
      stroke="currentColor" // Использует текущий цвет элемента.
      strokeWidth="2" // Задаёт толщину линий.
      strokeLinecap="round" // Скругляет концы линий.
      strokeLinejoin="round" // Скругляет соединения линий.
    >
      <circle cx="12" cy="12" r="10" /> {/* Рисует внешний круг иконки информации. */}
      <line x1="12" y1="16" x2="12" y2="12" /> {/* Рисует вертикальную линию буквы i. */}
      <line x1="12" y1="8" x2="12.01" y2="8" /> {/* Рисует точку буквы i. */}
    </svg>
  )
}

function CheckIcon() {
  return (
    <svg
      width="16" // Задаёт ширину SVG.
      height="16" // Задаёт высоту SVG.
      viewBox="0 0 24 24" // Определяет систему координат SVG.
      fill="none" // Убирает заливку SVG.
      stroke="currentColor" // Использует текущий цвет элемента.
      strokeWidth="2.5" // Задаёт толщину линий.
      strokeLinecap="round" // Скругляет концы линий.
      strokeLinejoin="round" // Скругляет соединения линий.
    >
      <polyline points="20 6 9 17 4 12" /> {/* Рисует галочку. */}
    </svg>
  )
}

// ===== Компонент =====

function SendMessage() {
  const [message, setMessage] = useState('') // Хранит текущее содержимое textarea.
  const [isSubmitting, setIsSubmitting] = useState(false) // Хранит состояние процесса отправки.
  const [saveMode, setSaveMode] = useState('guest') // Хранит выбранный режим сохранения: guest или web3.
  const [result, setResult] = useState(null) // Хранит результат успешной отправки.

  const MAX_LENGTH = 1000 // Задаёт максимальное количество символов сообщения.

  const handleSubmit = async (e) => {
    e.preventDefault() // Отменяет стандартную отправку HTML-формы.
    if (!message.trim()) return // Прекращает выполнение, если сообщение состоит только из пробелов.

    setIsSubmitting(true) // Переводит компонент в состояние отправки.
    setResult(null) // Сбрасывает предыдущий результат.

    try {
      if (saveMode === 'guest') {
        // Анонимный режим — загружаем текст в IPFS.
        const { cid, size } = await uploadToIPFS(message)

        console.log('Успешно загружено в IPFS:', { cid, size })

        setResult({
          cid,
          size,
          mode: 'guest'
        })

        setMessage('') // Очищает textarea после успешной отправки.
      } else {
        // Web3 режим — заглушка до реализации интеграции с MetaMask.
        await new Promise(resolve => setTimeout(resolve, 1000))
        alert('Здесь будет интеграция с MetaMask')
      }
    } catch (error) {
      console.error('Ошибка отправки:', error)
      alert('Ошибка при отправке: ' + error.message)
    } finally {
      setIsSubmitting(false) // Возвращает компонент в обычное состояние.
    }
  }

  return (
    <SendContainer>
      <SendHeader>
        <SendTitle>Оставить послание</SendTitle> {/* Отображает основной заголовок компонента. */}

        <SendDescription>
          Ваше сообщение будет навсегда сохранено в децентрализованной сети IPFS
        </SendDescription> {/* Отображает описание назначения компонента. */}
      </SendHeader>

      <ModeSelector>
        <ActiveIndicator className={saveMode === 'web3' ? 'right' : ''} /> {/* Показывает визуальный индикатор текущего режима. */}

        <ModeButton
          type="button" // Явно запрещает этой кнопке отправлять форму.
          className={saveMode === 'guest' ? 'active' : ''} // Добавляет active-класс при выборе guest-режима.
          onClick={() => setSaveMode('guest')} // Переключает компонент в анонимный режим.
        >
          Продолжить анонимно
        </ModeButton>

        <ModeButton
          type="button" // Явно запрещает этой кнопке отправлять форму.
          className={saveMode === 'web3' ? 'active' : ''} // Добавляет active-класс при выборе Web3-режима.
          onClick={() => setSaveMode('web3')} // Переключает компонент в Web3-режим.
        >
          Продолжить с
          <img src="/MetaMask-logo-white.svg" alt="MetaMask" /> {/* Показывает логотип MetaMask. */}
        </ModeButton>
      </ModeSelector>

      <form onSubmit={handleSubmit}>
        <TextAreaWrapper>
          <TextArea
            value={message} // Передаёт текущее состояние message в textarea.
            onChange={(e) => setMessage(e.target.value)} // Обновляет message при каждом изменении текста.
            placeholder={
              saveMode === 'web3'
                ? 'Введите сообщение для сохранения через MetaMask...'
                : 'Введите ваше послание...'
            } // Меняет placeholder в зависимости от выбранного режима.
            maxLength={MAX_LENGTH} // Ограничивает ввод количеством символов MAX_LENGTH.
            autoFocus // Автоматически устанавливает фокус на textarea после появления компонента.
          />

          <CharCounter isNearLimit={message.length > MAX_LENGTH * 0.9}>
            {message.length} / {MAX_LENGTH}
          </CharCounter> {/* Показывает текущее количество введённых символов. */}
        </TextAreaWrapper>

        <ButtonContainer>
          {saveMode === 'web3' ? (
            <MetaMaskButton
              type="submit" // Делает кнопку отправляющей HTML-форму.
              disabled={!message.trim() || isSubmitting} // Блокирует кнопку при пустом сообщении или во время отправки.
            >
              <img src="/MetaMask-icon-fox.svg" alt="MetaMask" /> {/* Показывает иконку MetaMask. */}

              {isSubmitting ? 'Отправка...' : 'Отправить'} {/* Меняет текст кнопки во время отправки. */}
            </MetaMaskButton>
          ) : (
            <SendButton
              type="submit" // Делает кнопку отправляющей HTML-форму.
              disabled={!message.trim() || isSubmitting} // Блокирует кнопку при пустом сообщении или во время отправки.
            >
              <SendHorizontalIcon /> {/* Показывает иконку отправки. */}

              {isSubmitting ? 'Отправка...' : 'Отправить'} {/* Меняет текст кнопки во время отправки. */}
            </SendButton>
          )}
        </ButtonContainer>
      </form>

      {result && (
        <ResultBox>
          <ResultTitle>
            <CheckIcon />
            Сообщение сохранено в IPFS
          </ResultTitle>

          <ResultRow>
            <span>CID:</span>
            <code>{result.cid}</code>
          </ResultRow>

          <ResultRow>
            <span>Размер:</span>
            <span>{result.size} байт</span>
          </ResultRow>

          <ResultRow>
            <span>Ссылка:</span>
            <a
              href={`http://127.0.0.1:8080/ipfs/${result.cid}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Открыть локально
            </a>
          </ResultRow>
        </ResultBox>
      )}

      <InfoBanner>
        <InfoIcon /> {/* Показывает информационную иконку. */}

        <span>
          {saveMode === 'web3'
            ? 'После подписания кошельком MetaMask сообщение будет загружено в сеть IPFS, а его идентификатор (CID) записан в блокчейн Ethereum Sepolia и передан Вам.'
            : 'Сообщение будет загружено в сеть IPFS, а его идентификатор (CID) записан в блокчейн Ethereum Sepolia и передан Вам.'}
        </span> {/* Показывает информацию в зависимости от выбранного режима. */}
      </InfoBanner>
    </SendContainer>
  )
}

export default SendMessage