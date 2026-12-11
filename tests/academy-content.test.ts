import test from 'node:test'
import assert from 'node:assert/strict'
import { academyLessons, scoreAcademyAnswers, validateAcademyLessons } from '../AcademyPractice.tsx'

test('all Academy starter lessons have complete localized content and valid answer keys', () => {
  assert.deepEqual(validateAcademyLessons(), [])
})

test('each track has three questions in Uzbek, English and Russian', () => {
  for (const track of ['ielts', 'sat', 'math'] as const) {
    for (const language of ['uz', 'en', 'ru'] as const) {
      assert.equal(academyLessons[track].questions[language].length, 3)
    }
  }
})

test('answer scoring returns the expected totals for every track and language', () => {
  for (const track of ['ielts', 'sat', 'math'] as const) {
    for (const language of ['uz', 'en', 'ru'] as const) {
      const questions = academyLessons[track].questions[language]
      assert.equal(scoreAcademyAnswers(track, language, questions.map(question => question.answer)), 3)
      assert.equal(scoreAcademyAnswers(track, language, questions.map(question => (question.answer + 1) % question.options.length)), 0)
    }
  }
})

test('partial answers are scored without counting unanswered questions', () => {
  assert.equal(scoreAcademyAnswers('math', 'uz', [1]), 1)
  assert.equal(scoreAcademyAnswers('math', 'uz', []), 0)
})
