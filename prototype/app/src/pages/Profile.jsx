import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"
import { getPlayerName, savePlayerName } from "../utils/storage"

// Local player profile: a name only, no account
function Profile() {
  const navigate = useNavigate()
  const { language } = useLanguage()
  const t = messages[language]
  const [name, setName] = useState(getPlayerName())

  const handleSave = () => {
    savePlayerName(name)
    navigate("/settings")
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center gap-4 border-b border-pink-100 bg-white/80 px-4 py-3 backdrop-blur-lg">
        <button type="button" onClick={() => navigate("/settings")} className="text-sm text-gray-600">
          {t.common.back}
        </button>
        <h1 className="text-base font-semibold text-gray-900">{t.profile.title}</h1>
      </header>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <label htmlFor="player-name" className="text-xs font-medium text-gray-700">
          {t.profile.name}
        </label>
        <input
          id="player-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") handleSave()
          }}
          className="liquid-input px-4 py-3 text-sm"
        />
        <p className="text-[11px] leading-relaxed text-gray-400">{t.profile.hint}</p>
        <button
          type="button"
          onClick={handleSave}
          className="liquid-button-primary mt-auto w-full px-6 py-3.5 text-sm font-medium text-white"
        >
          {t.common.save}
        </button>
      </div>
    </div>
  )
}

export default Profile
