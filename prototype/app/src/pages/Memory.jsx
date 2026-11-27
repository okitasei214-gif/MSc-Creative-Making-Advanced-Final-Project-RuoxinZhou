import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"
import {
  getCustomCharacters,
  getMemoryState,
  addMemoryNote,
  updateMemoryNote,
  deleteMemoryNote,
  setMemoryEnabled,
} from "../utils/storage"

// Memory page: user-written, per-character private notes, editable and local
function Memory() {
  const navigate = useNavigate()
  const location = useLocation()
  const { language } = useLanguage()
  const t = messages[language]

  const characterId = localStorage.getItem("active_character") || "char-default"
  const custom = getCustomCharacters().find((character) => character.id === characterId)
  const characterName = custom?.name || "Sora"

  const [state, setState] = useState(() => getMemoryState(characterId))
  const [draft, setDraft] = useState("")
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState("")

  const refresh = () => setState(getMemoryState(characterId))

  const handleAdd = () => {
    if (!draft.trim()) return
    addMemoryNote(characterId, draft)
    setDraft("")
    refresh()
  }

  const startEdit = (note) => {
    setEditingId(note.id)
    setEditText(note.text)
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditText("")
  }

  const saveEdit = () => {
    if (!editText.trim()) return
    updateMemoryNote(characterId, editingId, editText)
    cancelEdit()
    refresh()
  }

  const remove = (noteId) => {
    deleteMemoryNote(characterId, noteId)
    refresh()
  }

  const toggle = () => {
    setMemoryEnabled(characterId, !state.enabled)
    refresh()
  }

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
        <h1 className="text-base font-semibold text-gray-900">{t.memory.title}</h1>
      </header>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="liquid-card p-4">
          <p className="text-[11px] font-medium text-pink-500">
            {t.memory.characterLabel} · {characterName}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-gray-600">{t.memory.howItWorks}</p>
        </div>

        <div className="liquid-card flex items-center justify-between gap-4 p-4">
          <div className="min-w-0">
            <p className="text-sm font-medium text-gray-800">{t.memory.useInDates}</p>
            <p className="mt-0.5 text-[11px] leading-relaxed text-gray-500">{t.memory.useHint}</p>
          </div>
          <button
            type="button"
            onClick={toggle}
            role="switch"
            aria-checked={state.enabled}
            className={`relative h-6 w-11 flex-shrink-0 rounded-full transition-colors ${
              state.enabled ? "bg-pink-500" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-[left] duration-200 ${
                state.enabled ? "left-[22px]" : "left-0.5"
              }`}
            />
          </button>
        </div>

        <div className="liquid-card p-4">
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") handleAdd()
              }}
              placeholder={t.memory.placeholder}
              className="liquid-input flex-1 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
            <button
              type="button"
              onClick={handleAdd}
              disabled={!draft.trim()}
              className="liquid-button-primary px-4 py-2 text-xs text-white disabled:opacity-50"
            >
              {t.memory.add}
            </button>
          </div>
        </div>

        {state.notes.length === 0 ? (
          <div className="liquid-card p-4">
            <p className="text-xs text-gray-500">{t.memory.empty}</p>
          </div>
        ) : (
          state.notes.map((note) => (
            <div key={note.id} className="liquid-card p-4">
              {editingId === note.id ? (
                <div className="flex flex-col gap-2">
                  <input
                    type="text"
                    value={editText}
                    onChange={(event) => setEditText(event.target.value)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter") saveEdit()
                    }}
                    className="liquid-input px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-pink-200"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={saveEdit}
                      className="liquid-button-primary flex-1 py-1.5 text-xs text-white"
                    >
                      {t.common.save}
                    </button>
                    <button
                      type="button"
                      onClick={cancelEdit}
                      className="flex-1 rounded-lg border border-gray-200 py-1.5 text-xs text-gray-600"
                    >
                      {t.common.cancel}
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <p className="text-sm leading-relaxed text-gray-700">{note.text}</p>
                  <div className="mt-2 flex gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(note)}
                      className="rounded-lg bg-pink-50 px-3 py-1 text-[11px] text-pink-600"
                    >
                      {t.memory.edit}
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(note.id)}
                      className="rounded-lg bg-gray-100 px-3 py-1 text-[11px] text-gray-600"
                    >
                      {t.memory.delete}
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Memory
