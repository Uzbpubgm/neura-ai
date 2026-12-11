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
  assert.deepEqual(scoreDiagnostic('math', [0, 0, 0, 0, 0]), {
    correct: 0, total: 5, percentage: 0, level: 'foundation', recommendedLessonIndex: 0,
  })
  assert.equal(scoreDiagnostic('ielts', [1, 0, 0, 0, 0]).level, 'foundation')
})

test('diagnostic scoring recommends a developing start for two or three correct answers', () => {
  assert.equal(scoreDiagnostic('sat', [1, 1, 0, 0, 0]).level, 'developing')
  assert.equal(scoreDiagnostic('sat', [1, 1, 1, 0, 0]).recommendedLessonIndex, 1)
})

test('diagnostic scoring recommends a stronger starting point for four or five correct answers', () => {
  assert.equal(scoreDiagnostic('math', [1, 1, 1, 1, 0]).level, 'strong-foundation')
  assert.equal(scoreDiagnostic('math', [1, 1, 1, 1, 1]).recommendedLessonIndex, 2)
})

test('diagnostic scoring works with each track answer key', () => {
  for (const track of ['ielts', 'sat', 'math'] as const) {
    const answers = diagnosticQuestions[track].map(question => question.answer)
    assert.equal(scoreDiagnostic(track, answers).correct, 5)
  }
})
