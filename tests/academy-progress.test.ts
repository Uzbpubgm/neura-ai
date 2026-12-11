import test from 'node:test'
import assert from 'node:assert/strict'
import { readAcademySummary, readSavedProgress, saveAcademyProgress, type StorageLike } from '../academy/progress.ts'

function memoryStorage(): StorageLike {
  const values = new Map<string, string>()
  return {
    getItem(key) { return values.get(key) ?? null },
    setItem(key, value) { values.set(key, value) },
  }
}

test('progress is saved and isolated by Telegram profile, track and lesson', () => {
  const storage = memoryStorage()
  const attempt = { answers: [0, 1], index: 1, complete: false, bestScore: 2, updatedAt: new Date().toISOString() }
  assert.equal(saveAcademyProgress(1001, 'ielts', 0, attempt, storage), true)
  assert.deepEqual(readSavedProgress(1001, 'ielts', 0, storage), attempt)
  assert.equal(readSavedProgress(2002, 'ielts', 0, storage), null)
  assert.equal(readSavedProgress(1001, 'sat', 0, storage), null)
  assert.equal(readSavedProgress(1001, 'ielts', 1, storage), null)
})

test('course summary aggregates lesson best scores and completed lessons', () => {
  const storage = memoryStorage()
  const timestamp = new Date().toISOString()
  const first = { answers: [0, 1, 2, 2, 1], index: 4, complete: true, bestScore: 4, updatedAt: timestamp }
  const second = { answers: [0, 0, 0], index: 2, complete: true, bestScore: 2, updatedAt: timestamp }
  assert.equal(saveAcademyProgress(3003, 'ielts', 0, first, storage), true)
  assert.equal(saveAcademyProgress(3003, 'ielts', 1, second, storage), true)
  const summary = readAcademySummary(3003, storage)
  assert.equal(summary.ielts.bestScore, 6)
  assert.equal(summary.ielts.total, 14)
  assert.equal(summary.ielts.completedLessons, 2)
  assert.equal(summary.math.completedLessons, 0)
})

test('invalid progress cannot be written or restored', () => {
  const storage = memoryStorage()
  const invalid = { answers: [99], index: 0, complete: false, bestScore: 1, updatedAt: new Date().toISOString() }
  assert.equal(saveAcademyProgress(4004, 'math', 0, invalid, storage), false)
  assert.equal(readSavedProgress(4004, 'math', 0, storage), null)
})

test('missing profile and unavailable storage are handled safely', () => {
  assert.equal(saveAcademyProgress(null, 'math', 0, { answers: [], index: 0, complete: false, bestScore: 0, updatedAt: new Date().toISOString() }, null), false)
  assert.equal(readSavedProgress(null, 'math', 0, null), null)
  assert.equal(readAcademySummary(null, null).math.total, 14)
})


test('storage read and write exceptions are handled without crashing the Academy', () => {
  const blockedStorage: StorageLike = {
    getItem() { throw new Error('Storage access denied') },
    setItem() { throw new Error('Storage quota exceeded') },
  }
  const attempt = { answers: [0], index: 0, complete: false, bestScore: 1, updatedAt: new Date().toISOString() }
  assert.equal(readSavedProgress(5005, 'ielts', 0, blockedStorage), null)
  assert.equal(saveAcademyProgress(5005, 'ielts', 0, attempt, blockedStorage), false)
  assert.equal(readAcademySummary(5005, blockedStorage).ielts.completedLessons, 0)
})
