import { useEffect } from 'react'

export function useStudentStorage(value, key) {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch (error) {
      console.warn('Unable to save student data to localStorage:', error)
    }
  }, [key, value])
}
