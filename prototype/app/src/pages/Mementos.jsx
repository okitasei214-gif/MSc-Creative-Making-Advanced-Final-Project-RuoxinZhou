import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"
import { getMementos, deleteMemento } from "../utils/storage"

// Polaroid mementos kept after naturally ended dates, private and local
function Mementos() {
  const navigate = useNavigate()
  const { language } = useLanguage()
  const t = messages[language]
  const [refreshKey, setRefreshKey] = useState(0)
  const mementos = getMementos()

  const handleDelete = (mementoId) => {
    deleteMemento(mementoId)
    setRefreshKey((key) => key + 1)
  }

  return (
    <div className="flex min-h-screen flex-col p-6 pb-24" key={refreshKey}>
      <header className="flex items-center justify-between">
        <button type="button" onClick={() => navigate(-1)} className="text-sm text-gray-600">
          {t.common.back}
        </button>
        <h1 className="text-lg font-semibold text-gray-900">{t.mementos.title}</h1>
        <span className="w-12" />
      </header>

      <div className="mt-6 flex flex-col gap-6">
        {mementos.length === 0 ? (
          <p className="mt-12 text-center text-sm text-gray-500">{t.mementos.empty}</p>
        ) : (
          mementos.map((memento, index) => (
            <div
              key={memento.id}
              className={`mx-auto w-64 rounded-sm bg-white p-2 pb-4 shadow-lg ${
                index % 2 === 0 ? "rotate-[-2deg]" : "rotate-[1.5deg]"
              }`}
            >
              <img
                src={memento.cover}
                alt=""
                className="h-56 w-full rounded-sm object-cover"
              />
              {memento.line && (
                <p className="mt-2 px-1 text-center text-xs italic leading-relaxed text-gray-700">
                  {memento.line}
                </p>
              )}
              <p className="mt-1 text-center text-[10px] text-gray-400">{memento.dateLabel}</p>
              <button
                type="button"
                onClick={() => handleDelete(memento.id)}
                className="mt-2 w-full text-[10px] text-red-500"
              >
                {t.creations.delete}
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default Mementos
