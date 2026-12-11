import { useEffect, useState } from 'react'
import { AcademyPractice } from './AcademyPractice'
import { getAcademyLessons } from './academy/content'
import { readAcademySummary, readSavedProgress } from './academy/progress'

type Language = 'uz' | 'en' | 'ru'
type TrackId = 'ielts' | 'sat' | 'math'

type Track = {
  id: TrackId
  icon: string
  title: Record<Language, string>
  subtitle: Record<Language, string>
  level: Record<Language, string>
  units: Record<Language, string[]>
  features: Record<Language, string[]>
  accent: string
}

const tracks: Track[] = [
  {
    id: 'ielts',
    icon: '🌍',
    title: { uz: 'IELTS Academy', en: 'IELTS Academy', ru: 'IELTS Academy' },
    subtitle: {
      uz: 'English 0 dan IELTS imtihonigacha',
      en: 'From English foundations to IELTS readiness',
      ru: 'От основ английского до подготовки к IELTS',
    },
    level: { uz: 'Pre-A1 → C1+', en: 'Pre-A1 → C1+', ru: 'Pre-A1 → C1+' },
    units: {
      uz: ['Foundation English', 'Grammar va Vocabulary', 'Listening', 'Reading', 'Writing Task 1 va 2', 'Speaking Part 1, 2, 3', 'IELTS Academic / General', 'Timed mock exams'],
      en: ['Foundation English', 'Grammar and Vocabulary', 'Listening', 'Reading', 'Writing Tasks 1 and 2', 'Speaking Parts 1, 2 and 3', 'IELTS Academic / General', 'Timed mock exams'],
      ru: ['Основы английского', 'Грамматика и словарь', 'Аудирование', 'Чтение', 'Письмо: задания 1 и 2', 'Говорение: части 1, 2 и 3', 'IELTS Academic / General', 'Пробные экзамены с таймером'],
    },
    features: {
      uz: ['Daraja aniqlash va 0 dan boshlash', 'To‘liq va alohida skill mock testlar', 'Writing: 4 mezon, gapma-gap feedback va tuzatishlar', 'Speaking: AI examiner, follow-up, ovoz va transcript', 'Listening/Reading: har bir xatoga izoh', 'AI tutor hintlari va 3 xil flashcard review', 'Exam date asosida moslashuvchi kunlik reja', 'Band trend, savol turi statistikasi va weak-skill analytics', 'Autosave, testni davom ettirish, streak va reminder'],
      en: ['Placement test and true beginner pathway', 'Full mocks and individual skill tests', 'Writing: four criteria, sentence-level feedback and corrections', 'Speaking: AI examiner, follow-ups, voice and transcript', 'Listening/Reading: explanations for every mistake', 'AI tutor hints and three flashcard review modes', 'Adaptive daily plan based on exam date', 'Band trends, question-type stats and weak-skill analytics', 'Autosave, resume tests, streaks and reminders'],
      ru: ['Диагностика и путь с нуля', 'Полные пробные экзамены и отдельные навыки', 'Writing: четыре критерия, разбор каждого предложения', 'Speaking: ИИ-экзаменатор, уточнения, голос и транскрипт', 'Listening/Reading: объяснение каждой ошибки', 'Подсказки ИИ-наставника и три режима карточек', 'Адаптивный план до даты экзамена', 'Динамика Band, статистика типов вопросов и слабых навыков', 'Автосохранение, продолжение теста, серия занятий и напоминания'],
    },
    accent: 'from-violet-500/25 to-cyan-400/10',
  },
  {
    id: 'sat',
    icon: '🎓',
    title: { uz: 'SAT Academy', en: 'SAT Academy', ru: 'SAT Academy' },
    subtitle: {
      uz: 'Digital SAT uchun to‘liq tayyorgarlik',
      en: 'Complete Digital SAT preparation',
      ru: 'Полная подготовка к Digital SAT',
    },
    level: { uz: 'Foundation → Test-ready', en: 'Foundation → Test-ready', ru: 'От основ до готовности к тесту' },
    units: {
      uz: ['Reading and Writing', 'Information and Ideas', 'Craft and Structure', 'Expression of Ideas', 'Standard English Conventions', 'Algebra va Advanced Math', 'Problem-Solving and Data Analysis', 'Geometry and Trigonometry'],
      en: ['Reading and Writing', 'Information and Ideas', 'Craft and Structure', 'Expression of Ideas', 'Standard English Conventions', 'Algebra and Advanced Math', 'Problem-Solving and Data Analysis', 'Geometry and Trigonometry'],
      ru: ['Чтение и письмо', 'Информация и идеи', 'Стиль и структура', 'Выражение идей', 'Нормы английского языка', 'Алгебра и продвинутая математика', 'Анализ данных и решение задач', 'Геометрия и тригонометрия'],
    },
    features: {
      uz: ['4 ta Reading & Writing va 4 ta Math domeni bo‘yicha diagnostika', '32/35 daqiqalik, ikki modulli timed practice', 'Natijaga qarab moslashuvchi mashq darajasi (rasmiy SAT balli emas)', 'Highlight, savolni belgilash, variantlarni chiqarib tashlash va timer', 'Har bir xatoga izoh va zaif skill uchun maxsus mashqlar', 'Domenlar kesimida aniqlik, vaqt va progress statistikasi'],
      en: ['Diagnostics across all four Reading and Writing and four Math domains', 'Timed 32/35-minute, two-module practice', 'Adaptive practice difficulty (not an official SAT score or Bluebook test)', 'Highlighting, flag-for-review, option elimination and timer', 'Explanations for every mistake plus targeted follow-up sets', 'Domain-level accuracy, timing and progress analytics'],
      ru: ['Диагностика по четырём доменам Reading and Writing и Math', 'Практика из двух модулей по 32/35 минут', 'Адаптация сложности упражнений (не официальный балл SAT)', 'Выделение текста, отметки вопросов, исключение вариантов и таймер', 'Объяснение ошибок и целевые дополнительные задания', 'Статистика точности, времени и прогресса по доменам'],
    },
    accent: 'from-cyan-500/25 to-blue-400/10',
  },
  {
    id: 'math',
    icon: '➗',
    title: { uz: 'Math Academy', en: 'Math Academy', ru: 'Math Academy' },
    subtitle: {
      uz: 'Matematika noldan murakkab darajagacha',
      en: 'Mathematics from the ground up',
      ru: 'Математика с нуля до продвинутого уровня',
    },
    level: { uz: 'Beginner → Advanced', en: 'Beginner → Advanced', ru: 'От начального до продвинутого' },
    units: {
      uz: ['Sonlar va arifmetika', 'Kasrlar, foizlar va nisbatlar', 'Pre-algebra va Algebra', 'Tenglamalar va funksiyalar', 'Geometriya', 'Statistika va ehtimollik', 'Trigonometriya', 'Precalculus va Calculus'],
      en: ['Number sense and arithmetic', 'Fractions, percentages and ratios', 'Pre-algebra and Algebra', 'Equations and functions', 'Geometry', 'Statistics and probability', 'Trigonometry', 'Precalculus and Calculus'],
      ru: ['Числа и арифметика', 'Дроби, проценты и отношения', 'Подготовка к алгебре и алгебра', 'Уравнения и функции', 'Геометрия', 'Статистика и вероятность', 'Тригонометрия', 'Математический анализ'],
    },
    features: {
      uz: ['Istalgan darajadan boshlash uchun readiness diagnostika', 'Prerequisite asosidagi mavzular xaritasi', 'Bosqichma-bosqich yechim, hint ladder va ko‘rgazmali misollar', 'Son chizig‘i, jadval, grafik va geometriya chizmalari', 'Mastery tekshiruvi va aralash takrorlash', 'Xato sababini aniqlash va kerakli oldingi mavzuga qaytarish', 'Shaxsiy xatolar daftari va spaced repetition'],
      en: ['Readiness diagnostic to start at the right level', 'Prerequisite-aware topic map', 'Worked solutions, hint ladder and visual examples', 'Number lines, tables, graphs and geometry diagrams', 'Mastery checks and cumulative mixed review', 'Misconception detection with prerequisite repair', 'Personal error notebook and spaced repetition'],
      ru: ['Диагностика для выбора подходящего уровня', 'Карта тем с учётом необходимых знаний', 'Пошаговые решения, подсказки и наглядные примеры', 'Числовые прямые, таблицы, графики и геометрические схемы', 'Проверка освоения и смешанное повторение', 'Поиск пробелов и возврат к необходимым темам', 'Личный журнал ошибок и интервальное повторение'],
    },
    accent: 'from-emerald-500/25 to-teal-400/10',
  },
]

