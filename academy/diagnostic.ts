import type { Language, TrackId } from './content.ts'

export type DiagnosticQuestion = {
  id: string
  skill: string
  prompt: Record<Language, string>
  options: Record<Language, string[]>
  answer: number
  explanation: Record<Language, string>
}

export type DiagnosticLevel = 'foundation' | 'developing' | 'strong-foundation'

export type DiagnosticResult = {
  correct: number
  total: number
  percentage: number
  level: DiagnosticLevel
  recommendedLessonIndex: number
}

export const diagnosticQuestions: Record<TrackId, DiagnosticQuestion[]> = {
  ielts: [
    { id: 'ielts-grammar-be', skill: 'Grammar', prompt: { uz: 'She ___ a student.', en: 'She ___ a student.', ru: 'She ___ a student.' }, options: { uz: ['am', 'is', 'are'], en: ['am', 'is', 'are'], ru: ['am', 'is', 'are'] }, answer: 1, explanation: { uz: 'She bilan is ishlatiladi.', en: 'Use is with she.', ru: 'С she используется is.' } },
    { id: 'ielts-vocab', skill: 'Vocabulary', prompt: { uz: '“Rapid” so‘ziga eng yaqin ma’no qaysi?', en: 'Which word is closest in meaning to “rapid”?', ru: 'Какое слово ближе всего по значению к “rapid”?' }, options: { uz: ['slow', 'quick', 'quiet'], en: ['slow', 'quick', 'quiet'], ru: ['slow', 'quick', 'quiet'] }, answer: 1, explanation: { uz: 'Rapid “tez” degani, quick unga yaqin ma’noli.', en: 'Rapid means fast; quick is a close synonym.', ru: 'Rapid означает быстрый; quick — близкий синоним.' } },
    { id: 'ielts-reading', skill: 'Reading', prompt: { uz: '“Mira cycles to school every day.” Mira maktabga qanday boradi?', en: '“Mira cycles to school every day.” How does Mira get to school?', ru: '“Mira cycles to school every day.” Как Мира добирается до школы?' }, options: { uz: ['Piyoda', 'Velosipedda', 'Avtobusda'], en: ['On foot', 'By bicycle', 'By bus'], ru: ['Пешком', 'На велосипеде', 'На автобусе'] }, answer: 1, explanation: { uz: 'Cycles — velosipedda yuradi degani.', en: 'Cycles means travels by bicycle.', ru: 'Cycles означает передвигается на велосипеде.' } },
    { id: 'ielts-grammar-past', skill: 'Grammar', prompt: { uz: 'Yesterday, they ___ football.', en: 'Yesterday, they ___ football.', ru: 'Yesterday, they ___ football.' }, options: { uz: ['play', 'played', 'playing'], en: ['play', 'played', 'playing'], ru: ['play', 'played', 'playing'] }, answer: 1, explanation: { uz: 'Yesterday o‘tgan zamonni bildiradi. Play → played.', en: 'Yesterday signals the past. Play becomes played.', ru: 'Yesterday указывает на прошлое. Play превращается в played.' } },
    { id: 'ielts-inference', skill: 'Reading', prompt: { uz: '“It was raining, so Ali took an umbrella.” Nega Ali soyabon oldi?', en: '“It was raining, so Ali took an umbrella.” Why did Ali take an umbrella?', ru: '“It was raining, so Ali took an umbrella.” Почему Али взял зонт?' }, options: { uz: ['Yomg‘ir yog‘ayotgani uchun', 'Quyosh chiqqani uchun', 'Uxlash uchun'], en: ['Because it was raining', 'Because it was sunny', 'To go to sleep'], ru: ['Потому что шёл дождь', 'Потому что было солнечно', 'Чтобы поспать'] }, answer: 0, explanation: { uz: '“So” sabab va natijani bog‘laydi: yomg‘ir sabab soyabon olgan.', en: '“So” links the reason and result: rain led him to take an umbrella.', ru: '“So” связывает причину и результат: из-за дождя он взял зонт.' } },
  ],
  sat: [
    { id: 'sat-transition', skill: 'Expression of Ideas', prompt: { uz: 'The road was closed. ___, we took another route.', en: 'The road was closed. ___, we took another route.', ru: 'The road was closed. ___, we took another route.' }, options: { uz: ['However', 'Therefore', 'Similarly'], en: ['However', 'Therefore', 'Similarly'], ru: ['However', 'Therefore', 'Similarly'] }, answer: 1, explanation: { uz: 'Boshqa yo‘l tanlash yopiq yo‘lning natijasi. Therefore mos.', en: 'Taking another route is the result. Therefore fits.', ru: 'Выбор другого маршрута — следствие. Подходит Therefore.' } },
    { id: 'sat-algebra', skill: 'Algebra', prompt: { uz: '3x = 21 bo‘lsa, x nechaga teng?', en: 'If 3x = 21, what is x?', ru: 'Если 3x = 21, чему равен x?' }, options: { uz: ['6', '7', '18'], en: ['6', '7', '18'], ru: ['6', '7', '18'] }, answer: 1, explanation: { uz: 'Ikkala tomonni 3 ga bo‘lamiz: x = 7.', en: 'Divide both sides by 3: x = 7.', ru: 'Делим обе части на 3: x = 7.' } },
    { id: 'sat-grammar', skill: 'Standard English Conventions', prompt: { uz: 'Each of the students ___ a notebook.', en: 'Each of the students ___ a notebook.', ru: 'Each of the students ___ a notebook.' }, options: { uz: ['have', 'has', 'are having'], en: ['have', 'has', 'are having'], ru: ['have', 'has', 'are having'] }, answer: 1, explanation: { uz: 'Each birlik ma’nosida, shuning uchun has ishlatiladi.', en: 'Each is singular, so use has.', ru: 'Each имеет значение единственного числа, поэтому используется has.' } },
    { id: 'sat-ratio', skill: 'Problem-Solving and Data Analysis', prompt: { uz: 'Nisbat 2:3. Birinchi miqdor 8 bo‘lsa, ikkinchisi qancha?', en: 'The ratio is 2:3. If the first quantity is 8, what is the second?', ru: 'Отношение равно 2:3. Если первая величина равна 8, чему равна вторая?' }, options: { uz: ['10', '12', '16'], en: ['10', '12', '16'], ru: ['10', '12', '16'] }, answer: 1, explanation: { uz: '2 qism 8 ga teng, demak 1 qism 4. Ikkinchi miqdor 3 × 4 = 12.', en: 'Two parts equal 8, so one part is 4. The second quantity is 3 × 4 = 12.', ru: 'Две части равны 8, значит одна часть равна 4. Вторая величина: 3 × 4 = 12.' } },
    { id: 'sat-evidence', skill: 'Information and Ideas', prompt: { uz: '“The survey included 500 participants.” Qaysi xulosa matndan bevosita tasdiqlanadi?', en: '“The survey included 500 participants.” Which statement is directly supported?', ru: '“The survey included 500 participants.” Какое утверждение прямо подтверждается?' }, options: { uz: ['So‘rovda 500 kishi qatnashgan', 'Barcha qatnashchilar bir xil fikrda', 'Natija butun mamlakatni ifodalaydi'], en: ['The survey had 500 participants', 'All participants agreed', 'The results represent the entire country'], ru: ['В опросе участвовали 500 человек', 'Все участники согласились', 'Результаты отражают мнение всей страны'] }, answer: 0, explanation: { uz: 'Faqat 500 ishtirokchi haqidagi ma’lumot aniq berilgan. Qolgan xulosalar uchun dalil yo‘q.', en: 'Only the participant count is stated. The other claims are unsupported.', ru: 'Указано только число участников. Для остальных выводов нет подтверждения.' } },
  ],
  math: [
    { id: 'math-arithmetic', skill: 'Arithmetic', prompt: { uz: '48 ÷ 6 = ?', en: '48 ÷ 6 = ?', ru: '48 ÷ 6 = ?' }, options: { uz: ['6', '8', '9'], en: ['6', '8', '9'], ru: ['6', '8', '9'] }, answer: 1, explanation: { uz: '48 ni 6 ga bo‘lsak 8 chiqadi.', en: '48 divided by 6 equals 8.', ru: '48 разделить на 6 равно 8.' } },
    { id: 'math-fractions', skill: 'Fractions', prompt: { uz: '1/2 + 1/4 = ?', en: '1/2 + 1/4 = ?', ru: '1/2 + 1/4 = ?' }, options: { uz: ['2/6', '3/4', '1/4'], en: ['2/6', '3/4', '1/4'], ru: ['2/6', '3/4', '1/4'] }, answer: 1, explanation: { uz: '1/2 = 2/4. 2/4 + 1/4 = 3/4.', en: 'Rewrite 1/2 as 2/4. Then 2/4 + 1/4 = 3/4.', ru: 'Запишем 1/2 как 2/4. Получаем 2/4 + 1/4 = 3/4.' } },
    { id: 'math-percent', skill: 'Percentages', prompt: { uz: '80 ning 25 foizi qancha?', en: 'What is 25% of 80?', ru: 'Сколько составляет 25% от 80?' }, options: { uz: ['15', '20', '25'], en: ['15', '20', '25'], ru: ['15', '20', '25'] }, answer: 1, explanation: { uz: '25% = 1/4. 80 ÷ 4 = 20.', en: '25% is one quarter. 80 ÷ 4 = 20.', ru: '25% — это четверть. 80 ÷ 4 = 20.' } },
    { id: 'math-equation', skill: 'Algebra', prompt: { uz: 'x + 9 = 14. x = ?', en: 'If x + 9 = 14, what is x?', ru: 'Если x + 9 = 14, чему равен x?' }, options: { uz: ['5', '23', '−5'], en: ['5', '23', '−5'], ru: ['5', '23', '−5'] }, answer: 0, explanation: { uz: '14 dan 9 ni ayiramiz: x = 5.', en: 'Subtract 9 from both sides: x = 5.', ru: 'Вычитаем 9 из обеих частей: x = 5.' } },
    { id: 'math-negative', skill: 'Number Sense', prompt: { uz: 'Qaysi son kattaroq: −3 yoki −7?', en: 'Which number is greater: −3 or −7?', ru: 'Какое число больше: −3 или −7?' }, options: { uz: ['−3', '−7', 'Teng'], en: ['−3', '−7', 'Equal'], ru: ['−3', '−7', 'Равны'] }, answer: 0, explanation: { uz: '−3 soni son chizig‘ida −7 dan o‘ngroqda.', en: '−3 is to the right of −7 on the number line.', ru: '−3 находится правее −7 на числовой прямой.' } },
  ],
}

