import { useMemo, useState } from 'react'
import { diagnosticQuestions, scoreDiagnostic, type DiagnosticResult } from './academy/diagnostic'
import type { Language, TrackId } from './academy/content'

const copy: Record<Language, {
  title: string; intro: string; submit: string; retry: string; close: string; result: string
  foundation: string; developing: string; strong: string; recommendation: string; continue: string
  answered: string; unanswered: string; disclaimer: string
}> = {
  uz: {
    title: 'Darajani aniqlash', intro: '5 ta qisqa savolga javob bering. Bu rasmiy imtihon balli emas, faqat boshlang‘ich darsni tanlashga yordam beradi.',
    submit: 'Natijani ko‘rish', retry: 'Qayta ishlash', close: 'Yopish', result: 'Diagnostika natijasi',
    foundation: 'Poydevordan boshlash', developing: 'Asoslar shakllanmoqda', strong: 'Keyingi bosqichga tayyor',
    recommendation: 'Tavsiya etilgan boshlanish', continue: 'Tavsiya etilgan darsni boshlash',
    answered: 'Javob berildi', unanswered: 'Javob tanlanmagan', disclaimer: 'Bu qisqa diagnostika IELTS Band yoki SAT score bermaydi va to‘liq daraja sertifikati hisoblanmaydi.',
  },
  en: {
    title: 'Placement check', intro: 'Answer five short questions. This is not an official exam score; it only helps choose a sensible starting lesson.',
    submit: 'See my result', retry: 'Try again', close: 'Close', result: 'Diagnostic result',
    foundation: 'Start with the foundations', developing: 'Foundations are developing', strong: 'Ready for the next step',
    recommendation: 'Recommended starting point', continue: 'Start the recommended lesson',
    answered: 'Answered', unanswered: 'No answer selected', disclaimer: 'This short diagnostic does not provide an IELTS Band, SAT score, or formal proficiency certificate.',
  },
  ru: {
    title: 'Определение уровня', intro: 'Ответьте на пять коротких вопросов. Это не официальный экзаменационный балл, а ориентир для выбора начального урока.',
    submit: 'Показать результат', retry: 'Пройти ещё раз', close: 'Закрыть', result: 'Результат диагностики',
    foundation: 'Начните с основ', developing: 'Базовые знания формируются', strong: 'Можно перейти дальше',
    recommendation: 'Рекомендуемое начало', continue: 'Начать рекомендованный урок',
    answered: 'Отвечено', unanswered: 'Ответ не выбран', disclaimer: 'Короткая диагностика не определяет официальный балл IELTS или SAT и не является сертификатом уровня.',
  },
}

export function AcademyDiagnostic({ track, language, onClose, onStartLesson }: {
  track: TrackId
  language: Language
  onClose: () => void
  onStartLesson: (lessonIndex: number) => void
}) {
  const questions = diagnosticQuestions[track]
  const [answers, setAnswers] = useState<number[]>(() => Array(questions.length).fill(-1))
  const [result, setResult] = useState<DiagnosticResult | null>(null)
  const labels = copy[language]
  const levelLabel = useMemo(() => {
    if (!result) return ''
    return result.level === 'foundation' ? labels.foundation : result.level === 'developing' ? labels.developing : labels.strong
  }, [result, labels])

  return (
    <section className="space-y-4 rounded-2xl border border-cyan-300/20 bg-white/[.035] p-4">
      <header className="flex items-start justify-between gap-3">
        <div><h3 className="text-sm font-bold">{labels.title}</h3><p className="mt-1 text-[10px] leading-4 text-white/50">{labels.intro}</p></div>
        <button type="button" onClick={onClose} className="rounded-lg border border-white/10 px-2 py-1 text-xs text-white/65">{labels.close}</button>
      </header>
      {!result ? (
        <>
          <div className="space-y-3">
            {questions.map((question, index) => (
              <fieldset key={question.id} className="rounded-xl border border-white/10 bg-black/15 p-3">
                <legend className="px-1 text-[10px] font-semibold text-cyan-200">{index + 1}. {question.skill}</legend>
                <p className="mb-3 text-xs font-medium">{question.prompt[language]}</p>
                <div className="grid gap-2">
                  {question.options[language].map((option, optionIndex) => (
                    <label key={option} className={'flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-xs ' + (answers[index] === optionIndex ? 'border-cyan-300/50 bg-cyan-300/10' : 'border-white/10 bg-white/[.025]')}>
                      <input type="radio" name={question.id} checked={answers[index] === optionIndex} onChange={() => setAnswers(previous => previous.map((value, answerIndex) => answerIndex === index ? optionIndex : value))} className="accent-cyan-300" />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
          <p className="text-[10px] text-white/45">{answers.filter(answer => answer >= 0).length}/{questions.length} · {answers.every(answer => answer >= 0) ? labels.answered : labels.unanswered}</p>
          <button type="button" disabled={answers.some(answer => answer < 0)} onClick={() => setResult(scoreDiagnostic(track, answers))} className="w-full rounded-xl bg-cyan-300 px-4 py-3 text-xs font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40">{labels.submit}</button>
        </>
      ) : (
        <div className="space-y-3 rounded-xl border border-cyan-300/15 bg-cyan-300/[.05] p-4">
          <p className="text-[10px] font-bold uppercase tracking-wider text-cyan-200">{labels.result}</p>
          <p className="text-2xl font-extrabold tabular-nums">{result.correct}/{result.total} <span className="text-sm font-semibold text-white/50">({result.percentage}%)</span></p>
          <p className="text-sm font-bold">{levelLabel}</p>
          <div className="rounded-lg bg-black/20 p-3"><p className="text-[10px] text-white/45">{labels.recommendation}</p><p className="mt-1 text-xs font-semibold">{questions.length > 0 ? labels[result.recommendedLessonIndex === 0 ? 'foundation' : result.recommendedLessonIndex === 1 ? 'developing' : 'strong'] : ''}</p></div>
          <p className="text-[10px] leading-4 text-white/45">{labels.disclaimer}</p>
          <button type="button" onClick={() => onStartLesson(result.recommendedLessonIndex)} className="w-full rounded-xl bg-cyan-300 px-4 py-3 text-xs font-bold text-slate-950">{labels.continue}</button>
          <button type="button" onClick={() => { setAnswers(Array(questions.length).fill(-1)); setResult(null) }} className="w-full rounded-xl border border-white/10 px-4 py-2.5 text-xs font-semibold">{labels.retry}</button>
        </div>
      )}
    </section>
  )
}
