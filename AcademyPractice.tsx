import { useState } from 'react'
import { academyLessons, scoreAcademyAnswers, type Language, type TrackId, type SavedProgress } from './academy/content'

function storageKey(userId: number, track: TrackId) {
  return 'neura:academy:v1:' + userId + ':' + track
}
export function readSavedProgress(userId: number | null, track: TrackId): SavedProgress | null {
  if (!userId || typeof localStorage === 'undefined') return null
  try {
    const raw = localStorage.getItem(storageKey(userId, track))
    if (!raw) return null
    const value = JSON.parse(raw) as SavedProgress
    const questionCount = academyLessons[track].questions.uz.length
    if (!Array.isArray(value.answers) || value.answers.length > questionCount ||
      value.answers.some((answer, index) => !Number.isInteger(answer) || answer < 0 || answer >= academyLessons[track].questions.uz[index]?.options.length) ||
      !Number.isInteger(value.index) || value.index < 0 || value.index >= questionCount ||
      !Number.isInteger(value.bestScore) || value.bestScore < 0 || value.bestScore > questionCount ||
      typeof value.complete !== 'boolean' || typeof value.updatedAt !== 'string') return null
    return value
  } catch { return null }
}
function saveProgress(userId: number | null, track: TrackId, value: SavedProgress) {
  if (!userId || typeof localStorage === 'undefined') return
  try { localStorage.setItem(storageKey(userId, track), JSON.stringify(value)) } catch { /* storage may be disabled or full */ }
}
export function readAcademySummary(userId: number | null): Record<TrackId, { bestScore: number; total: number; updatedAt: string | null }> {
  const result = {
    ielts: { bestScore: 0, total: academyLessons.ielts.questions.uz.length, updatedAt: null as string | null },
    sat: { bestScore: 0, total: academyLessons.sat.questions.uz.length, updatedAt: null as string | null },
    math: { bestScore: 0, total: academyLessons.math.questions.uz.length, updatedAt: null as string | null },
  }
  if (!userId) return result
  for (const track of ['ielts', 'sat', 'math'] as TrackId[]) {
    const saved = readSavedProgress(userId, track)
    if (saved) { result[track].bestScore = Math.max(0, Math.min(result[track].total, saved.bestScore)); result[track].updatedAt = saved.updatedAt }
  }
  return result
}

const ui = {
  uz: { goal: 'Dars maqsadi', check: 'Bilimingni tekshir', correct: 'To‘g‘ri!', wrong: 'Hali emas. To‘g‘ri javob:', next: 'Keyingi savol →', finish: 'Yakunlash', score: 'Natija', done: 'Dars yakunlandi', retry: 'Qayta ishlash', close: 'Bo‘limga qaytish', session: 'Natija shu Telegram profilingiz uchun ushbu qurilmada saqlanadi.' },
  en: { goal: 'Lesson objective', check: 'Check your understanding', correct: 'Correct!', wrong: 'Not quite. Correct answer:', next: 'Next question →', finish: 'Finish', score: 'Score', done: 'Lesson completed', retry: 'Try again', close: 'Back to course', session: 'Progress is saved on this device for this Telegram profile.' },
  ru: { goal: 'Цель урока', check: 'Проверь понимание', correct: 'Верно!', wrong: 'Не совсем. Правильный ответ:', next: 'Следующий вопрос →', finish: 'Завершить', score: 'Результат', done: 'Урок завершён', retry: 'Повторить', close: 'Назад к курсу', session: 'Прогресс сохранён на этом устройстве для этого профиля Telegram.' },
}

