import type { Lesson, TrackId } from './content.ts'

export const expandedLessons: Record<TrackId, Lesson[]> = {
  ielts: [{
    title: { uz: 'English Foundation: Past Simple', en: 'English Foundations: Past Simple', ru: 'Основы английского: Past Simple' },
    objective: { uz: 'O‘tgan zamonda tugagan ish-harakatlar haqida gapirish.', en: 'Describe completed actions in the past.', ru: 'Говорить о завершённых действиях в прошлом.' },
    explanation: {
      uz: 'Past Simple tugagan o‘tgan ish-harakatlar uchun ishlatiladi. Muntazam fe’llarga odatda -ed qo‘shiladi (work → worked). Noto‘g‘ri fe’llarning shakli o‘zgaradi (go → went). Savol va inkorda did ishlatilganda asosiy fe’l boshlang‘ich shaklda qoladi.',
      en: 'Use the Past Simple for completed past actions. Regular verbs usually take -ed (work → worked). Irregular verbs change form (go → went). In questions and negatives with did, use the base verb.',
      ru: 'Past Simple используется для завершённых действий в прошлом. К правильным глаголам обычно добавляется -ed (work → worked). Неправильные меняют форму (go → went). В вопросах и отрицаниях с did используется начальная форма глагола.',
    },
    example: { uz: 'I visited my aunt yesterday. She went home. Did you study?', en: 'I visited my aunt yesterday. She went home. Did you study?', ru: 'I visited my aunt yesterday. She went home. Did you study?' },
    questions: {
      uz: [
        { prompt: 'Yesterday, we ___ a new lesson.', options: ['study', 'studied', 'studies'], answer: 1, explanation: 'Yesterday o‘tgan vaqtni bildiradi. Study muntazam fe’l, studied shakli ishlatiladi.' },
        { prompt: 'He ___ to the library last week.', options: ['go', 'goed', 'went'], answer: 2, explanation: 'Go noto‘g‘ri fe’l. Uning Past Simple shakli went.' },
        { prompt: '___ she call you yesterday?', options: ['Did', 'Does', 'Was'], answer: 0, explanation: 'Past Simple savolida Did ishlatiladi, asosiy fe’l call shaklida qoladi.' },
      ],
      en: [
        { prompt: 'Yesterday, we ___ a new lesson.', options: ['study', 'studied', 'studies'], answer: 1, explanation: 'Yesterday signals the past. The regular past form of study is studied.' },
        { prompt: 'He ___ to the library last week.', options: ['go', 'goed', 'went'], answer: 2, explanation: 'Go is irregular. Its Past Simple form is went.' },
        { prompt: '___ she call you yesterday?', options: ['Did', 'Does', 'Was'], answer: 0, explanation: 'Use Did to form a Past Simple question; keep the main verb in its base form.' },
      ],
      ru: [
        { prompt: 'Yesterday, we ___ a new lesson.', options: ['study', 'studied', 'studies'], answer: 1, explanation: 'Yesterday указывает на прошлое. Форма study в Past Simple — studied.' },
        { prompt: 'He ___ to the library last week.', options: ['go', 'goed', 'went'], answer: 2, explanation: 'Go — неправильный глагол. Его форма Past Simple — went.' },
        { prompt: '___ she call you yesterday?', options: ['Did', 'Does', 'Was'], answer: 0, explanation: 'Для вопроса в Past Simple используется Did, основной глагол остаётся в начальной форме.' },
      ],
    },
  }],
  sat: [{
    title: { uz: 'SAT Math: linear equations', en: 'SAT Math: linear equations', ru: 'SAT Math: линейные уравнения' },
    objective: { uz: 'Bir o‘zgaruvchili chiziqli tenglamani yechish va javobni tekshirish.', en: 'Solve and verify a linear equation in one variable.', ru: 'Решать и проверять линейное уравнение с одной переменной.' },
    explanation: {
      uz: 'Tenglamaning ikki tomoniga bir xil amalni bajarsak, tenglik saqlanadi. Avval o‘zgaruvchili hadni ajrating, keyin koeffitsiyentga bo‘ling. Javobni dastlabki tenglamaga qo‘yib tekshiring.',
      en: 'An equation stays balanced when you perform the same operation on both sides. Isolate the variable term, divide by its coefficient, then substitute your answer to verify it.',
      ru: 'Равенство сохраняется, если выполнить одинаковое действие с обеими частями. Выделите член с переменной, разделите на коэффициент и проверьте ответ подстановкой.',
    },
    example: { uz: '3x + 5 = 20 → 3x = 15 → x = 5.', en: '3x + 5 = 20 → 3x = 15 → x = 5.', ru: '3x + 5 = 20 → 3x = 15 → x = 5.' },
    questions: {
      uz: [
        { prompt: '2x + 7 = 19. x nechaga teng?', options: ['5', '6', '13'], answer: 1, explanation: '7 ni ayiramiz: 2x = 12. Ikki tomonni 2 ga bo‘lamiz: x = 6.' },
        { prompt: '5x = 35. x ni toping.', options: ['7', '30', '40'], answer: 0, explanation: 'Ikkala tomonni 5 ga bo‘lamiz: x = 35 ÷ 5 = 7.' },
        { prompt: '4(x − 2) = 12. x nechaga teng?', options: ['1', '5', '6'], answer: 1, explanation: '4 ga bo‘lamiz: x − 2 = 3. Demak x = 5.' },
      ],
      en: [
        { prompt: 'If 2x + 7 = 19, what is x?', options: ['5', '6', '13'], answer: 1, explanation: 'Subtract 7: 2x = 12. Divide by 2: x = 6.' },
        { prompt: 'Solve 5x = 35.', options: ['7', '30', '40'], answer: 0, explanation: 'Divide both sides by 5: x = 35 ÷ 5 = 7.' },
        { prompt: 'If 4(x − 2) = 12, what is x?', options: ['1', '5', '6'], answer: 1, explanation: 'Divide by 4: x − 2 = 3. Therefore x = 5.' },
      ],
      ru: [
        { prompt: 'Если 2x + 7 = 19, чему равен x?', options: ['5', '6', '13'], answer: 1, explanation: 'Вычитаем 7: 2x = 12. Делим на 2: x = 6.' },
        { prompt: 'Решите 5x = 35.', options: ['7', '30', '40'], answer: 0, explanation: 'Делим обе части на 5: x = 35 ÷ 5 = 7.' },
        { prompt: 'Если 4(x − 2) = 12, чему равен x?', options: ['1', '5', '6'], answer: 1, explanation: 'Делим на 4: x − 2 = 3. Следовательно, x = 5.' },
      ],
    },
  }],
  math: [{
    title: { uz: 'Math Foundations: manfiy sonlar', en: 'Math Foundations: negative numbers', ru: 'Основы математики: отрицательные числа' },
    objective: { uz: 'Manfiy va musbat sonlarni son chizig‘i orqali taqqoslash va hisoblash.', en: 'Compare and calculate with positive and negative numbers.', ru: 'Сравнивать и вычислять с положительными и отрицательными числами.' },
    explanation: {
      uz: 'Son chizig‘ida o‘ng tomondagi son kattaroq. Manfiy sonlarda nolga yaqinroq son kattaroq: −2 > −5. Bir xil ishorali sonlarni qo‘shishda modullar qo‘shiladi va ishora saqlanadi; turli ishoralarda modullar ayirilib, kattaroq modulning ishorasi olinadi.',
      en: 'Numbers farther right on the number line are greater. Among negative numbers, the one closer to zero is greater: −2 > −5. Add numbers with the same sign by adding absolute values and keeping the sign. With different signs, subtract absolute values and keep the sign of the larger absolute value.',
      ru: 'На числовой прямой число правее больше. Среди отрицательных чисел ближе к нулю — больше: −2 > −5. При сложении чисел с одинаковыми знаками складывают модули и сохраняют знак. При разных знаках вычитают модули и берут знак числа с большим модулем.',
    },
    example: { uz: '−3 + 7 = 4. −4 + (−2) = −6. −2 > −5.', en: '−3 + 7 = 4. −4 + (−2) = −6. −2 > −5.', ru: '−3 + 7 = 4. −4 + (−2) = −6. −2 > −5.' },
    questions: {
      uz: [
        { prompt: 'Qaysi son kattaroq?', options: ['−5', '−2', 'Ikkalasi teng'], answer: 1, explanation: '−2 soni nolga yaqinroq va son chizig‘ida −5 dan o‘ngroqda.' },
        { prompt: '−3 + 8 = ?', options: ['−11', '5', '11'], answer: 1, explanation: 'Ishoralar turlicha: 8 − 3 = 5 va kattaroq modul musbat.' },
        { prompt: '−4 + (−6) = ?', options: ['−10', '2', '10'], answer: 0, explanation: 'Ikkala son ham manfiy. 4 + 6 = 10, natija −10.' },
      ],
      en: [
        { prompt: 'Which number is greater?', options: ['−5', '−2', 'They are equal'], answer: 1, explanation: '−2 is closer to zero and lies to the right of −5 on the number line.' },
        { prompt: 'What is −3 + 8?', options: ['−11', '5', '11'], answer: 1, explanation: 'The signs differ: 8 − 3 = 5, and the larger absolute value is positive.' },
        { prompt: 'What is −4 + (−6)?', options: ['−10', '2', '10'], answer: 0, explanation: 'Both numbers are negative. Add 4 + 6 and keep the negative sign: −10.' },
      ],
      ru: [
        { prompt: 'Какое число больше?', options: ['−5', '−2', 'Они равны'], answer: 1, explanation: '−2 ближе к нулю и находится правее −5 на числовой прямой.' },
        { prompt: 'Чему равно −3 + 8?', options: ['−11', '5', '11'], answer: 1, explanation: 'Знаки разные: 8 − 3 = 5, знак берём у числа с большим модулем.' },
        { prompt: 'Чему равно −4 + (−6)?', options: ['−10', '2', '10'], answer: 0, explanation: 'Оба числа отрицательные. Складываем 4 + 6 и сохраняем минус: −10.' },
      ],
    },
  }],
}
