import { createContext, useContext, useState } from "react"

// Interface language state
const LanguageContext = createContext()

export function LanguageProvider({ children }) {
  // Persisted language, defaults to English
  const [language, setLanguage] = useState(
    () => localStorage.getItem("setting_interfaceLanguage") || "en"
  )

  // Update and persist the language
  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage)
    localStorage.setItem("setting_interfaceLanguage", newLanguage)
  }

  return (
    <LanguageContext.Provider value={{ language, changeLanguage }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  return useContext(LanguageContext)
}
