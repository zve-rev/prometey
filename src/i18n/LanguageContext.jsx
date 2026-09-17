// Контекст языка приложения. Хранит текущий язык, даёт функцию
// переключения и сохраняет выбор в localStorage между сессиями.
// При первом заходе определяет язык по navigator.languages,
// с откатом на DEFAULT_LANG ('ru').

import { createContext, useContext, useState, useEffect } from 'react'

const LanguageContext = createContext(null)

const STORAGE_KEY = 'prometey-lang'
const DEFAULT_LANG = 'ru'
const SUPPORTED = ['ru', 'en']

// Определяем язык браузера. Если среди navigator.languages есть
// поддерживаемый — берём первый совпавший. Иначе — DEFAULT_LANG.
function detectBrowserLang() {
  if (typeof navigator === 'undefined') return DEFAULT_LANG
  const langs = navigator.languages ?? [navigator.language ?? '']
  for (const l of langs) {
    const short = l.toLowerCase().slice(0, 2)
    if (SUPPORTED.includes(short)) return short
  }
  return DEFAULT_LANG
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window === 'undefined') return DEFAULT_LANG
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (SUPPORTED.includes(stored)) return stored
    return detectBrowserLang()
  })

  // Синхронизируем <html lang="..."> — полезно для SEO и доступности.
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang
    }
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, lang)
    }
  }, [lang])

  const setLang = (next) => {
    if (SUPPORTED.includes(next)) setLangState(next)
  }

  const toggleLang = () => {
    setLangState(prev => (prev === 'ru' ? 'en' : 'ru'))
  }

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error('useLanguage должен вызываться внутри LanguageProvider')
  }
  return ctx
}