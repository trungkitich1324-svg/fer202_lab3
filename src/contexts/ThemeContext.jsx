import { createContext, useContext, useEffect, useState } from 'react'
import { useLocalStorageSync } from '../hooks/useLocalStorage'

const ThemeContext = createContext(null)
const THEME_KEY = 'lab3-theme'

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    const storedTheme = localStorage.getItem(THEME_KEY)
    if (storedTheme === 'dark' || storedTheme === 'light') {
      setTheme(storedTheme)
    }
  }, [])

  useLocalStorageSync(theme, THEME_KEY)

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    document.body.classList.toggle('dark', theme === 'dark')
  }, [theme])

  const toggleTheme = () => {
    setTheme((current) => (current === 'dark' ? 'light' : 'dark'))
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const context = useContext(ThemeContext)
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider')
  }
  return context
}
