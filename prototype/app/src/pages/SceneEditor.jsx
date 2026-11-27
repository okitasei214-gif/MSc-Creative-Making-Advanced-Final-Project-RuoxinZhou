import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"
import { saveCustomScene } from "../utils/storage"
import { readImageFile } from "../utils/image"

// Scene editor
function SceneEditor() {
  const navigate = useNavigate()
  const { language } = useLanguage()
  const t = messages[language]

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [cover, setCover] = useState("")
  const [customLocation, setCustomLocation] = useState("")
  // Selected preset location
  const [selectedLocation, setSelectedLocation] = useState("")
  const [isPublic, setIsPublic] = useState(false)
  const presetLocations = ["Cafe", "Park", "Beach", "Bookstore", "Home"]

  const handleCoverChange = async (event) => {
    const file = event.target.files?.[0]
    if (file) setCover(await readImageFile(file, 480))
  }

  const handleSave = () => {
    if (!title.trim()) return
    saveCustomScene({
      title: title.trim(),
      description: description.trim(),
      cover,
      location: customLocation.trim() || selectedLocation,
      isPublic,
    })
    navigate("/scenes")
  }

  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex items-center justify-between border-b border-pink-100 bg-white/80 px-4 py-3 backdrop-blur-lg">
        <button type="button" onClick={() => navigate("/scenes")} className="text-sm text-gray-600">
          {t.common.cancel}
        </button>
        <h1 className="text-base font-semibold text-gray-900">
          {t.creations.createScene}
        </h1>
        <button type="button" onClick={handleSave} className="text-sm font-medium text-pink-600">
          {t.common.save}
        </button>
      </header>

      <div className="flex flex-col gap-4 p-4 pb-24">
        <div className="liquid-card p-4">
          <label className="text-xs font-medium text-gray-700">Scene Cover</label>
          <label className="mt-2 flex h-28 w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed border-pink-200 bg-pink-50">
            {cover ? (
              <img src={cover} alt="" className="h-full w-full object-cover" />
            ) : (
              <span className="text-xs text-pink-500">Upload cover image</span>
            )}
            <input type="file" accept="image/*" onChange={handleCoverChange} />
          </label>
        </div>

        <div className="liquid-card p-4">
          <label className="text-xs font-medium text-gray-700">
            <span className="text-red-500">*</span> Scene Name
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Give your scene a name"
            className="liquid-input mt-2 w-full px-3 py-2.5 text-sm"
          />
        </div>

        <div className="liquid-card p-4">
          <label className="text-xs font-medium text-gray-700">
            <span className="text-red-500">*</span> Detailed Scene Setting
          </label>
          <textarea
            value={description}
            maxLength={500}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the environment, mood, opening situation..."
            rows={6}
            className="liquid-input mt-2 w-full resize-none px-3 py-2.5 text-sm"
          />
          <p className="mt-1 text-right text-[10px] text-gray-400">{description.length}/500</p>
        </div>

        <div className="liquid-card p-4">
          <label className="text-xs font-medium text-gray-700">Location</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {presetLocations.map((loc) => (
              <button
                key={loc}
                type="button"
                onClick={() => setSelectedLocation(loc === selectedLocation ? "" : loc)}
                className={`rounded-full px-3 py-1.5 text-xs ${
                  loc === selectedLocation
                    ? "bg-pink-500 text-white"
                    : "bg-pink-50 text-gray-700"
                }`}
              >
                {loc}
              </button>
            ))}
          </div>
          <input
            type="text"
            value={customLocation}
            onChange={(e) => setCustomLocation(e.target.value)}
            placeholder="Or enter a custom location..."
            className="liquid-input mt-3 w-full px-3 py-2.5 text-sm"
          />
        </div>

        <div className="liquid-card flex items-center justify-between p-4">
          <span className="text-sm text-gray-800">Make Scene Public</span>
          <button
            type="button"
            onClick={() => setIsPublic(!isPublic)}
            className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
              isPublic ? "bg-pink-500" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
                isPublic ? "left-[22px]" : "left-0.5"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  )
}

export default SceneEditor
