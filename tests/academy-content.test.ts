import test from 'node:test'
import assert from 'node:assert/strict'
import { academyLessons, isValidSavedProgress, scoreAcademyAnswers, validateAcademyLessons } from '../academy/content.ts'

test('all Academy starter lessons have complete localized content and valid answer keys', () => {
  assert.deepEqual(validateAcademyLessons(), [])
})

test('each track has five questions in Uzbek, English and Russian', () => {
  for (const track of ['ielts', 'sat', 'math'] as const) {
    for (const language of ['uz', 'en', 'ru'] as const) {
      assert.equal(academyLessons[track].questions[language].length, 5)
    }
  }
})

test('answer scoring returns the expected totals for every track and language', () => {
  for (const track of ['ielts', 'sat', 'math'] as const) {
    for (const language of ['uz', 'en', 'ru'] as const) {
      const questions = academyLessons[track].questions[language]
      assert.equal(scoreAcademyAnswers(track, language, questions.map(question => question.answer)), 5)
      assert.equal(scoreAcademyAnswers(track, language, questions.map(question => (question.answer + 1) % question.options.length)), 0)
    }
  }
})

test('partial answers are scored without counting unanswered questions', () => {
  assert.equal(scoreAcademyAnswers('math', 'uz', [1]), 1)
  assert.equal(scoreAcademyAnswers('math', 'uz', []), 0)
})

test('saved progress accepts valid partial and completed attempts', () => {
  const partial = { answers: [0, 1], index: 1, complete: false, bestScore: 2, updatedAt: new Date().toISOString() }
  const complete = { answers: [0, 1, 2, 2, 1], index: 4, complete: true, bestScore: 5, updatedAt: new Date().toISOString() }
  assert.equal(isValidSavedProgress('ielts', partial), true)
  assert.equal(isValidSavedProgress('math', complete), true)
})

test('saved progress rejects invalid answer keys, indexes and inconsistent completion flags', () => {
  const base = { answers: [0], index: 0, complete: false, bestScore: 1, updatedAt: new Date().toISOString() }
  assert.equal(isValidSavedProgress('ielts', { ...base, answers: [99] }), false)
  assert.equal(isValidSavedProgress('ielts', { ...base, index: 99 }), false)
  assert.equal(isValidSavedProgress('ielts', { ...base, bestScore: 99 }), false)
  assert.equal(isValidSavedProgress('ielts', { ...base, complete: true }), false)
  assert.equal(isValidSavedProgress('ielts', { ...base, updatedAt: 'not-a-date' }), false)
})
