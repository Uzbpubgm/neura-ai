import { useState } from 'react'

type Language = 'uz' | 'en' | 'ru'
type TrackId = 'ielts' | 'sat' | 'math'

type Question = {
  prompt: string
  options: string[]
  answer: number
  explanation: string
}

const lessons: Record<TrackId, { title: string; objective: string; explanation: string; example: string; questions: Record<Language, Question[]> }> = {
  ielts: {
    title: 'English Foundation: am / is / are',
    objective: 'I, you, he, she, it, we, they bilan to be fe’lini ishlatish.',
    explanation: 'Hozirgi zamonda to be uch shaklga ega: I am; he/she/it is; you/we/they are. Bu fe’l kimlik, holat yoki joylashuvni aytishda ishlatiladi.',
    example: 'I am a student. She is happy. They are at school.',
    questions: {
      uz: [
        { prompt: 'I ___ a student.', options: ['am', 'is', 'are'], answer: 0, explanation: 'I olmoshi bilan doim am ishlatiladi.' },
        { prompt: 'They ___ ready.', options: ['is', 'are', 'am'], answer: 1, explanation: 'They ko‘plik olmoshi, shuning uchun are.' },
        { prompt: 'She ___ from Uzbekistan.', options: ['am', 'are', 'is'], answer: 2, explanation: 'He / She / It bilan is ishlatiladi.' },
      ],
      en: [
        { prompt: 'I ___ a student.', options: ['am', 'is', 'are'], answer: 0, explanation: 'Use am with the pronoun I.' },
        { prompt: 'They ___ ready.', options: ['is', 'are', 'am'], answer: 1, explanation: 'They is plural, so use are.' },
        { prompt: 'She ___ from Uzbekistan.', options: ['am', 'are', 'is'], answer: 2, explanation: 'Use is with he, she and it.' },
      ],
      ru: [
        { prompt: 'I ___ a student.', options: ['am', 'is', 'are'], answer: 0, explanation: 'С местоимением I используется am.' },
        { prompt: 'They ___ ready.', options: ['is', 'are', 'am'], answer: 1, explanation: 'They — множественное число, поэтому are.' },
        { prompt: 'She ___ from Uzbekistan.', options: ['am', 'are', 'is'], answer: 2, explanation: 'С he, she и it используется is.' },
      ],
    },
  },
  sat: {
    title: 'SAT Reading & Writing: Transitions',
    objective: 'Gaplar orasidagi mantiqiy munosabatga mos bog‘lovchini tanlash.',
    explanation: 'However qarama-qarshilikni, therefore natijani, similarly o‘xshashlikni bildiradi. SAT savollarida so‘z tarjimasidan tashqari ikki gapning mantiqiy bog‘lanishini aniqlang.',
    example: 'The route looked shorter. However, it took longer because of traffic.',
    questions: {
      uz: [
        { prompt: 'The first experiment failed. ___, the second produced clear results.', options: ['Therefore', 'However', 'Similarly'], answer: 1, explanation: 'Ikkinchi tajriba birinchisidan farqli natija berdi. However kontrastni bildiradi.' },
        { prompt: 'The sample was contaminated; ___, the team repeated the test.', options: ['therefore', 'however', 'for example'], answer: 0, explanation: 'Testni takrorlash ifloslanishning natijasi. Therefore natijani bildiradi.' },
        { prompt: 'Both articles discuss climate policy. ___, they reach different conclusions.', options: ['Similarly', 'Moreover', 'Nevertheless'], answer: 2, explanation: 'Mavzu bir xil, xulosalar esa farqli. Nevertheless kontrastni bildiradi.' },
      ],
      en: [
        { prompt: 'The first experiment failed. ___, the second produced clear results.', options: ['Therefore', 'However', 'Similarly'], answer: 1, explanation: 'The second result contrasts with the first. However signals contrast.' },
        { prompt: 'The sample was contaminated; ___, the team repeated the test.', options: ['therefore', 'however', 'for example'], answer: 0, explanation: 'Repeating the test is a result. Therefore signals a result.' },
        { prompt: 'Both articles discuss climate policy. ___, they reach different conclusions.', options: ['Similarly', 'Moreover', 'Nevertheless'], answer: 2, explanation: 'The topic is shared but the conclusions differ. Nevertheless signals contrast.' },
      ],
      ru: [
        { prompt: 'The first experiment failed. ___, the second produced clear results.', options: ['Therefore', 'However', 'Similarly'], answer: 1, explanation: 'Второй результат противопоставлен первому. However показывает контраст.' },
        { prompt: 'The sample was contaminated; ___, the team repeated the test.', options: ['therefore', 'however', 'for example'], answer: 0, explanation: 'Повтор теста является следствием. Therefore указывает на результат.' },
        { prompt: 'Both articles discuss climate policy. ___, they reach different conclusions.', options: ['Similarly', 'Moreover', 'Nevertheless'], answer: 2, explanation: 'Тема общая, но выводы разные. Nevertheless показывает контраст.' },
      ],
    },
  },
  math: {
    title: 'Math Foundations: Fractions',
    objective: 'Kasrlarni qo‘shish va kasr, o‘nli kasr hamda foiz o‘rtasidagi bog‘lanishni tushunish.',
    explanation: 'Maxraj butun nechta teng qismga bo‘linganini ko‘rsatadi. Maxrajlar teng bo‘lsa, suratlarni qo‘shamiz va maxrajni o‘zgartirmaymiz.',
    example: '1/2 + 1/4 = 2/4 + 1/4 = 3/4. 25% = 1/4 = 0.25.',
    questions: {
      uz: [
        { prompt: '1/2 + 1/4 = ?', options: ['2/6', '3/4', '1/4'], answer: 1, explanation: '1/2 ni 2/4 ko‘rinishida yozamiz. 2/4 + 1/4 = 3/4.' },
        { prompt: '20 ning 3/5 qismi nechaga teng?', options: ['8', '12', '15'], answer: 1, explanation: 'Avval 20 ÷ 5 = 4. Keyin 4 × 3 = 12.' },
        { prompt: '0.25 necha foiz?', options: ['2.5%', '25%', '250%'], answer: 1, explanation: 'Foizga aylantirish uchun 0.25 × 100 = 25%.' },
      ],
      en: [
        { prompt: '1/2 + 1/4 = ?', options: ['2/6', '3/4', '1/4'], answer: 1, explanation: 'Rewrite 1/2 as 2/4. Then 2/4 + 1/4 = 3/4.' },
        { prompt: 'What is 3/5 of 20?', options: ['8', '12', '15'], answer: 1, explanation: 'First calculate 20 ÷ 5 = 4, then 4 × 3 = 12.' },
        { prompt: 'What percentage is 0.25?', options: ['2.5%', '25%', '250%'], answer: 1, explanation: 'Multiply 0.25 by 100 to get 25%.' },
      ],
      ru: [
        { prompt: '1/2 + 1/4 = ?', options: ['2/6', '3/4', '1/4'], answer: 1, explanation: 'Запишем 1/2 как 2/4. Тогда 2/4 + 1/4 = 3/4.' },
        { prompt: 'Чему равны 3/5 от 20?', options: ['8', '12', '15'], answer: 1, explanation: 'Сначала 20 ÷ 5 = 4, затем 4 × 3 = 12.' },
        { prompt: 'Сколько процентов составляет 0.25?', options: ['2.5%', '25%', '250%'], answer: 1, explanation: 'Умножаем 0.25 на 100 и получаем 25%.' },
      ],
    },
  },
}

