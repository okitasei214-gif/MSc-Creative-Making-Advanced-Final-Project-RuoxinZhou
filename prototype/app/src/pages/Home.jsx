import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"
import { settingGroups } from "../data/settings"
import { getCustomCharacters } from "../utils/storage"

// Home page
function Home() {
  const navigate = useNavigate()
  const { language } = useLanguage()
  const t = messages[language]
  const [pickerOpen, setPickerOpen] = useState(false)

  const defaultCharacter = { id: "char-default", name: "Sora", personality: "" }
  const allCharacters = [defaultCharacter, ...getCustomCharacters()]
  const [activeId, setActiveId] = useState(
    () => localStorage.getItem("active_character") || defaultCharacter.id
  )

  const activeCharacter =
    allCharacters.find((character) => character.id === activeId) || defaultCharacter

  const subtitle =
    activeCharacter.id === defaultCharacter.id
      ? t.home.defaultCompanion
      : activeCharacter.personality

  const handleSelect = (characterId) => {
    setActiveId(characterId)
    localStorage.setItem("active_character", characterId)
    setPickerOpen(false)
  }

  // User-owned relationship frame; never inferred and not used by the model
  const frameOptions =
    settingGroups.find((group) => group.id === "relationshipType")?.options.map(
      (option) => option.value
    ) || []
  const [frameValue, setFrameValue] = useState(
    () => localStorage.getItem("setting_relationshipType") || "none"
  )
  const [frameOpen, setFrameOpen] = useState(false)

  const handleFrame = (value) => {
    localStorage.setItem("setting_relationshipType", value)
    setFrameValue(value)
    setFrameOpen(false)
  }

  return (
    <div className="flex min-h-screen flex-col p-6 pb-24">
      <h1 className="text-2xl font-semibold text-gray-900">{t.home.title}</h1>

      <div className="mt-8">
        <div className="liquid-card p-5">
          <div className="flex items-center gap-4">
            {activeCharacter.avatar ? (
              <img
                src={activeCharacter.avatar}
                alt=""
                className="h-20 w-20 flex-shrink-0 rounded-full object-cover"
              />
            ) : (
              <div className="flex h-20 w-20 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-pink-200 to-pink-400 text-2xl font-medium text-white">
                {activeCharacter.name.charAt(0)}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <h2 className="mb-1 text-xl font-semibold text-gray-800">
                {activeCharacter.name}
              </h2>
              <p className="mb-2 truncate text-sm text-gray-500">{subtitle}</p>
              <button
                type="button"
                onClick={() => setFrameOpen(true)}
                className={`mb-2 rounded-full px-3 py-1 text-[11px] ${
                  frameValue === "none"
                    ? "border border-dashed border-pink-300 text-pink-500"
                    : "border border-pink-200 bg-pink-50 text-pink-700"
                }`}
              >
                {frameValue === "none"
                  ? t.home.addFrame
                  : t.settings.options.relationshipType[frameValue]}
              </button>
              <button
                type="button"
                onClick={() => navigate("/date")}
                className="liquid-button-primary px-4 py-1.5 text-xs text-white"
              >
                {t.home.start}
              </button>
            </div>
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="flex-shrink-0 self-start rounded-full border border-pink-200 px-3 py-1.5 text-xs text-pink-600"
            >
              {t.home.switch}
            </button>
          </div>
        </div>
      </div>

      {pickerOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end"
          onClick={() => setPickerOpen(false)}
        >
          <div className="absolute inset-0 bg-black/30" />
          <div
            className="relative w-full rounded-t-3xl bg-white p-5 pb-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-gray-200" />
            <h3 className="mb-4 text-base font-semibold text-gray-800">
              {t.home.switchTitle}
            </h3>
            <div className="flex flex-col gap-2">
              {allCharacters.map((character) => (
                <button
                  key={character.id}
                  type="button"
                  onClick={() => handleSelect(character.id)}
                  className="flex items-center gap-3 rounded-xl bg-gray-50 px-3 py-3"
                >
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-pink-100 text-sm text-pink-600">
                    {character.name.charAt(0)}
                  </div>
                  <span className="flex-1 text-left text-sm text-gray-700">
                    {character.name}
                  </span>
                  {character.id === activeCharacter.id && (
                    <span className="text-sm text-pink-500">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {frameOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end"
          onClick={() => setFrameOpen(false)}
        >
          <div className="absolute inset-0 bg-black/30" />
          <div
            className="relative w-full rounded-t-3xl bg-white p-5 pb-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-gray-200" />
            <h3 className="mb-4 text-base font-semibold text-gray-800">
              {t.home.frameTitle}
            </h3>
            <div className="flex flex-col gap-2">
              {frameOptions.map((value) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => handleFrame(value)}
                  className="flex items-center justify-between rounded-xl bg-gray-50 px-4 py-3"
                >
                  <span className="text-sm text-gray-700">
                    {t.settings.options.relationshipType[value]}
                  </span>
                  {value === frameValue && (
                    <span className="text-sm text-pink-500">✓</span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Home
