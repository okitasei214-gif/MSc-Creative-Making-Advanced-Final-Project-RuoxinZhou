import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"
import { getApiKey, setApiKey } from "../utils/gemini"

// API key page
function ApiKey() {
  const navigate = useNavigate()
  const { language } = useLanguage()
  const t = messages[language]
  const [value, setValue] = useState(getApiKey())

  const handleSave = () => {
    setApiKey(value)
    navigate("/settings")
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center gap-4 border-b border-pink-100 bg-white/80 px-4 py-3 backdrop-blur-lg">
        <button
          type="button"
          onClick={() => navigate("/settings")}
          className="text-sm text-gray-600"
        >
          {t.common.back}
        </button>
        <h1 className="text-base font-semibold text-gray-900">{t.settings.apiKey.title}</h1>
      </header>

      <div className="flex flex-col gap-3 p-4">
        <p className="text-xs leading-relaxed text-gray-500">{t.settings.apiKey.hint}</p>
        <input
          type="password"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder={t.settings.apiKey.placeholder}
          className="liquid-input px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-pink-200"
        />
        <div
          className={`text-[11px] ${
            value.trim().length >= 35 ? "text-green-600" : "text-amber-600"
          }`}
        >
          {value.trim().length} characters
        </div>
        <button
          type="button"
          onClick={handleSave}
          className="liquid-button-primary w-full py-3 text-sm text-white"
        >
          {t.settings.apiKey.save}
        </button>
      </div>
    </div>
  )
}

export default ApiKey
