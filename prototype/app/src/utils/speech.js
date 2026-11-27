// Browser built-in speech synthesis. No key or network call is needed.
export function speakText(text, lang) {
  if (!("speechSynthesis" in window)) return false
  window.speechSynthesis.cancel()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = lang
  utterance.rate = 1
  window.speechSynthesis.speak(utterance)
  return true
}

// Speak a line and resolve when it ends, so callers can wait before the next line
export function speakAndWait(text, lang) {
  return new Promise((resolve) => {
    if (!("speechSynthesis" in window)) {
      resolve()
      return
    }
    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.lang = lang
    utterance.rate = 1
    let settled = false
    const finish = () => {
      if (!settled) {
        settled = true
        clearTimeout(fallback)
        resolve()
      }
    }
    utterance.onend = finish
    utterance.onerror = finish
    // Safety net for browsers that never fire onend
    const fallback = setTimeout(finish, Math.max(6000, text.length * 120))
    window.speechSynthesis.speak(utterance)
  })
}

export function stopSpeaking() {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel()
}
