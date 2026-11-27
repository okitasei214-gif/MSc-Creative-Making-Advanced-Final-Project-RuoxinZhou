import { useNavigate, useParams } from "react-router-dom"
import { settingGroups } from "../data/settings"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"

// Option selection page
function OptionSelect() {
  const navigate = useNavigate()
  const { settingId } = useParams()
  const { language, changeLanguage } = useLanguage()
  const t = messages[language]
  const currentGroup = settingGroups.find((group) => group.id === settingId)

  const savedValue = localStorage.getItem(`setting_${settingId}`) || currentGroup?.options[0]?.value

  const handleSelect = (value) => {
    if (settingId === "interfaceLanguage") {
      changeLanguage(value)
    } else {
      localStorage.setItem(`setting_${settingId}`, value)
    }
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
        <h1 className="text-base font-semibold text-gray-900">{t.settings.labels[settingId]}</h1>
      </header>

      <div className="flex flex-col gap-2 p-4">
        {currentGroup?.options.map((option) => {
          const isSelected = option.value === savedValue
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => handleSelect(option.value)}
              className={`liquid-card flex items-center justify-between p-4 text-left ${
                isSelected ? "border border-pink-400" : "border border-transparent"
              }`}
            >
              <span className="text-sm text-gray-800">
                {t.settings.options[settingId][option.value]}
              </span>
              {isSelected && <span className="text-sm text-pink-600">✓</span>}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default OptionSelect