const ui = {
  uz: { goal: 'Dars maqsadi', check: 'Bilimingni tekshir', correct: 'To‘g‘ri!', wrong: 'Hali emas. To‘g‘ri javob:', next: 'Keyingi savol →', finish: 'Yakunlash', score: 'Natija', done: 'Dars yakunlandi', retry: 'Qayta ishlash', close: 'Bo‘limga qaytish', session: 'Natija hozircha faqat shu sessiyada saqlanadi.' },
  en: { goal: 'Lesson objective', check: 'Check your understanding', correct: 'Correct!', wrong: 'Not quite. Correct answer:', next: 'Next question →', finish: 'Finish', score: 'Score', done: 'Lesson completed', retry: 'Try again', close: 'Back to course', session: 'Results are currently kept only in this session.' },
  ru: { goal: 'Цель урока', check: 'Проверь понимание', correct: 'Верно!', wrong: 'Не совсем. Правильный ответ:', next: 'Следующий вопрос →', finish: 'Завершить', score: 'Результат', done: 'Урок завершён', retry: 'Повторить', close: 'Назад к курсу', session: 'Пока результат хранится только в текущем сеансе.' },
}

export function AcademyPractice({ track, language, onClose }: { track: TrackId; language: Language; onClose: () => void }) {
  const lesson = lessons[track]
  const questions = lesson.questions[language]
  const labels = ui[language]
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [complete, setComplete] = useState(false)
  const current = questions[index]
  const selected = answers[index]
  const score = answers.reduce((total, answer, i) => total + (answer === questions[i]?.answer ? 1 : 0), 0)
  const selectAnswer = (answer: number) => {
    if (selected === undefined) setAnswers(previous => [...previous.slice(0, index), answer, ...previous.slice(index + 1)])
  }
  const next = () => {
    if (index < questions.length - 1) setIndex(value => value + 1)
    else setComplete(true)
  }
  const restart = () => { setIndex(0); setAnswers([]); setComplete(false) }

  return (
    <section className="space-y-4 rounded-2xl border border-cyan-300/20 bg-white/[.04] p-4">
      <div className="flex items-center justify-between gap-3">
        <div><p className="text-[10px] font-bold uppercase tracking-wider text-cyan-200">NEURA · LEARN</p><h2 className="mt-1 text-base font-bold">{lesson.title}</h2></div>
        <span className="rounded-full bg-white/10 px-2 py-1 text-[10px] text-white/70">{complete ? questions.length : index + 1}/{questions.length}</span>
      </div>
      {!complete ? (
        <>
          <div className="rounded-xl bg-black/20 p-3">
            <p className="text-xs font-semibold text-cyan-100">{labels.goal}</p>
            <p className="mt-1 text-xs leading-5 text-white/70">{lesson.objective}</p>
            <p className="mt-3 text-xs leading-5 text-white/75">{lesson.explanation}</p>
            <p className="mt-2 rounded-lg border border-white/10 bg-white/[.04] p-2 text-xs text-white/80">{lesson.example}</p>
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
          <div className="mt-4 flex justify-center gap-2"><button type="button" onClick={restart} className="rounded-xl border border-white/15 px-3 py-2 text-xs">{labels.retry}</button><button type="button" onClick={onClose} className="rounded-xl bg-cyan-300 px-3 py-2 text-xs font-bold text-slate-950">{labels.close}</button></div>
        </div>
      )}
    </section>
  )
}
