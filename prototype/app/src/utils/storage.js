// Local storage helpers
const STORAGE_KEYS = {
  dateRecords: "date_records",
  favourites: "favourite_scenes",
  customScenes: "custom_scenes",
  characters: "custom_characters",
}

// Read a stored array
function readArray(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || []
  } catch {
    return []
  }
}

// Write an array
function writeArray(key, data) {
  localStorage.setItem(key, JSON.stringify(data))
}

// Generate an id
function generateId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

// Save or update a date record
export function saveDateRecord(record) {
  const records = readArray(STORAGE_KEYS.dateRecords)
  const existingIndex = records.findIndex((item) => item.id === record.id)
  const recordId = record.id || generateId("date")
  const newRecord = {
    ...record,
    id: recordId,
    updatedAt: new Date().toISOString(),
  }

  if (existingIndex >= 0) {
    records[existingIndex] = newRecord
  } else {
    records.unshift(newRecord)
  }

  writeArray(STORAGE_KEYS.dateRecords, records)
  return newRecord
}

// Get all saved date records
export function getDateRecords() {
  return readArray(STORAGE_KEYS.dateRecords)
}

// Get a record by id
export function getDateRecordById(recordId) {
  const records = readArray(STORAGE_KEYS.dateRecords)
  return records.find((item) => item.id === recordId) || null
}

// Delete a date record
export function deleteDateRecord(recordId) {
  const records = readArray(STORAGE_KEYS.dateRecords).filter((item) => item.id !== recordId)
  writeArray(STORAGE_KEYS.dateRecords, records)
}

// Toggle favourite status for a scene
export function toggleFavourite(sceneId) {
  const favourites = readArray(STORAGE_KEYS.favourites)
  const isFav = favourites.includes(sceneId)

  const updated = isFav
    ? favourites.filter((id) => id !== sceneId)
    : [...favourites, sceneId]

  writeArray(STORAGE_KEYS.favourites, updated)
  return !isFav
}

// Get list of favourite scene IDs
export function getFavourites() {
  return readArray(STORAGE_KEYS.favourites)
}

// Save or update a custom scene
export function saveCustomScene(scene) {
  const scenes = readArray(STORAGE_KEYS.customScenes)
  const existingIndex = scenes.findIndex((item) => item.id === scene.id)

  if (existingIndex >= 0) {
    scenes[existingIndex] = { ...scenes[existingIndex], ...scene }
    writeArray(STORAGE_KEYS.customScenes, scenes)
    return scenes[existingIndex]
  }

  const newScene = { ...scene, id: generateId("scene") }
  scenes.unshift(newScene)
  writeArray(STORAGE_KEYS.customScenes, scenes)
  return newScene
}

// Get all custom scenes
export function getCustomScenes() {
  return readArray(STORAGE_KEYS.customScenes)
}

// Delete custom scene
export function deleteCustomScene(sceneId) {
  const scenes = readArray(STORAGE_KEYS.customScenes).filter((item) => item.id !== sceneId)
  writeArray(STORAGE_KEYS.customScenes, scenes)
}

// Save or update a custom character
export function saveCustomCharacter(character) {
  const characters = readArray(STORAGE_KEYS.characters)
  const existingIndex = characters.findIndex((item) => item.id === character.id)

  if (existingIndex >= 0) {
    characters[existingIndex] = { ...characters[existingIndex], ...character }
    writeArray(STORAGE_KEYS.characters, characters)
    return characters[existingIndex]
  }

  const newCharacter = { ...character, id: generateId("character") }
  characters.unshift(newCharacter)
  writeArray(STORAGE_KEYS.characters, characters)
  return newCharacter
}

// Get all custom characters
export function getCustomCharacters() {
  return readArray(STORAGE_KEYS.characters)
}

// Delete custom character
export function deleteCustomCharacter(characterId) {
  const characters = readArray(STORAGE_KEYS.characters).filter((item) => item.id !== characterId)
  writeArray(STORAGE_KEYS.characters, characters)
}

// Player profile: a single local name, no account or password
const PROFILE_KEY = "player_profile"

export function getPlayerName() {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_KEY))?.name || ""
  } catch {
    return ""
  }
}

export function savePlayerName(name) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify({ name: name.trim() }))
}

// Per-character private memory notes, fully local and user-controlled
const MEMORY_NOTES_KEY = "character_memories"

function readMemoryMap() {
  try {
    return JSON.parse(localStorage.getItem(MEMORY_NOTES_KEY)) || {}
  } catch {
    return {}
  }
}

function writeMemoryMap(map) {
  localStorage.setItem(MEMORY_NOTES_KEY, JSON.stringify(map))
}

// State for one character: enabled flag (on unless explicitly off) and notes
export function getMemoryState(characterId) {
  const entry = readMemoryMap()[characterId]
  return {
    enabled: entry?.enabled !== false,
    notes: entry?.notes || [],
  }
}

export function addMemoryNote(characterId, text) {
  const map = readMemoryMap()
  const entry = map[characterId] || { enabled: true, notes: [] }
  const note = { id: generateId("mem"), text: text.trim(), createdAt: new Date().toISOString() }
  entry.notes = [...entry.notes, note]
  map[characterId] = entry
  writeMemoryMap(map)
  return note
}

export function updateMemoryNote(characterId, noteId, text) {
  const map = readMemoryMap()
  const entry = map[characterId]
  if (!entry) return
  entry.notes = entry.notes.map((note) =>
    note.id === noteId ? { ...note, text: text.trim() } : note
  )
  writeMemoryMap(map)
}

export function deleteMemoryNote(characterId, noteId) {
  const map = readMemoryMap()
  const entry = map[characterId]
  if (!entry) return
  entry.notes = entry.notes.filter((note) => note.id !== noteId)
  writeMemoryMap(map)
}

export function setMemoryEnabled(characterId, enabled) {
  const map = readMemoryMap()
  const entry = map[characterId] || { notes: [] }
  entry.enabled = enabled
  map[characterId] = entry
  writeMemoryMap(map)
}

// Polaroid mementos kept after a date, fully local and private
const MEMENTOS_KEY = "mementos"

export function saveMemento(memento) {
  const mementos = readArray(MEMENTOS_KEY)
  const saved = { ...memento, id: memento.id || generateId("memento"), createdAt: new Date().toISOString() }
  mementos.unshift(saved)
  writeArray(MEMENTOS_KEY, mementos)
  return saved
}

export function getMementos() {
  return readArray(MEMENTOS_KEY)
}

export function deleteMemento(mementoId) {
  const mementos = readArray(MEMENTOS_KEY).filter((memento) => memento.id !== mementoId)
  writeArray(MEMENTOS_KEY, mementos)
}

// Toggle the private cherish flag on a specific date record
export function toggleCherishRecord(recordId) {
  const records = readArray(STORAGE_KEYS.dateRecords)
  const record = records.find((item) => item.id === recordId)
  if (!record) return
  record.cherished = !record.cherished
  writeArray(STORAGE_KEYS.dateRecords, records)
}