export function AcademyPractice({ track, language, userId, onClose, onProgressSaved }: { track: TrackId; language: Language; userId: number | null; onClose: () => void; onProgressSaved: () => void }) {
  const lesson = academyLessons[track]
  const questions = lesson.questions[language]
  const labels = ui[language]
  const initial = readSavedProgress(userId, track)
  const [index, setIndex] = useState(() => initial?.index ?? 0)
  const [answers, setAnswers] = useState<number[]>(() => initial?.answers ?? [])
  const [complete, setComplete] = useState(() => initial?.complete ?? false)
  const [bestScore, setBestScore] = useState(() => initial?.bestScore ?? 0)
  const current = questions[Math.min(index, questions.length - 1)]
  const selected = answers[index]
  const score = scoreAcademyAnswers(track, language, answers)
  const persist = (nextAnswers: number[], nextIndex: number, nextComplete: boolean, nextBest: number) => {
    saveProgress(userId, track, { answers: nextAnswers, index: nextIndex, complete: nextComplete, bestScore: nextBest, updatedAt: new Date().toISOString() })
    onProgressSaved()
  }
  const selectAnswer = (answer: number) => {
    if (selected !== undefined) return
    const nextAnswers = [...answers.slice(0, index), answer, ...answers.slice(index + 1)]
    const nextScore = scoreAcademyAnswers(track, language, nextAnswers)
    const nextBest = Math.max(bestScore, nextScore)
    setAnswers(nextAnswers)
    setBestScore(nextBest)
    persist(nextAnswers, index, false, nextBest)
  }
  const next = () => {
    if (selected === undefined) return
    if (index < questions.length - 1) {
      const nextIndex = index + 1
      setIndex(nextIndex)
      persist(answers, nextIndex, false, bestScore)
    } else {
      const finalBest = Math.max(bestScore, score)
      setBestScore(finalBest)
      setComplete(true)
      persist(answers, index, true, finalBest)
    }
  }
  const restart = () => {
    setIndex(0); setAnswers([]); setComplete(false)
    persist([], 0, false, bestScore)
  }

  return (
    <section className="space-y-4 rounded-2xl border border-cyan-300/20 bg-white/[.04] p-4">
      <div className="flex items-center justify-between gap-3">
        <div><p className="text-[10px] font-bold uppercase tracking-wider text-cyan-200">NEURA · LEARN</p><h2 className="mt-1 text-base font-bold">{lesson.title[language]}</h2></div>
        <span className="rounded-full bg-white/10 px-2 py-1 text-[10px] text-white/70">{complete ? questions.length : index + 1}/{questions.length}</span>
      </div>
      {!complete ? (
        <>
          <div className="rounded-xl bg-black/20 p-3">
            <p className="text-xs font-semibold text-cyan-100">{labels.goal}</p>
            <p className="mt-1 text-xs leading-5 text-white/70">{lesson.objective[language]}</p>
            <p className="mt-3 text-xs leading-5 text-white/75">{lesson.explanation[language]}</p>
            <p className="mt-2 rounded-lg border border-white/10 bg-white/[.04] p-2 text-xs text-white/80">{lesson.example[language]}</p>
          </div>
          <div>
            <p className="mb-3 text-xs font-bold">{labels.check}</p>
            <p className="mb-3 text-sm font-semibold leading-6">{current.prompt}</p>
            <div className="space-y-2">
              {current.options.map((option, optionIndex) => {
                const isCorrect = optionIndex === current.answer
                const chosen = selected === optionIndex
                const style = selected === undefined ? 'border-white/10 bg-white/[.035]' : isCorrect ? 'border-emerald-400/40 bg-emerald-400/10' : chosen ? 'border-rose-400/40 bg-rose-400/10' : 'border-white/10 bg-white/[.025]'
                return <button key={option} type="button" disabled={selected !== undefined} onClick={() => selectAnswer(optionIndex)} className={'flex w-full items-center gap-3 rounded-xl border p-3 text-left text-xs transition ' + style}><span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/10 text-[10px] font-bold">{String.fromCharCode(65 + optionIndex)}</span><span>{option}</span>{selected !== undefined && isCorrect && <span className="ml-auto text-emerald-300">✓</span>}</button>
              })}
            </div>
            {selected !== undefined && <div className="mt-3 rounded-xl border border-white/10 bg-black/20 p-3"><p className={'text-xs font-bold ' + (selected === current.answer ? 'text-emerald-300' : 'text-amber-200')}>{selected === current.answer ? labels.correct : labels.wrong + ' ' + current.options[current.answer]}</p><p className="mt-1 text-[11px] leading-5 text-white/65">{current.explanation}</p></div>}
          </div>
          <div className="flex items-center justify-between gap-2"><span className="text-[10px] text-white/45">{labels.score}: {score}/{answers.length}</span><button type="button" disabled={selected === undefined} onClick={next} className="rounded-xl bg-cyan-300 px-4 py-2.5 text-xs font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40">{index === questions.length - 1 ? labels.finish : labels.next}</button></div>
        </>
      ) : (
        <div className="rounded-xl bg-black/20 p-4 text-center">
          <p className="text-sm font-bold text-emerald-300">{labels.done}</p>
          <p className="mt-2 text-3xl font-extrabold">{score}/{questions.length}</p>
          <p className="mt-2 text-[11px] text-white/55">{labels.session}</p>
          <p className="mt-1 text-[10px] text-white/40">{labels.score}: {bestScore}/{questions.length} best</p>
          <div className="mt-4 flex justify-center gap-2"><button type="button" onClick={restart} className="rounded-xl border border-white/15 px-3 py-2 text-xs">{labels.retry}</button><button type="button" onClick={onClose} className="rounded-xl bg-cyan-300 px-3 py-2 text-xs font-bold text-slate-950">{labels.close}</button></div>
        </div>
      )}
    </section>
  )
}
