import { useState } from "react"
import { useLocation, useNavigate } from "react-router-dom"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"
import {
  getFavourites,
  getCustomScenes,
  getCustomCharacters,
  getDateRecords,
  deleteCustomScene,
  deleteCustomCharacter,
  toggleFavourite,
  toggleCherishRecord,
} from "../utils/storage"
import { presetScenes } from "../data/scenes"

// My creations page
function MyScenes() {
  const navigate = useNavigate()
  const location = useLocation()
  const { language } = useLanguage()
  const t = messages[language]
  const [activeTab, setActiveTab] = useState(location.state?.tab || "scenes")
  // Re-read storage after deletion
  const [refreshKey, setRefreshKey] = useState(0)

  const favouriteIds = getFavourites()
  const customScenes = getCustomScenes()
  const customCharacters = getCustomCharacters()
  const favouriteScenes = [
    ...presetScenes.filter((scene) => favouriteIds.includes(scene.id)),
    ...customScenes.filter((scene) => favouriteIds.includes(scene.id)),
  ]
  const cherishedRecords = getDateRecords()
    .filter((record) => record.cherished)
    .slice()
    .sort((a, b) => (b.updatedAt || "").localeCompare(a.updatedAt || ""))

  // Open a cherished date: resume a paused one, review a completed one
  const openCherishedRecord = (record) => {
    if (record.status === "paused") {
      navigate(`/date?record=${record.id}&scene=${record.sceneId}`)
    } else {
      navigate("/review", { state: { messages: record.messages, from: "/scenes" } })
    }
  }

  const tabs = [
    { key: "scenes", label: t.creations.scenesTab },
    { key: "characters", label: t.creations.charactersTab },
    { key: "favorites", label: t.creations.favoritesTab },
  ]

  const handleDeleteScene = (id) => {
    deleteCustomScene(id)
    setRefreshKey((key) => key + 1)
  }

  const handleDeleteCharacter = (id) => {
    deleteCustomCharacter(id)
    setRefreshKey((key) => key + 1)
  }

  // Remove from favourites (the scene itself is kept)
  const handleRemoveFavourite = (id) => {
    toggleFavourite(id)
    setRefreshKey((key) => key + 1)
  }

  return (
    <div className="flex min-h-screen flex-col p-6 pb-24" key={refreshKey}>
      <h1 className="text-2xl font-semibold text-gray-900">{t.creations.title}</h1>

      <div className="mt-6 flex rounded-xl bg-pink-50 p-1">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`flex-1 rounded-lg py-2 text-xs font-medium ${
              activeTab === tab.key ? "bg-white text-pink-600 shadow-sm" : "text-gray-500"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "scenes" && (
        <>
          <button
            type="button"
            onClick={() => navigate("/scene/edit")}
            className="liquid-button-primary mt-6 w-full px-4 py-3 text-sm font-medium text-white"
          >
            {t.creations.createScene}
          </button>

          <h2 className="mt-6 text-xs font-semibold text-gray-800">{t.creations.scenesTab}</h2>
          <div className="mt-3 flex flex-col gap-2">
            {customScenes.length === 0 ? (
              <p className="text-xs text-gray-500">{t.creations.emptyScenes}</p>
            ) : (
              customScenes.map((scene) => (
                <div
                  key={scene.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate(`/date?scene=${scene.id}`)}
                  className="liquid-card cursor-pointer p-3"
                >
                  {scene.cover && (
                    <img
                      src={scene.cover}
                      alt=""
                      className="mb-2 h-24 w-full rounded-lg object-cover"
                    />
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-700">{scene.title}</span>
                    <span className="text-[10px] text-gray-500">
                      {scene.isPublic ? t.creations.public : t.creations.private}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      handleDeleteScene(scene.id)
                    }}
                    className="mt-2 text-[10px] text-red-500"
                  >
                    {t.creations.delete}
                  </button>
                </div>
              ))
            )}
          </div>
        </>
      )}

      {activeTab === "characters" && (
        <>
          <button
            type="button"
            onClick={() => navigate("/character/create")}
            className="liquid-button-primary mt-6 w-full px-4 py-3 text-sm font-medium text-white"
          >
            {t.creations.createCharacter}
          </button>

          <h2 className="mt-6 text-xs font-semibold text-gray-800">{t.creations.charactersTab}</h2>
          <div className="mt-3 flex flex-col gap-2">
            {customCharacters.length === 0 ? (
              <p className="text-xs text-gray-500">{t.creations.emptyCharacters}</p>
            ) : (
              customCharacters.map((character) => (
                <div key={character.id} className="liquid-card p-3">
                  <div className="flex items-center gap-3">
                    {character.avatar ? (
                      <img
                        src={character.avatar}
                        alt=""
                        className="h-10 w-10 flex-shrink-0 rounded-full object-cover"
                      />
                    ) : (
                      <div className="h-10 w-10 flex-shrink-0 rounded-full bg-pink-100" />
                    )}
                    <div>
                      <p className="text-sm font-medium text-gray-800">{character.name}</p>
                      <p className="mt-0.5 line-clamp-2 text-[10px] text-gray-500">
                        {character.personality}
                      </p>
                    </div>
                  </div>
                  <div className="mt-2 flex gap-4">
                    <button
                      type="button"
                      onClick={() => navigate(`/character/edit/${character.id}`)}
                      className="text-[10px] text-pink-600"
                    >
                      {t.creations.edit}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCharacter(character.id)}
                      className="text-[10px] text-red-500"
                    >
                      {t.creations.delete}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </>
      )}

      {activeTab === "favorites" && (
        <>
          <h2 className="mt-6 text-xs font-semibold text-gray-800">{t.favorites.scenesSection}</h2>
          <div className="mt-3 flex flex-col gap-2">
            {favouriteScenes.length === 0 ? (
              <p className="text-xs text-gray-500">{t.creations.emptyFavorites}</p>
            ) : (
              favouriteScenes.map((scene) => (
                <div
                  key={scene.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => navigate(`/date/${scene.id}`)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") navigate(`/date/${scene.id}`)
                  }}
                  className="liquid-card flex cursor-pointer items-center justify-between p-3 text-left"
                >
                  <span className="text-sm text-gray-700">
                    {t.sceneTexts[scene.id]?.title || scene.title}
                  </span>
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation()
                      handleRemoveFavourite(scene.id)
                    }}
                    className="text-[10px] text-red-500"
                  >
                    {t.creations.delete}
                  </button>
                </div>
              ))
            )}
          </div>

          <h2 className="mt-7 text-xs font-semibold text-gray-800">{t.favorites.datesSection}</h2>
          <div className="mt-3 flex flex-col gap-2">
            {cherishedRecords.length === 0 ? (
              <p className="text-xs text-gray-500">{t.favorites.emptyDates}</p>
            ) : (
              cherishedRecords.map((record) => (
                <div
                  key={record.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => openCherishedRecord(record)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") openCherishedRecord(record)
                  }}
                  className="liquid-card flex cursor-pointer items-center justify-between p-3 text-left"
                >
                  <span className="text-sm text-gray-700">{record.title}</span>
                  <button
                    type="button"
                    aria-label={t.favorites.cherish}
                    onClick={(event) => {
                      event.stopPropagation()
                      toggleCherishRecord(record.id)
                      setRefreshKey((key) => key + 1)
                    }}
                    className="text-[12px] text-pink-500"
                  >
                    ★
                  </button>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </div>
  )
}

export default MyScenes