const shared: Record<Language, string[]> = {
  uz: ['Shaxsiy dashboard, o‘quv reja va kunlik maqsadlar', 'Dars → mashq → test → xato tahlili → qayta urinish', 'Qidiriladigan darslar va original savollar banki', 'Progress, mastery xaritasi va xatolar daftari', 'AI tutor: sodda izoh, bosqichli hint va qo‘shimcha mashqlar', 'Testni saqlash, davom ettirish va haftalik hisobot'],
  en: ['Personal dashboard, study plan and daily goals', 'Lesson → practice → test → error review → retry', 'Searchable lessons and original question bank', 'Progress, mastery map and error notebook', 'AI tutor with clear explanations, guided hints and extra practice', 'Save/resume attempts and weekly reports'],
  ru: ['Личный кабинет, план обучения и ежедневные цели', 'Цикл: урок → практика → тест → разбор ошибок → повтор', 'Поиск уроков и оригинальный банк заданий', 'Прогресс, карта освоения и журнал ошибок', 'ИИ-наставник с понятными объяснениями и подсказками', 'Сохранение попыток, продолжение и недельные отчёты'],
}

const labels: Record<Language, Record<string, string>> = {
  uz: { back: 'Orqaga', title: 'Learning Academy', intro: 'Uchta alohida yo‘nalish. Bitta shaxsiy o‘quv markazi.', choose: 'Yo‘nalishni tanlang', roadmap: 'O‘quv dasturi', includes: 'Keyingi bosqichlar', shared: 'Umumiy roadmap', status: 'Poydevor bosqichi', note: 'Har bir yo‘nalishda hozircha 4 ta interaktiv boshlang‘ich dars bor. To‘liq o‘quv dasturi, mock imtihonlar, AI baholash va xavfsiz bulutli progress hali ishlab chiqilmoqda.', official: 'Rasmiy tayyorgarlik resurslari', ieltsLink: 'IELTS.org resurslari', satLink: 'College Board Bluebook', mathLink: 'Khan Academy Math' },
  en: { back: 'Back', title: 'Learning Academy', intro: 'Three dedicated learning tracks. One personal study hub.', choose: 'Choose a track', roadmap: 'Curriculum roadmap', includes: 'Planned next', shared: 'Shared roadmap', status: 'Foundation phase', note: 'Each track currently has four interactive starter lessons. Full curricula, mock exams, AI assessment and secure cloud progress are still in development.', official: 'Official preparation resources', ieltsLink: 'IELTS.org resources', satLink: 'College Board Bluebook', mathLink: 'Khan Academy Math' },
  ru: { back: 'Назад', title: 'Learning Academy', intro: 'Три отдельных направления. Единый учебный центр.', choose: 'Выберите направление', roadmap: 'Учебная программа', includes: 'Следующие этапы', shared: 'Общий план', status: 'Этап основы', note: 'В каждом направлении пока доступны четыре интерактивных вводных урока. Полные программы, пробные экзамены, ИИ-оценивание и защищённая облачная синхронизация ещё разрабатываются.', official: 'Официальные ресурсы', ieltsLink: 'Ресурсы IELTS.org', satLink: 'College Board Bluebook', mathLink: 'Khan Academy Math' },
}