export function scoreDiagnostic(track: TrackId, answers: number[]): DiagnosticResult {
  const questions = diagnosticQuestions[track]
  const correct = questions.reduce((sum, question, index) => sum + (answers[index] === question.answer ? 1 : 0), 0)
  const percentage = Math.round((correct / questions.length) * 100)
  const level: DiagnosticLevel = correct <= 1 ? 'foundation' : correct <= 3 ? 'developing' : 'strong-foundation'
  return { correct, total: questions.length, percentage, level, recommendedLessonIndex: level === 'foundation' ? 0 : level === 'developing' ? 1 : 2 }
}

export function validateDiagnosticBank(): string[] {
  const errors: string[] = []
  for (const track of ['ielts', 'sat', 'math'] as TrackId[]) {
    const questions = diagnosticQuestions[track]
    if (questions.length < 5) errors.push(track + ': expected at least five questions')
    const ids = new Set<string>()
    questions.forEach((question, index) => {
      if (!question.id || ids.has(question.id)) errors.push(track + ': duplicate or missing question id at ' + index)
      ids.add(question.id)
      if (!question.skill.trim()) errors.push(track + ': missing skill tag at ' + index)
      if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.options.uz.length) errors.push(track + ': invalid answer key at ' + index)
      for (const language of ['uz', 'en', 'ru'] as Language[]) {
        if (!question.prompt[language].trim() || !question.explanation[language].trim() || question.options[language].length < 2) errors.push(track + ': incomplete localization at ' + index + ' (' + language + ')')
        if (question.options[language].length !== question.options.uz.length) errors.push(track + ': inconsistent option count at ' + index + ' (' + language + ')')
      }
    })
  }
  return errors
}
