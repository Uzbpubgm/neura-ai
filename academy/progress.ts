import { getAcademyLessons, isValidSavedProgress, type SavedProgress, type TrackId } from './content.ts'

export type StorageLike = Pick<Storage, 'getItem' | 'setItem'>

function browserStorage(): StorageLike | null {
  try {
    return typeof localStorage === 'undefined' ? null : localStorage
  } catch {
    // Accessing localStorage itself can throw in restricted browser contexts.
    return null
  }
}

function storageKey(userId: number, track: TrackId, lessonIndex: number) {
  return 'neura:academy:v1:' + userId + ':' + track + ':' + lessonIndex
}

export function readSavedProgress(userId: number | null, track: TrackId, lessonIndex = 0, storage = browserStorage()): SavedProgress | null {
  if (!userId || !storage) return null
  try {
    const raw = storage.getItem(storageKey(userId, track, lessonIndex))
    if (!raw) return null
    const value: unknown = JSON.parse(raw)
    return isValidSavedProgress(track, lessonIndex, value) ? value : null
  } catch {
    return null
  }
}

export function saveAcademyProgress(userId: number | null, track: TrackId, lessonIndex: number, value: SavedProgress, storage = browserStorage()): boolean {
  if (!userId || !storage || !isValidSavedProgress(track, lessonIndex, value)) return false
  try {
    storage.setItem(storageKey(userId, track, lessonIndex), JSON.stringify(value))
    return true
  } catch {
    return false
  }
}

export function readAcademySummary(userId: number | null, storage = browserStorage()): Record<TrackId, { bestScore: number; total: number; completedLessons: number; updatedAt: string | null }> {
  const result = {
    ielts: { bestScore: 0, total: 0, completedLessons: 0, updatedAt: null as string | null },
    sat: { bestScore: 0, total: 0, completedLessons: 0, updatedAt: null as string | null },
    math: { bestScore: 0, total: 0, completedLessons: 0, updatedAt: null as string | null },
  }
  for (const track of ['ielts', 'sat', 'math'] as TrackId[]) {
    const lessons = getAcademyLessons(track)
    result[track].total = lessons.reduce((total, lesson) => total + lesson.questions.uz.length, 0)
    if (!userId || !storage) continue
    lessons.forEach((_, lessonIndex) => {
      const saved = readSavedProgress(userId, track, lessonIndex, storage)
      if (!saved) return
      result[track].bestScore += saved.bestScore
      if (saved.complete) result[track].completedLessons += 1
      if (!result[track].updatedAt || saved.updatedAt > result[track].updatedAt) result[track].updatedAt = saved.updatedAt
    })
  }
  return result
}
