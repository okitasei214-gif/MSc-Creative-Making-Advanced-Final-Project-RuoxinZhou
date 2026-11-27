import { useNavigate } from "react-router-dom"
import { settingGroups } from "../data/settings"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"
import { getApiKey } from "../utils/gemini"
import { getPlayerName } from "../utils/storage"

// Settings page
function Settings() {
  const navigate = useNavigate()
  const { language } = useLanguage()
  const t = messages[language]

  const getCurrentLabel = (group) => {
    const savedValue = localStorage.getItem(`setting_${group.id}`) || group.options[0].value
    return t.settings.options[group.id][savedValue]
  }

  return (
    <div className="flex min-h-screen flex-col p-6 pb-24">
      <h1 className="text-2xl font-semibold text-gray-900">{t.settings.title}</h1>
      <div className="mt-6 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => navigate("/profile")}
          className="liquid-card flex w-full items-center justify-between px-4 py-3 text-left"
        >
          <span className="text-sm text-gray-800">{t.profile.title}</span>
          <span className="text-xs text-gray-500">
            {getPlayerName() || t.profile.notSet} ›
          </span>
        </button>
        {settingGroups.map((group) => (
          <button
            key={group.id}
            type="button"
            onClick={() => navigate(`/settings/${group.id}`)}
            className="liquid-card flex w-full items-center justify-between px-4 py-3 text-left"
          >
            <span className="text-sm text-gray-800">{t.settings.labels[group.id]}</span>
            <span className="text-xs text-gray-500">{getCurrentLabel(group)} ›</span>
          </button>
        ))}
        <button
          type="button"
          onClick={() => navigate("/settings/api-key")}
          className="liquid-card flex w-full items-center justify-between px-4 py-3 text-left"
        >
          <span className="text-sm text-gray-800">{t.settings.apiKey.label}</span>
          <span className="text-xs text-gray-500">
            {getApiKey() ? t.settings.apiKey.set : t.settings.apiKey.notSet} ›
          </span>
        </button>
      </div>
    </div>
  )
}

export default Settings
