import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"
import {
  getDateRecords,
  deleteDateRecord,
  toggleCherishRecord,
  getMementos,
} from "../utils/storage"

// Saved date records
function Records() {
  const navigate = useNavigate()
  const { language } = useLanguage()
  const t = messages[language]
  // Re-read storage after deletion
  const [refreshKey, setRefreshKey] = useState(0)
  // Newest record first
  const records = getDateRecords()
    .slice()
    .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""))

  const handleRecordClick = (record) => {
    if (record.status === "paused") {
      navigate(`/date?record=${record.id}&scene=${record.sceneId}`)
    } else {
      navigate("/review", {
        state: { messages: record.messages, from: "/records" },
      })
    }
  }

  const handleDelete = (recordId) => {
    deleteDateRecord(recordId)
    setRefreshKey((key) => key + 1)
  }

  const handleCherish = (recordId) => {
    toggleCherishRecord(recordId)
    setRefreshKey((key) => key + 1)
  }

  // One-time guidance shown after the first memento is kept
  const [mementoHintOpen, setMementoHintOpen] = useState(
    () => getMementos().length > 0 && !localStorage.getItem("memento_hint_seen")
  )

  const dismissHint = () => {
    localStorage.setItem("memento_hint_seen", "1")
    setMementoHintOpen(false)
  }

  const viewMementos = () => {
    localStorage.setItem("memento_hint_seen", "1")
    setMementoHintOpen(false)
    navigate("/mementos")
  }

  return (
    <div className="flex min-h-screen flex-col p-6 pb-24" key={refreshKey}>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold text-gray-900">{t.records.title}</h1>
        <button
          type="button"
          onClick={() => navigate("/mementos")}
          className="rounded-full border border-pink-200 px-3 py-1.5 text-xs text-pink-600"
        >
          {t.mementos.entry}
        </button>
      </div>
      <div className="mt-6 flex flex-col gap-3">
        {records.length === 0 ? (
          <p className="mt-12 text-center text-sm text-gray-500">{t.records.empty}</p>
        ) : (
          records.map((record) => (
            <div
              key={record.id}
              role="button"
              tabIndex={0}
              onClick={() => handleRecordClick(record)}
              onKeyDown={(event) => {
                if (event.key === "Enter") handleRecordClick(record)
              }}
              className="liquid-card cursor-pointer p-4 text-left"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-medium text-gray-800">{record.title}</h2>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] ${
                    record.status === "paused"
                      ? "bg-gray-100 text-gray-600"
                      : "bg-pink-100 text-pink-700"
                  }`}
                >
                  {record.status === "paused" ? t.records.paused : t.records.completed}
                </span>
              </div>
              <p className="mt-2 truncate text-xs text-gray-500">{record.lastMessage}</p>
              <div className="mt-1 flex items-center justify-between">
                <p className="text-[10px] text-gray-400">
                  {record.turnCount} {t.records.turns}
                </p>
                <div className="flex items-center gap-3">
                  {record.status === "paused" && (
                    <span className="text-[10px] font-medium text-pink-600">
                      {t.records.resume}
                    </span>
                  )}
                  <button
                    type="button"
                    aria-label={t.favorites.cherish}
                    onClick={(event) => {
                      event.stopPropagation()
                      handleCherish(record.id)
                    }}
                    className="text-[12px] text-pink-500"
                  >
                    {record.cherished ? "★" : "☆"}
                  </button>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      handleDelete(record.id)
                    }}
                    className="text-[10px] text-red-500"
                  >
                    {t.creations.delete}
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {mementoHintOpen && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 p-6">
          <div className="w-full rounded-2xl bg-white p-5 shadow-xl">
            <h3 className="text-center text-base font-semibold text-gray-900">
              {t.mementos.hintTitle}
            </h3>
            <p className="mt-2 text-center text-xs leading-relaxed text-gray-500">
              {t.mementos.hintText}
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={dismissHint}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-600"
              >
                {t.mementos.hintLater}
              </button>
              <button
                type="button"
                onClick={viewMementos}
                className="liquid-button-primary flex-1 px-4 py-2.5 text-sm text-white"
              >
                {t.mementos.hintView}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Records
