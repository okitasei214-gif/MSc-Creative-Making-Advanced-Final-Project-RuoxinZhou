import { useLocation, useNavigate } from "react-router-dom"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"

// Plain text of a stored message, including action-mode fields
const reviewText = (message) =>
  message.text ||
  [message.userAction, message.narrative, message.dialogue].filter(Boolean).join(" ")

// Full conversation review
function ConversationReview() {
  const navigate = useNavigate()
  const location = useLocation()
  const { language } = useLanguage()
  const t = messages[language]
  const conversationMessages = location.state?.messages || []

  // Back to records, or to the active date
  const handleBack = () => {
    if (location.state?.from === "/records") {
      navigate("/records", { replace: true })
    } else if (location.state?.scene) {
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
        <h1 className="text-base font-semibold text-gray-900">{t.review.title}</h1>
      </header>
      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex flex-col gap-3">
          {conversationMessages.map((message) => (
            <div
              key={message.id}
              className={`max-w-[80%] px-4 py-2.5 text-xs ${
                message.isUser
                  ? "liquid-bubble-self self-end text-white"
                  : "liquid-bubble-other self-start text-gray-800"
              }`}
            >
              {reviewText(message)}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ConversationReview
