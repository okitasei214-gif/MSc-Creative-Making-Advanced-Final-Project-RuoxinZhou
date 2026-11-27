import { useEffect } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import { unlockBgm } from "./utils/bgm"
import BottomNav from "./components/BottomNav"
import NamePrompt from "./components/NamePrompt"
import Home from "./pages/Home"
import Discover from "./pages/Discover"
import Records from "./pages/Records"
import MyScenes from "./pages/MyScenes"
import Settings from "./pages/Settings"
import OptionSelect from "./pages/OptionSelect"
import ApiKey from "./pages/ApiKey"
import DateChat from "./pages/DateChat"
import CreateCharacter from "./pages/CreateCharacter"
import Profile from "./pages/Profile"
import SceneEditor from "./pages/SceneEditor"
import Guidelines from "./pages/Guidelines"
import Memory from "./pages/Memory"
import Mementos from "./pages/Mementos"
import ConversationReview from "./pages/ConversationReview"

// Route definitions
function App() {
  useEffect(() => {
    const unlock = () => unlockBgm()
    document.addEventListener("pointerdown", unlock, { once: true })
    return () => document.removeEventListener("pointerdown", unlock)
  }, [])

  return (
    <div className="mx-auto min-h-screen max-w-md">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/discover" element={<Discover />} />
        <Route path="/records" element={<Records />} />
        <Route path="/scenes" element={<MyScenes />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/settings/api-key" element={<ApiKey />} />
        <Route path="/settings/:settingId" element={<OptionSelect />} />
        <Route path="/date" element={<DateChat />} />
        <Route path="/date/:sceneId" element={<DateChat />} />
        <Route path="/character/create" element={<CreateCharacter />} />
        <Route path="/character/edit/:characterId" element={<CreateCharacter />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/scene/edit" element={<SceneEditor />} />
        <Route path="/guidelines" element={<Guidelines />} />
        <Route path="/memory" element={<Memory />} />
        <Route path="/mementos" element={<Mementos />} />
        <Route path="/review" element={<ConversationReview />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <BottomNav />
      <NamePrompt />
    </div>
  )
}

export default App
