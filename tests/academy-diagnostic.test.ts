import test from 'node:test'
import assert from 'node:assert/strict'
import { diagnosticQuestions, scoreDiagnostic, validateDiagnosticBank } from '../academy/diagnostic.ts'

test('diagnostic bank has unique IDs, skill tags, valid keys and complete localization', () => {
  assert.deepEqual(validateDiagnosticBank(), [])
})

test('each track has five original questions with all three language variants', () => {
  for (const track of ['ielts', 'sat', 'math'] as const) {
    assert.equal(diagnosticQuestions[track].length, 5)
    for (const question of diagnosticQuestions[track]) {
      for (const language of ['uz', 'en', 'ru'] as const) {
        assert.ok(question.prompt[language].length > 0)
        assert.ok(question.explanation[language].length > 0)
      }
    }
  }
})

test('diagnostic scoring recommends a foundation start for zero or one correct answer', () => {
  for (const track of ['ielts', 'sat', 'math'] as const) {
    const questions = diagnosticQuestions[track]
    const wrong = questions.map(question => (question.answer + 1) % question.options.uz.length)
    assert.equal(scoreDiagnostic(track, wrong).level, 'foundation')
    assert.equal(scoreDiagnostic(track, questions.map((question, index) => index === 0 ? question.answer : wrong[index])).recommendedLessonIndex, 0)
  }
})

test('diagnostic scoring recommends a developing start for two or three correct answers', () => {
  for (const track of ['ielts', 'sat', 'math'] as const) {
    const questions = diagnosticQuestions[track]
    const wrong = questions.map(question => (question.answer + 1) % question.options.uz.length)
    const twoCorrect = questions.map((question, index) => index < 2 ? question.answer : wrong[index])
    const threeCorrect = questions.map((question, index) => index < 3 ? question.answer : wrong[index])
    assert.equal(scoreDiagnostic(track, twoCorrect).level, 'developing')
    assert.equal(scoreDiagnostic(track, threeCorrect).recommendedLessonIndex, 1)
  }
})

test('diagnostic scoring recommends a stronger starting point for four or five correct answers', () => {
  for (const track of ['ielts', 'sat', 'math'] as const) {
    const questions = diagnosticQuestions[track]
    const wrong = questions.map(question => (question.answer + 1) % question.options.uz.length)
    const fourCorrect = questions.map((question, index) => index < 4 ? question.answer : wrong[index])
    assert.equal(scoreDiagnostic(track, fourCorrect).level, 'strong-foundation')
    assert.equal(scoreDiagnostic(track, questions.map(question => question.answer)).recommendedLessonIndex, 2)
  }
})

test('diagnostic scoring works with each track answer key', () => {
  for (const track of ['ielts', 'sat', 'math'] as const) {
    const answers = diagnosticQuestions[track].map(question => question.answer)
    assert.equal(scoreDiagnostic(track, answers).correct, 5)
  }
})
