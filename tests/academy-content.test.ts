import test from 'node:test'
import assert from 'node:assert/strict'
import { academyLessons, getAcademyLessons, isValidSavedProgress, scoreAcademyAnswers, validateAcademyLessons } from '../academy/content.ts'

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
  assert.equal(isValidSavedProgress('ielts', 0, partial), true)
  assert.equal(isValidSavedProgress('math', 0, complete), true)
})

test('saved progress rejects invalid answer keys, indexes and inconsistent completion flags', () => {
  const base = { answers: [0], index: 0, complete: false, bestScore: 1, updatedAt: new Date().toISOString() }
  assert.equal(isValidSavedProgress('ielts', 0, { ...base, answers: [99] }), false)
  assert.equal(isValidSavedProgress('ielts', 0, { ...base, index: 99 }), false)
  assert.equal(isValidSavedProgress('ielts', 0, { ...base, bestScore: 99 }), false)
  assert.equal(isValidSavedProgress('ielts', 0, { ...base, complete: true }), false)
  assert.equal(isValidSavedProgress('ielts', 0, { ...base, updatedAt: 'not-a-date' }), false)
})

test('every track includes four fully localized starter lessons', () => {
  for (const track of ['ielts', 'sat', 'math'] as const) {
    const lessons = getAcademyLessons(track)
    assert.equal(lessons.length, 4)
    for (const lesson of lessons) {
      for (const language of ['uz', 'en', 'ru'] as const) {
        assert.ok(lesson.title[language].length > 0)
        assert.ok(lesson.questions[language].length >= 3)
      }
    }
  }
})

test('second-lesson scoring uses the selected lesson answer key', () => {
  for (const track of ['ielts', 'sat', 'math'] as const) {
    for (const language of ['uz', 'en', 'ru'] as const) {
      const questions = getAcademyLessons(track)[1].questions[language]
      assert.equal(scoreAcademyAnswers(track, language, questions.map(question => question.answer), 1), questions.length)
    }
  }
})

test('third-lesson scoring uses the correct answer key for each track and language', () => {
  for (const track of ['ielts', 'sat', 'math'] as const) {
    for (const language of ['uz', 'en', 'ru'] as const) {
      const questions = getAcademyLessons(track)[2].questions[language]
      assert.equal(scoreAcademyAnswers(track, language, questions.map(question => question.answer), 2), questions.length)
    }
  }
})


test('fourth-lesson scoring uses the correct answer key for each track and language', () => {
  for (const track of ['ielts', 'sat', 'math'] as const) {
    for (const language of ['uz', 'en', 'ru'] as const) {
      const questions = getAcademyLessons(track)[3].questions[language]
      assert.equal(scoreAcademyAnswers(track, language, questions.map(question => question.answer), 3), questions.length)
    }
  }
})
