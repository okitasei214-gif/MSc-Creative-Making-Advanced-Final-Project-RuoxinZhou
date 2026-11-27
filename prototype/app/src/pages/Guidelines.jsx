import { useLocation, useNavigate } from "react-router-dom"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"

// Conversation guidelines page
function Guidelines() {
  const navigate = useNavigate()
  const location = useLocation()
  const { language } = useLanguage()
  const t = messages[language]

  // Back to the active date
  const handleBack = () => {
    if (location.state?.scene) {
      const params = new URLSearchParams({ scene: location.state.scene })
      if (location.state.record) params.set("record", location.state.record)
      navigate(`/date?${params.toString()}`, { replace: true })
    } else {
      navigate(-1)
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center gap-4 border-b border-pink-100 bg-white/80 px-4 py-3 backdrop-blur-lg">
        <button type="button" onClick={handleBack} className="text-sm text-gray-600">
          {t.common.back}
        </button>
        <h1 className="text-base font-semibold text-gray-900">{t.guidelines.title}</h1>
      </header>
      <div className="flex-1 p-5">
        <div className="liquid-card p-4">
          <ul className="flex flex-col gap-3">
            {t.guidelines.points.map((point) => (
              <li key={point} className="flex gap-2 text-xs leading-relaxed text-gray-700">
                <span className="text-pink-400">·</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default Guidelines
