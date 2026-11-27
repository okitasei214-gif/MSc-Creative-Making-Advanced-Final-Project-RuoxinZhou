import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"
import { presetScenes } from "../data/scenes"
import { sceneCovers } from "../data/covers"
import { toggleFavourite, getFavourites } from "../utils/storage"

// Discover page
function Discover() {
  const navigate = useNavigate()
  const { language } = useLanguage()
  const t = messages[language]
  const [selectedScene, setSelectedScene] = useState(null)
  const [favouriteIds, setFavouriteIds] = useState(getFavourites())

  // Toggle favourite
  const handleFavouriteClick = (event, sceneId) => {
    event.stopPropagation()
    const isNowFav = toggleFavourite(sceneId)
    setFavouriteIds((prev) =>
      isNowFav ? [...prev, sceneId] : prev.filter((id) => id !== sceneId)
    )
  }

  const handleConfirmStart = () => {
    const sceneId = selectedScene.id
    setSelectedScene(null)
    navigate(`/date?scene=${sceneId}`)
  }

  return (
    <div className="flex min-h-screen flex-col p-6 pb-24">
      <h1 className="text-2xl font-semibold text-gray-900">{t.discover.title}</h1>
      <input
        type="search"
        placeholder={t.discover.search}
        className="liquid-input mt-4 w-full px-4 py-3 text-sm"
      />

      <div className="mt-6 grid grid-cols-2 gap-3">
        {presetScenes.map((scene) => (
          <div
            key={scene.id}
            role="button"
            tabIndex={0}
            onClick={() => setSelectedScene(scene)}
            className="liquid-card relative flex cursor-pointer flex-col gap-2 p-3"
          >
            <button
              type="button"
              onClick={(e) => handleFavouriteClick(e, scene.id)}
              className="absolute right-2 top-2 z-10 text-xs"
            >
              {favouriteIds.includes(scene.id) ? "★" : "☆"}
            </button>
            {/* Scene artwork */}
            <img
              src={sceneCovers[scene.id]}
              alt=""
              className="h-24 w-full rounded-lg object-cover"
            />
            <span className="text-xs text-gray-700">
              {t.sceneTexts[scene.id]?.title || scene.id}
            </span>
          </div>
        ))}
      </div>

      {selectedScene && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6"
          onClick={() => setSelectedScene(null)}
        >
          <div
            className="w-full rounded-2xl bg-white p-5 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-center text-sm font-medium text-gray-900">
              {t.discover.startConfirm}
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setSelectedScene(null)}
                className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm text-gray-600"
              >
                {t.discover.cancel}
              </button>
              <button
                type="button"
                onClick={handleConfirmStart}
                className="liquid-button-primary flex-1 px-4 py-2.5 text-sm font-medium text-white"
              >
                {t.discover.confirm}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Discover
