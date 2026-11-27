// Gemini API helper. The key is kept in the browser and never written to source.
const API_KEY_STORAGE = "gemini_api_key"
const MODEL = "gemini-flash-lite-latest"
const ENDPOINT = "https://generativelanguage.googleapis.com/v1beta/models"

export function getApiKey() {
  return localStorage.getItem(API_KEY_STORAGE) || ""
}

export function setApiKey(key) {
  localStorage.setItem(API_KEY_STORAGE, key.trim())
}

// Call the model and return the reply text. Throws on any failure.
export async function getGeminiReply(history, systemPrompt) {
  // Gemini expects the first turn to be from the user
  const firstUser = history.findIndex((message) => message.isUser)
  const turns = firstUser > 0 ? history.slice(firstUser) : history

  // Action messages keep narrative and dialogue instead of a single text
  const textOf = (message) =>
    message.text ||
    [message.userAction, message.narrative, message.dialogue].filter(Boolean).join(" ")

  const contents = turns
    .map((message) => ({
      role: message.isUser ? "user" : "model",
      text: textOf(message),
    }))
    .filter((turn) => turn.text && turn.text.trim())
    .map((turn) => ({ role: turn.role, parts: [{ text: turn.text }] }))

  const response = await fetch(`${ENDPOINT}/${MODEL}:generateContent`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": getApiKey(),
    },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: systemPrompt }] },
      contents,
      generationConfig: { maxOutputTokens: 120, temperature: 0.9 },
    }),
  })

  if (!response.ok) {
    let detail = ""
    try {
      const err = (await response.json()).error
      const reason = err?.details?.find((entry) => entry.reason)?.reason
      detail = [err?.message, reason].filter(Boolean).join(" | ")
    } catch {
      // No JSON body, keep the status code only
    }
    throw new Error(`Gemini request failed: ${response.status} ${detail}`.trim())
  }

  const data = await response.json()
  const text = data.candidates?.[0]?.content?.parts?.map((part) => part.text).join("")
  if (!text) throw new Error("Gemini returned no text")
  return text
}
