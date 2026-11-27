import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"
import { getPlayerName, savePlayerName } from "../utils/storage"

// First-run name prompt rendered globally, so it appears even if a deep link
// is restored on reload, and first-run users are brought back to Home.
function NamePrompt() {
  const navigate = useNavigate()
  const { language } = useLanguage()
  const t = messages[language]
  const [open, setOpen] = useState(false)
  const [name, setName] = useState("")

  useEffect(() => {
    if (!getPlayerName() && !localStorage.getItem("profile_prompt_skipped")) {
      setOpen(true)
      navigate("/", { replace: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const accept = () => {
    savePlayerName(name)
    setOpen(false)
  }

  const later = () => {
    localStorage.setItem("profile_prompt_skipped", "1")
    setOpen(false)
  }

  if (!open) return null

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 p-6">
      <div className="w-full rounded-2xl bg-white p-5 shadow-xl">
        <h3 className="text-center text-base font-semibold text-gray-900">
          {t.profile.greeting}
        </h3>
        <p className="mt-2 text-center text-xs text-gray-500">{t.profile.greetingHint}</p>
        <input
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter" && name.trim()) accept()
          }}
          className="liquid-input mt-4 w-full px-4 py-3 text-sm"
        />
        <div className="mt-5 flex gap-3">
          <button
            type="button"
            onClick={later}
            className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-600"
          >
            {t.profile.later}
          </button>
          <button
            type="button"
            onClick={accept}
            disabled={!name.trim()}
            className="liquid-button-primary flex-1 px-4 py-2.5 text-sm font-medium text-white disabled:opacity-50"
          >
            {t.common.save}
          </button>
        </div>
      </div>
    </div>
  )
}

export default NamePrompt