export function LearningAcademy({ language, userId, onBack }: { language: Language; userId: number | null; onBack: () => void }) {
  const [selected, setSelected] = useState<TrackId | null>(null)
  const [practiceOpen, setPracticeOpen] = useState(false)
  const [selectedLessonIndex, setSelectedLessonIndex] = useState(0)
  const [summary, setSummary] = useState(() => readAcademySummary(userId))
  useEffect(() => { setSummary(readAcademySummary(userId)) }, [userId])
  const copy = labels[language]
  const active = tracks.find(track => track.id === selected)

  return (
    <main className="mx-auto w-full max-w-2xl space-y-5 p-4 pb-8">
      <header className="flex items-center gap-3">
        <button type="button" onClick={onBack} aria-label={copy.back} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[.04] text-lg">←</button>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-bold uppercase tracking-[.18em] text-cyan-300">NEURA AI · EDUCATION</p>
          <h1 className="text-xl font-extrabold">{copy.title}</h1>
        </div>
        <span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-2.5 py-1 text-[9px] font-semibold text-amber-200">{copy.status}</span>
      </header>

      <section className="rounded-3xl border border-cyan-300/15 bg-gradient-to-br from-violet-500/15 via-[#111326] to-cyan-400/10 p-5">
        <p className="text-[10px] font-bold uppercase tracking-[.2em] text-cyan-200">LEARN · PRACTISE · MASTER</p>
        <h2 className="mt-2 text-2xl font-extrabold leading-tight">{copy.intro}</h2>
        <p className="mt-2 text-xs leading-5 text-white/50">{copy.choose}</p>
      </section>

      <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {tracks.map(track => (
          <button key={track.id} type="button" onClick={() => { setSelected(track.id); setPracticeOpen(false); setSelectedLessonIndex(0) }} aria-pressed={selected === track.id} className={'rounded-2xl border bg-gradient-to-br p-4 text-left transition active:scale-[.99] ' + track.accent + (selected === track.id ? ' border-cyan-300/60 ring-1 ring-cyan-300/30' : ' border-white/10')}>
            <span className="text-2xl">{track.icon}</span>
            <span className="mt-3 block text-sm font-bold">{track.title[language]}</span>
            <span className="mt-1 block min-h-9 text-[10px] leading-4 text-white/55">{track.subtitle[language]}</span>
            <span className="mt-3 inline-flex rounded-full border border-white/10 bg-black/20 px-2 py-1 text-[9px] text-white/65">{track.level[language]}</span>
            <span className="mt-2 block text-[9px] text-white/45">{language === 'uz' ? 'Progress' : language === 'en' ? 'Progress' : 'Прогресс'}: {summary[track.id].completedLessons}/{getAcademyLessons(track.id).length} · {summary[track.id].bestScore}/{summary[track.id].total}</span>
          </button>
        ))}
      </section>

      {active && !practiceOpen && (
        <section className="space-y-3 rounded-2xl border border-cyan-300/20 bg-white/[.035] p-4">
          <div>
            <h3 className="text-sm font-bold">{language === 'uz' ? 'Interaktiv darslar' : language === 'en' ? 'Interactive lessons' : 'Интерактивные уроки'}</h3>
            <p className="mt-1 text-[10px] leading-4 text-white/45">{language === 'uz' ? 'Har bir darsda tushuntirish va original mashqlar bor.' : language === 'en' ? 'Each lesson includes an explanation and original practice.' : 'Каждый урок содержит объяснение и оригинальные задания.'}</p>
          </div>
          {getAcademyLessons(active.id).map((lesson, index) => {
            const saved = readSavedProgress(userId, active.id, index)
            const action = saved?.complete
              ? (language === 'uz' ? 'Natijani ko‘rish' : language === 'en' ? 'View result' : 'Посмотреть результат')
              : saved?.answers.length
                ? (language === 'uz' ? 'Davom ettirish' : language === 'en' ? 'Continue' : 'Продолжить')
                : (language === 'uz' ? 'Boshlash' : language === 'en' ? 'Start' : 'Начать')
            return <button key={lesson.title.uz} type="button" onClick={() => { setSelectedLessonIndex(index); setPracticeOpen(true) }} className="flex w-full items-center gap-3 rounded-xl border border-white/10 bg-black/15 p-3 text-left transition active:scale-[.99]">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-cyan-300/10 text-xs font-bold text-cyan-200">{index + 1}</span>
              <span className="min-w-0 flex-1"><span className="block text-xs font-semibold">{lesson.title[language]}</span><span className="mt-1 block text-[10px] text-white/40">{lesson.questions[language].length} {language === 'uz' ? 'savol' : language === 'en' ? 'questions' : 'вопросов'} · {saved ? saved.bestScore + '/' + lesson.questions[language].length : (language === 'uz' ? 'Hali boshlanmagan' : language === 'en' ? 'Not started' : 'Не начат')}</span></span>
              <span className="shrink-0 rounded-lg bg-cyan-300/10 px-2 py-1.5 text-[10px] font-semibold text-cyan-100">{action}</span>
            </button>
          })}
        </section>
      )}
      {active && practiceOpen && <AcademyPractice key={(userId ?? 'guest') + ':' + active.id + ':' + selectedLessonIndex} track={active.id} lessonIndex={selectedLessonIndex} language={language} userId={userId} onProgressSaved={() => setSummary(readAcademySummary(userId))} onClose={() => setPracticeOpen(false)} />}

      {active && (
        <section className="space-y-4 rounded-2xl border border-white/10 bg-white/[.035] p-4">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{active.icon}</span>
            <div><h2 className="font-bold">{active.title[language]}</h2><p className="text-[10px] text-white/45">{active.subtitle[language]}</p></div>
          </div>
          <div>
            <h3 className="mb-2 text-xs font-bold text-cyan-200">{copy.roadmap}</h3>
            <ol className="space-y-2">
              {active.units[language].map((unit, index) => <li key={unit} className="flex items-center gap-3 rounded-xl border border-white/[.06] bg-black/15 px-3 py-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white/[.07] text-[10px] font-bold text-cyan-200">{index + 1}</span>
                <span className="text-xs text-white/80">{unit}</span>
              </li>)}
            </ol>
          </div>
          <div>
            <h3 className="mb-2 text-xs font-bold text-cyan-200">{copy.includes}</h3>
            <ul className="space-y-2">
              {active.features[language].map(feature => <li key={feature} className="flex gap-2 text-xs leading-5 text-white/65"><span className="text-emerald-300">✓</span>{feature}</li>)}
            </ul>
          </div>
        </section>
      )}

      <section className="rounded-2xl border border-white/10 bg-white/[.025] p-4">
        <h3 className="mb-3 text-sm font-bold">{copy.shared}</h3>
        <ul className="space-y-2.5">
          {shared[language].map(item => <li key={item} className="flex gap-2 text-xs leading-5 text-white/65"><span className="text-cyan-300">✦</span>{item}</li>)}
        </ul>
      </section>

      <section className="rounded-2xl border border-amber-300/15 bg-amber-300/[.045] p-4">
        <p className="text-xs font-semibold text-amber-100">{copy.status}</p>
        <p className="mt-2 text-[11px] leading-5 text-white/55">{copy.note}</p>
      </section>

      <section className="rounded-2xl border border-white/10 p-4">
        <h3 className="mb-3 text-xs font-bold text-white/75">{copy.official}</h3>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <a href="https://ielts.org/take-a-test/preparation-resources" target="_blank" rel="noreferrer" className="rounded-xl border border-white/10 bg-white/[.035] px-3 py-2.5 text-[10px] text-cyan-200">{copy.ieltsLink} ↗</a>
          <a href="https://satsuite.collegeboard.org/practice/practice-tests/bluebook" target="_blank" rel="noreferrer" className="rounded-xl border border-white/10 bg-white/[.035] px-3 py-2.5 text-[10px] text-cyan-200">{copy.satLink} ↗</a>
          <a href="https://www.khanacademy.org/math" target="_blank" rel="noreferrer" className="rounded-xl border border-white/10 bg-white/[.035] px-3 py-2.5 text-[10px] text-cyan-200">{copy.mathLink} ↗</a>
        </div>
      </section>
    </main>
  )
}
