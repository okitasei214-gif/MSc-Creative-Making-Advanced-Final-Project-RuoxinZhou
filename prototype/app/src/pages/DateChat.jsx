import { useState, useEffect, useRef } from "react"
import { useNavigate, useParams, useSearchParams } from "react-router-dom"
import { useLanguage } from "../LanguageContext"
import { messages } from "../data/languages"
import {
  saveDateRecord,
  getDateRecordById,
  getCustomCharacters,
  getCustomScenes,
  getPlayerName,
  getMemoryState,
  saveMemento,
} from "../utils/storage"
import { getApiKey, getGeminiReply } from "../utils/gemini"
import { speakText, speakAndWait, stopSpeaking } from "../utils/speech"
import { startBgm, stopBgm, unlockBgm } from "../utils/bgm"
import { readBackgroundFile } from "../utils/image"
import { sceneCovers } from "../data/covers"

// Map a scene to a BGM mood
const sceneMoods = {
  "cafe-date": "cafe",
  "night-walk": "night",
  bookstore: "bookstore",
  "amusement-park": "amusement",
  cooking: "cooking",
  beach: "beach",
}

// Build scene text for a preset scene, otherwise a custom scene from storage
function resolveSceneText(t, language, sceneId) {
  if (t.sceneTexts[sceneId]) return t.sceneTexts[sceneId]
  const custom = getCustomScenes().find((scene) => scene.id === sceneId)
  if (custom) {
    return {
      title: custom.title,
      openingNarrative: custom.description,
      openingMessage:
        language === "zh"
          ? `你好，很高兴今天能在${custom.title}见到你。`
          : `Hi, I'm glad we could meet at ${custom.title}.`,
      narrativeStages: [],
    }
  }
  return t.sceneTexts["cafe-date"]
}

