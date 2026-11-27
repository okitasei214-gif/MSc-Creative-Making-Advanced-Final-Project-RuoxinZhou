import { useState } from "react"
import { useNavigate, useParams } from "react-router-dom"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"
import { saveCustomCharacter, getCustomCharacters } from "../utils/storage"
import { readImageFile } from "../utils/image"

// A dynamic list of short text entries with add/remove
function StringList({ label, items, onChange, addLabel, placeholder }) {
  const update = (index, value) =>
    onChange(items.map((item, current) => (current === index ? value : item)))
  const remove = (index) => onChange(items.filter((_, current) => current !== index))
  const add = () => onChange([...items, ""])

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs font-medium text-gray-700">{label}</span>
      {items.map((item, index) => (
        <div key={index} className="flex items-center gap-2">
          <input
            type="text"
            value={item}
            maxLength={200}
            placeholder={placeholder}
            onChange={(event) => update(index, event.target.value)}
            className="liquid-input flex-1 px-4 py-3 text-sm"
          />
          <button
            type="button"
            onClick={() => remove(index)}
            aria-label="remove"
            className="px-1 text-base text-gray-400"
          >
            ×
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={add}
        className="liquid-input self-start px-4 py-2 text-xs text-pink-500"
      >
        + {addLabel}
      </button>
    </div>
  )
}

// A long text field with a live character count
function LongField({ label, value, onChange, maxLength = 2000 }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xs font-medium text-gray-700">{label}</label>
      <textarea
        rows={5}
        value={value}
        maxLength={maxLength}
        onChange={(event) => onChange(event.target.value)}
        className="liquid-input px-4 py-3 text-sm"
      />
      <p className="text-right text-[10px] text-gray-400">
        {value.length}/{maxLength}
      </p>
    </div>
  )
}

// Coerce a stored value to an array of strings
const toArray = (value) => (Array.isArray(value) ? value : value ? [value] : [])

// Create or edit a custom character
function CreateCharacter() {
  const navigate = useNavigate()
  const { characterId } = useParams()
  const { language } = useLanguage()
  const t = messages[language]

  const existing = getCustomCharacters().find((character) => character.id === characterId)
  const [name, setName] = useState(existing?.name || "")
  const [personality, setPersonality] = useState(existing?.personality || "")
  const [speakingStyle, setSpeakingStyle] = useState(existing?.speakingStyle || "")
  const [catchphrases, setCatchphrases] = useState(toArray(existing?.catchphrases))
  const [emojis, setEmojis] = useState(toArray(existing?.emojis))
  const [knowledgeBase, setKnowledgeBase] = useState(existing?.knowledgeBase || "")
  const [relationships, setRelationships] = useState(toArray(existing?.relationships))
  const [characterNotes, setCharacterNotes] = useState(existing?.characterNotes || "")
  const [avatar, setAvatar] = useState(existing?.avatar || "")
  const [voiceType] = useState(existing?.voiceType || "warm")

  const goBack = () => navigate("/scenes", { state: { tab: "characters" } })

  const handleAvatarChange = async (event) => {
    const file = event.target.files?.[0]
    if (file) setAvatar(await readImageFile(file))
  }

  const cleanList = (list) => list.map((item) => item.trim()).filter(Boolean)

  const handleSave = (event) => {
    event.preventDefault()
    if (!name.trim()) return

    saveCustomCharacter({
      id: existing?.id,
      name: name.trim(),
      personality: personality.trim(),
      speakingStyle: speakingStyle.trim(),
      catchphrases: cleanList(catchphrases),
      emojis: cleanList(emojis),
      knowledgeBase: knowledgeBase.trim(),
      relationships: cleanList(relationships),
      characterNotes: characterNotes.trim(),
      avatar,
      voiceType,
    })
    goBack()
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center gap-4 border-b border-pink-100 bg-white/80 px-4 py-3 backdrop-blur-lg">
        <button type="button" onClick={goBack} className="text-sm text-gray-600">
          {t.common.back}
        </button>
        <h1 className="text-base font-semibold text-gray-900">
          {existing ? t.character.editTitle : t.character.title}
        </h1>
      </header>

      <form onSubmit={handleSave} className="flex flex-1 flex-col gap-5 p-5">
        <div className="flex items-center gap-4">
          <label className="flex h-20 w-20 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-pink-200 bg-pink-50 text-[11px] text-pink-500">
            {avatar ? (
              <img src={avatar} alt="" className="h-full w-full object-cover" />
            ) : (
              t.character.avatar
            )}
            <input type="file" accept="image/*" onChange={handleAvatarChange} />
          </label>
          <p className="text-[11px] text-gray-400">{t.character.avatarHint}</p>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="character-name" className="text-xs font-medium text-gray-700">
            {t.character.name} *
          </label>
          <input
            id="character-name"
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            className="liquid-input px-4 py-3 text-sm"
          />
        </div>

        <p className="text-[11px] leading-relaxed text-gray-400">{t.character.fieldHint}</p>

        <LongField
          label={t.character.personality}
          value={personality}
          onChange={setPersonality}
        />
        <LongField
          label={t.character.speakingStyle}
          value={speakingStyle}
          onChange={setSpeakingStyle}
        />
        <StringList
          label={t.character.catchphrases}
          items={catchphrases}
          onChange={setCatchphrases}
          addLabel={t.character.add}
        />
        <StringList
          label={t.character.emojis}
          items={emojis}
          onChange={setEmojis}
          addLabel={t.character.add}
        />
        <LongField
          label={t.character.knowledgeBase}
          value={knowledgeBase}
          onChange={setKnowledgeBase}
        />
        <StringList
          label={t.character.relationships}
          items={relationships}
          onChange={setRelationships}
          addLabel={t.character.add}
        />
        <LongField
          label={t.character.characterNotes}
          value={characterNotes}
          onChange={setCharacterNotes}
        />

        <button
          type="submit"
          className="liquid-button-primary mt-auto w-full px-6 py-3.5 text-sm font-medium text-white"
        >
          {t.character.save}
        </button>
      </form>
    </div>
  )
}

export default CreateCharacter