// Split an action-mode reply into narration and a spoken line
function parseActionReply(raw) {
  const text = (raw || "").trim()
  const dialogueIdx = text.search(/DIALOGUE:/i)
  if (dialogueIdx >= 0) {
    const dialogue = text
      .slice(dialogueIdx)
      .replace(/DIALOGUE:\s*/i, "")
      .replace(/^["“']+|["”']+$/g, "")
      .trim()
    const narrative = text.slice(0, dialogueIdx).replace(/NARRATION:\s*/i, "").trim()
    return { narrative, dialogue }
  }
  // Fall back to a quoted line when the labels are missing
  const quoted = text.match(/[“"]([^”"]+)[”"]/)
  if (quoted) {
    return { dialogue: quoted[1].trim(), narrative: text.replace(quoted[0], "").trim() }
  }
  return { narrative: text, dialogue: "" }
}

// Plain text of any message, including action messages split into fields
function getMessageText(message) {
  return (
    message.text ||
    [message.userAction, message.narrative, message.dialogue].filter(Boolean).join(" ")
  )
}

// Pick the last companion spoken line before the ending sequence for a memento
function pickMementoLine(messages) {
  for (let i = messages.length - 1; i >= 0; i -= 1) {
    const m = messages[i]
    if (m.isUser || String(m.id).startsWith("ending-")) continue
    const line = (m.dialogue || m.text || "").trim()
    if (line) return line
  }
  return ""
}

// Small speaker used inside companion bubbles
function SpeakerButton({ onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Play voice"
      className="mt-0.5 flex-shrink-0 text-pink-400"
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      >
        <path d="M11 5L6 9H3v6h3l5 4V5z" />
        <path d="M16 9a4 4 0 0 1 0 6" />
      </svg>
    </button>
  )
}

// Soft "companion is typing" bubble shown while the opening line is generated
function TypingBubble() {
  return (
    <div className="liquid-bubble-other flex items-center gap-1.5 self-start px-4 py-3.5">
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-pink-400" style={{ animationDelay: "0ms" }} />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-pink-400" style={{ animationDelay: "150ms" }} />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-pink-400" style={{ animationDelay: "300ms" }} />
    </div>
  )
}

// Reveal spoken text character by character. Punctuation holds create a breathing
// rhythm; narration and actions never use this.
function TypewriterText({ text, animate, onTick, onDone }) {
  const full = text || ""
  const [shown, setShown] = useState(animate ? "" : full)

  useEffect(() => {
    if (!animate) {
      setShown(full)
      return
    }
    let i = 0
    let timer
    const step = () => {
      i += 1
      setShown(full.slice(0, i))
      onTick?.()
      if (i >= full.length) {
        onDone?.()
        return
      }
      const ch = full[i - 1]
      let delay = 24 + Math.round(Math.random() * 10)
      if (/[。！？.!?]/.test(ch)) delay = 320
      else if (/[，、,;；]/.test(ch)) delay = 160
      timer = setTimeout(step, delay)
    }
    timer = setTimeout(step, 24)
    return () => clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [full, animate])

  return <span className="min-w-0 break-words">{shown}</span>
}

// Date chat page
function DateChat() {
  const navigate = useNavigate()
  const { language } = useLanguage()
  const t = messages[language]
  const [searchParams] = useSearchParams()
  const sceneId = useParams().sceneId || searchParams.get("scene") || "cafe-date"
  const recordId = searchParams.get("record")
  const sceneText = resolveSceneText(t, language, sceneId)
  const scrollRef = useRef(null)
  const timersRef = useRef([])
  // Resolvers for typewriter completion, keyed by message id
  const typeResolversRef = useRef({})

  // UI panel state
  const [showExitPanel, setShowExitPanel] = useState(false)
  const [showMenu, setShowMenu] = useState(false)
  const [showStylePanel, setShowStylePanel] = useState(false)
  const [inputValue, setInputValue] = useState("")
  // Composer sub-mode: line only, or line plus a written action
  const [inputMode, setInputMode] = useState("say")
  const [actionValue, setActionValue] = useState("")
  const [isEnding, setIsEnding] = useState(false)
  // True while a reply is pending, so sends cannot overlap and arrive out of order
  const [isReplying, setIsReplying] = useState(false)
  const [apiError, setApiError] = useState(false)
  const [apiErrorDetail, setApiErrorDetail] = useState("")
  const [toast, setToast] = useState("")
  const toastTimerRef = useRef(null)

  // Conversation state
  const [currentRecordId, setCurrentRecordId] = useState(null)
  const [chatMode, setChatMode] = useState("chat")
  const [narrativeIndex, setNarrativeIndex] = useState(0)
  const [messageList, setMessageList] = useState([
    { id: "opening", isUser: false, animate: true, text: sceneText.openingMessage },
  ])
  const [openingNarrative, setOpeningNarrative] = useState(sceneText.openingNarrative)
  // True while the companion is "typing" before the opening line is revealed.
  // Starts true for a fresh date so the indicator shows both online and offline.
  const [openingTyping, setOpeningTyping] = useState(!recordId)
  // The newly kept polaroid, shown as an automatic popup after a natural end
  const [mementoPopup, setMementoPopup] = useState(null)

  // Per-date background and BGM state. The default background is the scene cover.
  const defaultBg =
    sceneCovers[sceneId] ||
    getCustomScenes().find((scene) => scene.id === sceneId)?.cover ||
    sceneCovers["cafe-date"]
  const [dateBg, setDateBg] = useState(defaultBg)
  // BGM is on by default when entering a date
  const [dateBgm, setDateBgm] = useState(true)
  // BGM style for this date; custom scenes default to the calm cafe mood
  const [bgmMood, setBgmMood] = useState(sceneMoods[sceneId] || "cafe")

  // Refs mirror the latest BGM state so the first-tap handler reads current values
  const bgmOnRef = useRef(true)
  const bgmMoodRef = useRef(bgmMood)
  useEffect(() => {
    bgmOnRef.current = dateBgm
  }, [dateBgm])
  useEffect(() => {
    bgmMoodRef.current = bgmMood
  }, [bgmMood])

  // Clear pending timers on unmount
  useEffect(
    () => () => {
      timersRef.current.forEach(clearTimeout)
      clearTimeout(toastTimerRef.current)
      stopSpeaking()
      stopBgm()
    },
    []
  )

  // On the first tap inside the date, unlock the context and start BGM if enabled.
  // This reliably starts audio under the browser autoplay policy.
  useEffect(() => {
    const onFirstTap = () => {
      unlockBgm()
      if (bgmOnRef.current) startBgm(bgmMoodRef.current)
    }
    document.addEventListener("pointerdown", onFirstTap, { once: true })
    return () => document.removeEventListener("pointerdown", onFirstTap)
  }, [])

  // Best-effort auto start on entry for a fresh date (works if the navigation
  // gesture activation carries over); the first tap above is the reliable fallback
  useEffect(() => {
    if (recordId) return
    startBgm(bgmMood)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const schedule = (fn, ms) => {
    const id = setTimeout(fn, ms)
    timersRef.current.push(id)
  }

  // Promise-based helpers for the paced ending sequence
  const wait = (ms) => new Promise((resolve) => schedule(resolve, ms))
  const awaitTyped = (id) =>
    new Promise((resolve) => {
      typeResolversRef.current[id] = resolve
    })
  const handleTyped = (id) => {
    const resolve = typeResolversRef.current[id]
    if (resolve) {
      resolve()
      delete typeResolversRef.current[id]
    }
  }

  // When a line finishes typing, resolve the ending waiter and auto-speak it.
  // Ending lines are spoken by the paced ending flow, so they are skipped here.
  const handleLineDone = (message) => {
    handleTyped(message.id)
    if (!showVoice || String(message.id).startsWith("ending-")) return
    const spoken = (message.dialogue || message.text || "").trim()
    if (!spoken) return
    const voiceLang =
      localStorage.getItem("setting_voiceLanguage") ||
      (language === "zh" ? "zh-CN" : "en-US")
    speakText(spoken, voiceLang)
  }

  // Keep the latest line in view while it is being typed
  const followScroll = () => {
    const el = scrollRef.current
    if (el) el.scrollTop = el.scrollHeight
  }

  // Show a short centre toast
  const showToast = (text) => {
    setToast(text)
    clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(""), 1800)
  }

  // Voice chips show unless the frequency setting is explicitly off
  const showVoice = localStorage.getItem("setting_voiceFrequency") !== "off"

  // Read the reply text aloud with the selected voice language
  const handleSpeak = (text) => {
    const voiceLang =
      localStorage.getItem("setting_voiceLanguage") ||
      (language === "zh" ? "zh-CN" : "en-US")
    if (!speakText(text, voiceLang)) showToast(t.chat.voiceDemo)
  }

  // Resume a saved record
  useEffect(() => {
    if (!recordId) return
    const existingRecord = getDateRecordById(recordId)
    if (existingRecord) {
      setCurrentRecordId(existingRecord.id)
      // Loaded history shows in full; only new lines animate
      setMessageList((existingRecord.messages || []).map((m) => ({ ...m, animate: false })))
      setNarrativeIndex(existingRecord.narrativeIndex || 0)
      setDateBg(existingRecord.customBg || defaultBg)
      setDateBgm(existingRecord.bgm || false)
      // Restore the saved BGM mood and resume audio when BGM was on
      const restoredMood = existingRecord.bgmMood || sceneMoods[sceneId] || "cafe"
      setBgmMood(restoredMood)
      if (existingRecord.bgm) startBgm(restoredMood)
    }
  }, [recordId])

  // Scroll to latest message
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
  }, [messageList, narrativeIndex])

  // Resolve the active companion name
  const getCompanionName = () => {
    const activeId = localStorage.getItem("active_character")
    const custom = getCustomCharacters().find((character) => character.id === activeId)
    return custom?.name || "Sora"
  }

  // Return a simulated reply in the current mode. Chat returns a string,
  // action returns { narrative, dialogue }.
  const getSimulatedReply = () => {
    const data = {
      en: {
        chat: [
          "That sounds really nice. Tell me more about it.",
          "I know what you mean. I've felt that way too.",
          "I'm really happy we get to spend this time together.",
          "You always have such interesting ways of looking at things.",
        ],
        action: [
          {
            narrative: "He looks at you with a soft smile, his eyes warm.",
            dialogue: "I've been looking forward to this all day.",
          },
          {
            narrative: "He pauses for a moment, then nods gently.",
            dialogue: "Tell me more, I'm listening.",
          },
          {
            narrative: "His gaze stays on you, warm and attentive.",
            dialogue: "Being here with you feels so easy.",
          },
        ],
      },
      zh: {
        chat: [
          "听起来真的很好，再多和我说说吧。",
          "我懂你的意思，我也有过一样的感受。",
          "能和你一起度过这段时间，我真的很开心。",
          "你看事情的角度总是很有意思。",
        ],
        action: [
          {
            narrative: "他看着你，嘴角带着浅浅的笑意。",
            dialogue: "我今天一整天都在盼着见你。",
          },
          {
            narrative: "他安静地停顿了一下，然后轻轻点头。",
            dialogue: "再多和我说说，我在听。",
          },
          {
            narrative: "他的目光温柔地落在你身上，专注地听着。",
            dialogue: "和你在一起，让我觉得很安心。",
          },
        ],
      },
    }
    const pool = data[language][chatMode]
    return pool[Math.floor(Math.random() * pool.length)]
  }

  // Live model reply when a key is set, otherwise the simulated reply
  // Build the persona clause from structured, user-owned character fields.
  // Anchors the character against drift; the Home relationship frame stays private.
  const buildPersonaClause = () => {
    const activeCharacter = getCustomCharacters().find(
      (character) => character.id === localStorage.getItem("active_character")
    )
    const personaSections = []
    if (activeCharacter?.personality)
      personaSections.push(`Personality and background: ${activeCharacter.personality}`)
    if (activeCharacter?.speakingStyle)
      personaSections.push(`Speaking style: ${activeCharacter.speakingStyle}`)
    if (activeCharacter?.catchphrases?.length)
      personaSections.push(`Frequent catchphrases: ${activeCharacter.catchphrases.join("; ")}`)
    if (activeCharacter?.emojis?.length)
      personaSections.push(`Common emoji and stickers: ${activeCharacter.emojis.join("; ")}`)
    if (activeCharacter?.knowledgeBase)
      personaSections.push(`Knowledge base: ${activeCharacter.knowledgeBase}`)
    if (activeCharacter?.relationships?.length)
      personaSections.push(`Relationships: ${activeCharacter.relationships.join("; ")}`)
    if (activeCharacter?.characterNotes)
      personaSections.push(`Character notes and boundaries: ${activeCharacter.characterNotes}`)
    return personaSections.length
      ? ` Stay fully in character and follow these settings: ${personaSections
          .join(" | ")
          .slice(0, 1500)}`
      : ""
  }

  const getReply = async (history) => {
    if (!getApiKey()) {
      setApiError(false)
      setApiErrorDetail("")
      return getSimulatedReply()
    }
    const replyLanguage = language === "zh" ? "Simplified Chinese" : "English"
    const modeTask =
      chatMode === "action"
        ? "Describe the character's actions and expressions in the third person in one or two short sentences, then give one short spoken line. Use exactly this format and keep the labels in English: NARRATION: the action description. DIALOGUE: the spoken line."
        : "Reply as the character speaking in the first person. Keep each reply to one or two sentences."
    const playerName = getPlayerName()
    const nameClause = playerName
      ? ` The person you are dating is named ${playerName}; use their name naturally and do not overuse it.`
      : ""
    // User-controlled notes are shared as context only when enabled
    const memory = getMemoryState(localStorage.getItem("active_character") || "char-default")
    let memoryClause = ""
    if (memory.enabled && memory.notes.length) {
      const notesText = memory.notes.map((note) => note.text).join("; ").slice(0, 500)
      memoryClause = ` The user keeps these private notes about your relationship; treat them as shared context and reference them naturally only when relevant: "${notesText}".`
    }
    // Structured, user-owned persona settings anchor the character against drift.
    const personaClause = buildPersonaClause()
    const chatStyle = localStorage.getItem("setting_chatStyle")
    const styleClause = chatStyle ? ` The user prefers a ${chatStyle} chat style.` : ""
    const systemPrompt = `You are ${getCompanionName()}, a warm romantic companion on a date at ${sceneText.title}.${personaClause}${nameClause}${memoryClause}${styleClause} ${modeTask} Respond in ${replyLanguage}, stay in character and move the scene forward naturally.`
    try {
      const text = await getGeminiReply(history, systemPrompt)
      setApiError(false)
      setApiErrorDetail("")
      return chatMode === "action" ? parseActionReply(text) : text
    } catch (error) {
      console.error("Gemini request failed, using simulated reply:", error)
      setApiError(true)
      setApiErrorDetail(error.message)
      return getSimulatedReply()
    }
  }

  // Opening reveal for a fresh date. With a key the model generates the opening
  // scene and first line; offline (or no key) the typing indicator is held for a
  // short beat before the preset is revealed. Any request failure keeps the
  // preset; a resumed record is handled separately above.
  useEffect(() => {
    if (recordId) return
    let cancelled = false

    if (!getApiKey()) {
      schedule(() => {
        if (!cancelled) setOpeningTyping(false)
      }, 900)
      return () => {
        cancelled = true
      }
    }

    const generate = async () => {
      const replyLanguage = language === "zh" ? "Simplified Chinese" : "English"
      const systemPrompt = `You are ${getCompanionName()}, a warm romantic companion on a date at ${sceneText.title}.${buildPersonaClause()} The date has just begun. In one or two short sentences set the scene and your actions, then give one short natural opening line. Use exactly this format and keep the labels in English: NARRATION: the scene and action description. DIALOGUE: the opening line. Respond in ${replyLanguage}, stay in character.`
      const seed = [{ isUser: true, text: "(The date begins; open the scene in character.)" }]
      try {
        const parsed = parseActionReply(await getGeminiReply(seed, systemPrompt))
        if (cancelled) return
        if (parsed.narrative) setOpeningNarrative(parsed.narrative)
        if (parsed.dialogue)
          setMessageList([{ id: "opening", isUser: false, animate: true, text: parsed.dialogue }])
      } catch (error) {
        if (!cancelled)
          console.error("Opening generation failed, keeping the preset:", error)
      } finally {
        if (!cancelled) setOpeningTyping(false)
      }
    }
    generate()
    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Save the current conversation
  const persistCurrentDate = (status) => {
    const record = {
      id: currentRecordId,
      sceneId,
      title: sceneText.title,
      messages: messageList,
      narrativeIndex,
      turnCount: messageList.length,
      lastMessage: getMessageText(messageList.at(-1)),
      customBg: dateBg,
      bgm: dateBgm,
      bgmMood,
      status,
    }
    const saved = saveDateRecord(record)
    setCurrentRecordId(saved.id)
    return saved
  }

  // Save a draft, then open a sub-page with the saved record id
  const handleOpenSubPage = (path) => {
    const saved = persistCurrentDate("paused")
    setShowMenu(false)
    navigate(path, {
      state: { scene: sceneId, record: saved.id, messages: messageList },
    })
  }

  // Upload background image
  // Store a persistent data URL so the background survives reloads and resumes
  const handleBackgroundUpload = async (event) => {
    const file = event.target.files?.[0]
    if (file) setDateBg(await readBackgroundFile(file))
  }

  // BGM controls
  const handleBgmOn = () => {
    setDateBgm(true)
    startBgm(bgmMood)
  }

  const handleBgmOff = () => {
    setDateBgm(false)
    stopBgm()
  }

  const handleSelectMood = (mood) => {
    setBgmMood(mood)
    if (dateBgm) startBgm(mood)
  }

  // Send a message
  const handleSend = () => {
    const trimmed = inputValue.trim()
    const action = inputMode === "both" ? actionValue.trim() : ""
    if (!trimmed || isEnding || isReplying) return

    const newUserMessage = {
      id: `user-${Date.now()}`,
      isUser: true,
      ...(action ? { isAction: true, userAction: action } : {}),
      text: trimmed,
    }
    const updatedMessages = [...messageList, newUserMessage]
    setMessageList(updatedMessages)
    setInputValue("")
    setActionValue("")

    // Narrative stage after every third user message
    const userMessageCount = updatedMessages.filter((m) => m.isUser).length
    if (userMessageCount % 3 === 0 && narrativeIndex < sceneText.narrativeStages.length) {
      setNarrativeIndex((prev) => prev + 1)
    }

    const mode = chatMode
    setIsReplying(true)
    const replyStart = Date.now()
    schedule(async () => {
      try {
        const reply = await getReply(updatedMessages)
        // Hold the typing indicator for a short natural beat so it never just
        // flashes, then swap it for the typewritten reply bubble.
        const minTypingMs = 800
        const elapsed = Date.now() - replyStart
        if (elapsed < minTypingMs) await wait(minTypingMs - elapsed)
        const id = `ai-${Date.now()}`
        setMessageList((prev) => [
          ...prev,
          mode === "action"
            ? { id, isUser: false, isAction: true, animate: true, narrative: reply.narrative, dialogue: reply.dialogue }
            : { id, isUser: false, animate: true, text: reply },
        ])
      } finally {
        setIsReplying(false)
      }
    }, 600)
  }

  const handleKeyDown = (event) => {
    if (event.key === "Enter") handleSend()
  }

  // Pause and return to records
  const handlePause = () => {
    persistCurrentDate("paused")
    navigate("/records")
  }

  // Play closing lines one at a time, each typed and spoken, then save
  const handleNaturalEnd = () => {
    if (isEnding) return
    setIsEnding(true)
    setShowExitPanel(false)

    let lines = t.chat.endingMessages
    const voiceLang =
      localStorage.getItem("setting_voiceLanguage") ||
      (language === "zh" ? "zh-CN" : "en-US")

    const run = async () => {
      await wait(450)
      if (getApiKey()) {
        try {
          const replyLanguage = language === "zh" ? "Simplified Chinese" : "English"
          const endingPrompt = `You are ${getCompanionName()}, a warm romantic companion on a date at ${sceneText.title}.${buildPersonaClause()} The user is ending the date now. Write a gentle in-character farewell in exactly two short lines, separated by a single newline: the first acknowledges the moment, the second suggests meeting again. Do not use labels, numbers, bullets or quotation marks. Respond in ${replyLanguage}.`
          // Use a clean seed (like the opening) rather than the full history so a
          // history-shaped payload cannot make the farewell request fail.
          const seed = [{ isUser: true, text: "(The user is ending the date now; deliver the farewell in character.)" }]
          const raw = await getGeminiReply(seed, endingPrompt)
          const generated = raw
            .split(/\n+/)
            .map((line) => line.replace(/^[-\d.\s"“]+|["”]+$/g, "").trim())
            .filter(Boolean)
          if (generated.length) lines = generated
        } catch (error) {
          console.error("Ending generation failed, using the preset:", error)
        }
      }
      let working = [...messageList]
      for (let index = 0; index < lines.length; index++) {
        const id = `ending-${index}`
        working = [...working, { id, isUser: false, animate: true, text: lines[index] }]
        setMessageList(working)
        // Wait for the typed reveal and the spoken line when voice is enabled
        const spoken = showVoice ? speakAndWait(lines[index], voiceLang) : Promise.resolve()
        await Promise.all([awaitTyped(id), spoken])
        await wait(500)
      }
      // Linger on the last goodbye before leaving
      await wait(1300)
      const saved = saveDateRecord({
        id: currentRecordId,
        sceneId,
        title: sceneText.title,
        messages: working,
        narrativeIndex,
        turnCount: working.length,
        lastMessage: getMessageText(working.at(-1)),
        customBg: dateBg,
        bgm: dateBgm,
        bgmMood,
        status: "completed",
      })
      setCurrentRecordId(saved.id)
      // Keep a private polaroid memento: stable cover, a spoken line and the date
      const dateLabel = new Date().toLocaleDateString(
        language === "zh" ? "zh-CN" : "en-GB",
        { year: "numeric", month: "short", day: "numeric" }
      )
      const memento = saveMemento({
        recordId: saved.id,
        sceneId,
        title: sceneText.title,
        cover: defaultBg,
        line: pickMementoLine(working),
        dateLabel,
      })
      // Pop the new polaroid automatically instead of navigating away
      setMementoPopup(memento)
    }
    run()
  }

  const menuItems = [
    { key: "memory", label: t.chat.menu.memory, path: "/memory" },
    { key: "rules", label: t.chat.menu.rules, path: "/guidelines" },
    { key: "review", label: t.chat.menu.review, path: "/review" },
  ]

  const modeOptions = [
    { id: "chat", label: t.chat.modeChat },
    { id: "action", label: t.chat.modeAction },
  ]

  return (
    <div
      className="relative flex h-dvh flex-col overflow-hidden"
      style={
        dateBg
          ? {
              backgroundImage: `url("${dateBg}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }
          : undefined
      }
    >
      <header className="relative z-30 flex flex-shrink-0 items-center justify-between border-b border-pink-100 bg-white/80 px-4 py-3 backdrop-blur-lg">
        <button type="button" onClick={() => setShowExitPanel(true)} className="text-sm text-gray-600">
          {t.common.back}
        </button>
        <h1 className="text-sm font-semibold text-gray-900">{sceneText.title}</h1>
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowMenu(!showMenu)}
            className="flex h-9 w-9 items-center justify-center text-base text-gray-600"
            aria-label="More options"
          >
            ⋮
          </button>

          {showMenu && (
            <>
              {/* Tap outside closes the menu */}
              <div className="fixed inset-0 z-40" onClick={() => setShowMenu(false)} />
              <div className="absolute right-0 top-10 z-50 w-48 rounded-2xl bg-white p-2 shadow-lg">
                {menuItems.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => handleOpenSubPage(item.path)}
                    className="w-full rounded-lg px-3 py-2.5 text-left text-xs text-gray-700 active:bg-pink-50"
                  >
                    {item.label}
                  </button>
                ))}
                <div className="my-1 border-t border-pink-100" />
                <button
                  type="button"
                  onClick={() => {
                    setShowMenu(false)
                    setShowStylePanel(true)
                  }}
                  className="w-full rounded-lg px-3 py-2.5 text-left text-xs font-medium text-pink-600 active:bg-pink-50"
                >
                  {t.chat.menu.style}
                </button>
              </div>
            </>
          )}
        </div>
      </header>

      <div className="flex flex-shrink-0 justify-center px-4 pt-3">
        <div className="narrative-bar inline-block max-w-[88%] px-4 py-2.5 text-left text-[11px] italic leading-relaxed text-pink-700">
          {openingNarrative}
        </div>
      </div>

      <div className="flex flex-shrink-0 gap-2 px-4 pt-3">
        {modeOptions.map((mode) => (
          <button
            key={mode.id}
            type="button"
            onClick={() => setChatMode(mode.id)}
            className={`rounded-full px-4 py-1.5 text-xs ${
              chatMode === mode.id ? "bg-pink-500 text-white" : "bg-white text-gray-600"
            }`}
          >
            {mode.label}
          </button>
        ))}
      </div>

      <div ref={scrollRef} className="flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto p-4">
        {openingTyping && (
          <div className="flex w-full justify-start">
            <TypingBubble />
          </div>
        )}
        {messageList
          .filter((message) => !(openingTyping && message.id === "opening"))
          .map((message) =>
          message.isUser && message.userAction ? (
            <div key={message.id} className="flex w-full flex-col items-end gap-1.5">
              <p className="max-w-[85%] text-right text-[11px] italic text-pink-500">
                {message.userAction}
              </p>
              <div className="liquid-bubble-self max-w-[75%] px-4 py-2.5 text-sm text-white">
                <span className="break-words">{message.text}</span>
              </div>
            </div>
          ) : message.isAction ? (
            <div key={message.id} className="flex w-full flex-col gap-2">
              {(message.narrative || message.text) && (
                <div className="narrative-bar w-full px-3 py-2 text-center text-[11px] italic text-pink-700">
                  {message.narrative || message.text}
                </div>
              )}
              {message.dialogue && (
                <div className="flex w-full justify-start">
                  <div className="liquid-bubble-other flex max-w-[75%] items-start gap-1.5 px-4 py-2.5 text-sm text-gray-800">
                    {showVoice && <SpeakerButton onClick={() => handleSpeak(message.dialogue)} />}
                    <TypewriterText
                      text={message.dialogue}
                      animate={message.animate}
                      onTick={followScroll}
                      onDone={() => handleLineDone(message)}
                    />
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div
              key={message.id}
              className={`flex w-full ${message.isUser ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`flex max-w-[75%] items-start gap-1.5 px-4 py-2.5 text-sm ${
                  message.isUser
                    ? "liquid-bubble-self text-white"
                    : "liquid-bubble-other text-gray-800"
                }`}
              >
                {!message.isUser && showVoice && (
                  <SpeakerButton onClick={() => handleSpeak(message.text)} />
                )}
                {message.isUser ? (
                  <span className="min-w-0 break-words">{message.text}</span>
                ) : (
                  <TypewriterText
                    text={message.text}
                    animate={message.animate}
                    onTick={followScroll}
                    onDone={() => handleLineDone(message)}
                  />
                )}
              </div>
            </div>
          )
        )}

        {narrativeIndex > 0 && narrativeIndex <= sceneText.narrativeStages.length && (
          <div className="narrative-bar my-2 w-full px-3 py-2 text-center text-[11px] italic text-pink-700">
            {sceneText.narrativeStages[narrativeIndex - 1]}
          </div>
        )}

        {isReplying && !isEnding && (
          <div className="flex w-full justify-start">
            <TypingBubble />
          </div>
        )}
      </div>

      <div className="flex-shrink-0 border-t border-pink-100 bg-white/70 backdrop-blur-xl">
        {apiError && (
          <div className="bg-amber-50 px-4 py-1.5 text-center text-[10px] text-amber-700">
            <div>{t.chat.apiFallback}</div>
            {apiErrorDetail && <div className="mt-0.5 font-semibold">{apiErrorDetail}</div>}
          </div>
        )}
        <div className="p-3">
          <div className="mb-2 flex gap-2">
            {[
              { id: "say", label: t.chat.composer.say },
              { id: "both", label: t.chat.composer.sayAction },
            ].map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setInputMode(option.id)}
                className={`rounded-full px-3 py-1 text-[11px] ${
                  inputMode === option.id
                    ? "bg-pink-500 text-white"
                    : "bg-pink-50 text-gray-600"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>
          {inputMode === "both" && (
            <input
              type="text"
              value={actionValue}
              onChange={(e) => setActionValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t.chat.composer.actionPlaceholder}
              className="liquid-input mb-2 w-full px-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
          )}
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t.chat.inputPlaceholder}
              className="liquid-input flex-1 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-pink-200"
            />
            <button
              type="button"
              onClick={handleSend}
              disabled={isEnding || isReplying}
              className="liquid-button-primary flex h-11 w-11 items-center justify-center text-white disabled:opacity-50"
              aria-label={t.chat.send}
            >
              {t.chat.send.charAt(0)}
            </button>
          </div>
        </div>
      </div>

      {/* Exit sheet */}
      {showExitPanel && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-black/40"
          onClick={() => setShowExitPanel(false)}
        >
          <div className="w-full rounded-t-2xl bg-white p-4" onClick={(e) => e.stopPropagation()}>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handlePause}
                className="w-full rounded-xl bg-gray-100 px-4 py-3 text-sm text-gray-800"
              >
                {t.chat.actions.pause}
              </button>
              <button
                type="button"
                onClick={handleNaturalEnd}
                className="w-full rounded-xl bg-pink-100 px-3 py-3 text-sm text-pink-800"
              >
                {t.chat.actions.end}
              </button>
              <button
                type="button"
                onClick={() => setShowExitPanel(false)}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-600"
              >
                {t.chat.actions.keep}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Style sheet */}
      {showStylePanel && (
        <div
          className="fixed inset-0 z-50 flex items-end"
          onClick={() => setShowStylePanel(false)}
        >
          <div className="absolute inset-0 bg-black/30" />
          <div
            className="relative w-full rounded-t-3xl bg-white p-5 pb-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-gray-200" />
            <h3 className="mb-4 text-base font-semibold text-gray-800">{t.chat.menu.style}</h3>

            <label className="mb-2 block text-sm font-medium text-gray-700">
              {t.chat.stylePanel.currentBg}
            </label>
            <label className="flex h-28 w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed border-pink-200">
              {dateBg ? (
                <img src={dateBg} className="h-full w-full object-cover" alt="" />
              ) : (
                <span className="text-sm text-pink-500">{t.chat.stylePanel.uploadBg}</span>
              )}
              <input type="file" accept="image/*" onChange={handleBackgroundUpload} />
            </label>
            <button
              type="button"
              onClick={() => setDateBg(defaultBg)}
              className="mt-2 mb-4 w-full rounded-full border border-pink-200 py-2 text-sm text-pink-600"
            >
              {t.chat.stylePanel.resetBg}
            </button>

            <label className="mb-2 block text-sm font-medium text-gray-700">
              {t.chat.stylePanel.bgm}
            </label>
            <div className="mb-2 flex flex-wrap gap-1.5">
              {Object.keys(sceneMoods).map((key) => {
                const mood = sceneMoods[key]
                return (
                  <button
                    key={mood}
                    type="button"
                    onClick={() => handleSelectMood(mood)}
                    className={`rounded-full px-2.5 py-1 text-[10px] ${
                      bgmMood === mood
                        ? "bg-pink-500 text-white"
                        : "bg-pink-50 text-gray-600"
                    }`}
                  >
                    {t.chat.stylePanel.moods[mood]}
                  </button>
                )
              })}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleBgmOff}
                className={`flex-1 rounded-lg py-2 text-sm ${
                  !dateBgm ? "bg-pink-500 text-white" : "bg-pink-50 text-gray-600"
                }`}
              >
                {t.chat.stylePanel.bgmOff}
              </button>
              <button
                type="button"
                onClick={handleBgmOn}
                className={`flex-1 rounded-lg py-2 text-sm ${
                  dateBgm ? "bg-pink-500 text-white" : "bg-pink-50 text-gray-600"
                }`}
              >
                {t.chat.stylePanel.bgmOn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Centre toast */}
      {toast && (
        <div className="fixed bottom-24 left-1/2 z-[60] -translate-x-1/2 whitespace-nowrap rounded-full bg-gray-900/90 px-4 py-2 text-xs text-white">
          {toast}
        </div>
      )}

      {/* Automatic polaroid popup after a natural end */}
      {mementoPopup && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 p-6">
          <div className="w-72 rounded-2xl bg-white p-5 shadow-xl">
            <div className="rounded-sm bg-white">
              <img
                src={mementoPopup.cover}
                alt=""
                className="h-52 w-full rounded-sm object-cover"
              />
              {mementoPopup.line && (
                <p className="mt-2 px-1 text-center text-xs italic leading-relaxed text-gray-700">
                  {mementoPopup.line}
                </p>
              )}
              <p className="mt-1 text-center text-[10px] text-gray-400">
                {mementoPopup.dateLabel}
              </p>
            </div>
            <div className="mt-4 flex gap-3">
              <button
                type="button"
                onClick={() => {
                  setMementoPopup(null)
                  navigate("/records")
                }}
                className="flex-1 rounded-xl border border-gray-200 px-3 py-2.5 text-sm text-gray-600"
              >
                {t.mementos.hintLater}
              </button>
              <button
                type="button"
                onClick={() => {
                  setMementoPopup(null)
                  navigate("/mementos", { replace: true })
                }}
                className="liquid-button-primary flex-1 px-3 py-2.5 text-sm text-white"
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

export default DateChat
