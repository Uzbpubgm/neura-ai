import { expandedLessons } from './expanded-lessons.ts'

export type Language = 'uz' | 'en' | 'ru'
export type TrackId = 'ielts' | 'sat' | 'math'
export type Question = { prompt: string; options: string[]; answer: number; explanation: string }
export type Lesson = {
  title: Record<Language, string>
  objective: Record<Language, string>
  explanation: Record<Language, string>
  example: Record<Language, string>
  questions: Record<Language, Question[]>
}
export type SavedProgress = { answers: number[]; index: number; complete: boolean; bestScore: number; updatedAt: string }

export const academyLessons: Record<TrackId, Lesson> = {
  ielts: {
    title: { uz: 'English Foundation: am / is / are', en: 'English Foundations: am / is / are', ru: 'Основы английского: am / is / are' },
    objective: { uz: 'I, you, he, she, it, we, they bilan to be fe’lini ishlatish.', en: 'Use the verb “to be” with I, you, he, she, it, we and they.', ru: 'Использовать глагол to be с I, you, he, she, it, we и they.' },
    explanation: {
      uz: 'Hozirgi zamonda to be uch shaklga ega: I am; he/she/it is; you/we/they are. Bu fe’l kimlik, holat yoki joylashuvni aytishda ishlatiladi.',
      en: 'In the present tense, “to be” has three forms: I am; he/she/it is; you/we/they are. Use it to describe identity, condition or location.',
      ru: 'В настоящем времени у to be три формы: I am; he/she/it is; you/we/they are. Глагол описывает личность, состояние или местоположение.',
    },
    example: { uz: 'I am a student. She is happy. They are at school.', en: 'I am a student. She is happy. They are at school.', ru: 'I am a student. She is happy. They are at school.' },
    questions: {
      uz: [
        { prompt: 'I ___ a student.', options: ['am', 'is', 'are'], answer: 0, explanation: 'I olmoshi bilan doim am ishlatiladi.' },
        { prompt: 'They ___ ready.', options: ['is', 'are', 'am'], answer: 1, explanation: 'They ko‘plik olmoshi, shuning uchun are.' },
        { prompt: 'She ___ from Uzbekistan.', options: ['am', 'are', 'is'], answer: 2, explanation: 'He / She / It bilan is ishlatiladi.' },
        { prompt: 'We ___ good friends.', options: ['am', 'is', 'are'], answer: 2, explanation: 'We bilan are ishlatiladi.' },
        { prompt: 'It ___ cold today.', options: ['are', 'is', 'am'], answer: 1, explanation: 'It bilan is ishlatiladi.' },
      ],
      en: [
        { prompt: 'I ___ a student.', options: ['am', 'is', 'are'], answer: 0, explanation: 'Use am with the pronoun I.' },
        { prompt: 'They ___ ready.', options: ['is', 'are', 'am'], answer: 1, explanation: 'They is plural, so use are.' },
        { prompt: 'She ___ from Uzbekistan.', options: ['am', 'are', 'is'], answer: 2, explanation: 'Use is with he, she and it.' },
        { prompt: 'We ___ good friends.', options: ['am', 'is', 'are'], answer: 2, explanation: 'Use are with we.' },
        { prompt: 'It ___ cold today.', options: ['are', 'is', 'am'], answer: 1, explanation: 'Use is with it.' },
      ],
      ru: [
        { prompt: 'I ___ a student.', options: ['am', 'is', 'are'], answer: 0, explanation: 'С местоимением I используется am.' },
        { prompt: 'They ___ ready.', options: ['is', 'are', 'am'], answer: 1, explanation: 'They — множественное число, поэтому are.' },
        { prompt: 'She ___ from Uzbekistan.', options: ['am', 'are', 'is'], answer: 2, explanation: 'С he, she и it используется is.' },
        { prompt: 'We ___ good friends.', options: ['am', 'is', 'are'], answer: 2, explanation: 'С we используется are.' },
        { prompt: 'It ___ cold today.', options: ['are', 'is', 'am'], answer: 1, explanation: 'С it используется is.' },
      ],
    },
  },
  sat: {
    title: { uz: 'SAT Reading & Writing: bog‘lovchi so‘zlar', en: 'SAT Reading & Writing: transitions', ru: 'SAT Reading & Writing: слова-связки' },
    objective: { uz: 'Gaplar orasidagi mantiqiy munosabatga mos bog‘lovchini tanlash.', en: 'Choose a transition that matches the logical relationship between sentences.', ru: 'Выбирать связующее слово по логической связи между предложениями.' },
    explanation: {
      uz: 'However qarama-qarshilikni, therefore natijani, similarly o‘xshashlikni bildiradi. SAT savollarida so‘z tarjimasidan tashqari gaplar orasidagi mantiqiy bog‘lanishni aniqlang.',
      en: 'However introduces contrast, therefore signals a result, and similarly shows a comparison. Identify the logical relationship between the sentences, not just a word translation.',
      ru: 'However вводит противопоставление, therefore указывает на следствие, а similarly — на сходство. Определяйте логическую связь между предложениями.',
    },
    example: {
      uz: 'The route looked shorter. However, it took longer because of traffic.',
      en: 'The route looked shorter. However, it took longer because of traffic.',
      ru: 'The route looked shorter. However, it took longer because of traffic.',
    },
    questions: {
      uz: [
        { prompt: 'The first experiment failed. ___, the second produced clear results.', options: ['Therefore', 'However', 'Similarly'], answer: 1, explanation: 'Ikkinchi tajriba birinchisidan farqli natija berdi. However kontrastni bildiradi.' },
        { prompt: 'The sample was contaminated; ___, the team repeated the test.', options: ['therefore', 'however', 'for example'], answer: 0, explanation: 'Testni takrorlash ifloslanishning natijasi. Therefore natijani bildiradi.' },
        { prompt: 'Both articles discuss climate policy. ___, they reach different conclusions.', options: ['Similarly', 'Moreover', 'Nevertheless'], answer: 2, explanation: 'Mavzu bir xil, xulosalar esa farqli. Nevertheless kontrastni bildiradi.' },
        { prompt: 'The new model uses less energy. ___, it produces fewer emissions.', options: ['However', 'Furthermore', 'Otherwise'], answer: 1, explanation: 'Ikkinchi gap qo‘shimcha ijobiy ma’lumot beradi. Furthermore qo‘shimcha fikr kiritadi.' },
        { prompt: 'The data were incomplete. ___, the researchers repeated the survey.', options: ['Therefore', 'Similarly', 'For example'], answer: 0, explanation: 'So‘rovni takrorlash ma’lumotlar to‘liq bo‘lmagani sababli amalga oshirildi. Therefore natijani bildiradi.' },
      ],
      en: [
        { prompt: 'The first experiment failed. ___, the second produced clear results.', options: ['Therefore', 'However', 'Similarly'], answer: 1, explanation: 'The second result contrasts with the first. However signals contrast.' },
        { prompt: 'The sample was contaminated; ___, the team repeated the test.', options: ['therefore', 'however', 'for example'], answer: 0, explanation: 'Repeating the test is a result. Therefore signals a result.' },
        { prompt: 'Both articles discuss climate policy. ___, they reach different conclusions.', options: ['Similarly', 'Moreover', 'Nevertheless'], answer: 2, explanation: 'The topic is shared but the conclusions differ. Nevertheless signals contrast.' },
        { prompt: 'The new model uses less energy. ___, it produces fewer emissions.', options: ['However', 'Furthermore', 'Otherwise'], answer: 1, explanation: 'The second sentence adds another benefit. Furthermore introduces an additional point.' },
        { prompt: 'The data were incomplete. ___, the researchers repeated the survey.', options: ['Therefore', 'Similarly', 'For example'], answer: 0, explanation: 'The survey was repeated as a result of incomplete data. Therefore signals a result.' },
      ],
      ru: [
        { prompt: 'The first experiment failed. ___, the second produced clear results.', options: ['Therefore', 'However', 'Similarly'], answer: 1, explanation: 'Второй результат противопоставлен первому. However показывает контраст.' },
        { prompt: 'The sample was contaminated; ___, the team repeated the test.', options: ['therefore', 'however', 'for example'], answer: 0, explanation: 'Повтор теста является следствием. Therefore указывает на результат.' },
        { prompt: 'Both articles discuss climate policy. ___, they reach different conclusions.', options: ['Similarly', 'Moreover', 'Nevertheless'], answer: 2, explanation: 'Тема общая, но выводы разные. Nevertheless показывает контраст.' },
        { prompt: 'The new model uses less energy. ___, it produces fewer emissions.', options: ['However', 'Furthermore', 'Otherwise'], answer: 1, explanation: 'Второе предложение добавляет ещё одно преимущество. Furthermore вводит дополнительную мысль.' },
        { prompt: 'The data were incomplete. ___, the researchers repeated the survey.', options: ['Therefore', 'Similarly', 'For example'], answer: 0, explanation: 'Опрос повторили из-за неполных данных. Therefore указывает на результат.' },
      ],
    },
  },
  math: {
    title: { uz: 'Math Foundations: kasrlar', en: 'Math Foundations: fractions', ru: 'Основы математики: дроби' },
    objective: { uz: 'Kasrlarni qo‘shish va kasr, o‘nli kasr hamda foiz o‘rtasidagi bog‘lanishni tushunish.', en: 'Add fractions and connect fractions, decimals and percentages.', ru: 'Складывать дроби и понимать связь дробей, десятичных чисел и процентов.' },
    explanation: {
      uz: 'Maxraj butun nechta teng qismga bo‘linganini ko‘rsatadi. Maxrajlar teng bo‘lsa, suratlarni qo‘shamiz va maxrajni o‘zgartirmaymiz.',
      en: 'The denominator tells how many equal parts make a whole. With a common denominator, add the numerators and keep the denominator unchanged.',
      ru: 'Знаменатель показывает, на сколько равных частей разделено целое. При одинаковых знаменателях складываем числители, а знаменатель сохраняем.',
    },
    example: { uz: '1/2 + 1/4 = 2/4 + 1/4 = 3/4. 25% = 1/4 = 0.25.', en: '1/2 + 1/4 = 2/4 + 1/4 = 3/4. 25% = 1/4 = 0.25.', ru: '1/2 + 1/4 = 2/4 + 1/4 = 3/4. 25% = 1/4 = 0.25.' },
    questions: {
      uz: [
        { prompt: '1/2 + 1/4 = ?', options: ['2/6', '3/4', '1/4'], answer: 1, explanation: '1/2 ni 2/4 ko‘rinishida yozamiz. 2/4 + 1/4 = 3/4.' },
        { prompt: '20 ning 3/5 qismi nechaga teng?', options: ['8', '12', '15'], answer: 1, explanation: 'Avval 20 ÷ 5 = 4. Keyin 4 × 3 = 12.' },
        { prompt: '0.25 necha foiz?', options: ['2.5%', '25%', '250%'], answer: 1, explanation: 'Foizga aylantirish uchun 0.25 × 100 = 25%.' },
        { prompt: '3/4 ning o‘nli kasr ko‘rinishi qaysi?', options: ['0.34', '0.75', '0.25'], answer: 1, explanation: '3 ÷ 4 = 0.75.' },
        { prompt: '2/3 + 1/3 = ?', options: ['1', '3/6', '2/6'], answer: 0, explanation: 'Maxrajlar bir xil: 2/3 + 1/3 = 3/3 = 1.' },
      ],
      en: [
        { prompt: '1/2 + 1/4 = ?', options: ['2/6', '3/4', '1/4'], answer: 1, explanation: 'Rewrite 1/2 as 2/4. Then 2/4 + 1/4 = 3/4.' },
        { prompt: 'What is 3/5 of 20?', options: ['8', '12', '15'], answer: 1, explanation: 'First calculate 20 ÷ 5 = 4, then 4 × 3 = 12.' },
        { prompt: 'What percentage is 0.25?', options: ['2.5%', '25%', '250%'], answer: 1, explanation: 'Multiply 0.25 by 100 to get 25%.' },
        { prompt: 'Which decimal equals 3/4?', options: ['0.34', '0.75', '0.25'], answer: 1, explanation: '3 divided by 4 equals 0.75.' },
        { prompt: '2/3 + 1/3 = ?', options: ['1', '3/6', '2/6'], answer: 0, explanation: 'The denominators match: 2/3 + 1/3 = 3/3 = 1.' },
      ],
      ru: [
        { prompt: '1/2 + 1/4 = ?', options: ['2/6', '3/4', '1/4'], answer: 1, explanation: 'Запишем 1/2 как 2/4. Тогда 2/4 + 1/4 = 3/4.' },
        { prompt: 'Чему равны 3/5 от 20?', options: ['8', '12', '15'], answer: 1, explanation: 'Сначала 20 ÷ 5 = 4, затем 4 × 3 = 12.' },
        { prompt: 'Сколько процентов составляет 0.25?', options: ['2.5%', '25%', '250%'], answer: 1, explanation: 'Умножаем 0.25 на 100 и получаем 25%.' },
        { prompt: 'Какая десятичная дробь равна 3/4?', options: ['0.34', '0.75', '0.25'], answer: 1, explanation: '3 разделить на 4 равно 0.75.' },
        { prompt: '2/3 + 1/3 = ?', options: ['1', '3/6', '2/6'], answer: 0, explanation: 'Знаменатели одинаковые: 2/3 + 1/3 = 3/3 = 1.' },
      ],
    },
  },
}


const extraLessons: Record<TrackId, Lesson[]> = {
  ielts: [{
    title: { uz: 'English Foundation: a / an / the', en: 'English Foundations: a / an / the', ru: 'Основы английского: a / an / the' },
    objective: { uz: 'Noaniq va aniq artikllarni sodda gaplarda tanlash.', en: 'Choose indefinite and definite articles in simple sentences.', ru: 'Выбирать неопределённые и определённый артикли в простых предложениях.' },
    explanation: {
      uz: 'A undosh tovush bilan boshlanadigan birlik sanaladigan ot oldidan keladi: a book. An unli tovushdan oldin ishlatiladi: an apple. The esa aniq, suhbatdoshga ma’lum narsa haqida gapirganda ishlatiladi: the sun.',
      en: 'Use “a” before a singular countable noun beginning with a consonant sound: a book. Use “an” before a vowel sound: an apple. Use “the” for something specific or already known: the sun.',
      ru: 'A ставится перед исчисляемым существительным в единственном числе с согласным звуком: a book. An — перед гласным звуком: an apple. The — когда речь о конкретном или уже известном предмете: the sun.',
    },
    example: { uz: 'a book · an orange · the moon', en: 'a book · an orange · the moon', ru: 'a book · an orange · the moon' },
    questions: {
      uz: [
        { prompt: 'I saw ___ elephant at the zoo.', options: ['a', 'an', 'the'], answer: 1, explanation: 'Elephant unli tovush bilan boshlanadi, shuning uchun an.' },
        { prompt: 'She is ___ teacher.', options: ['a', 'an', 'the'], answer: 0, explanation: 'Teacher undosh tovush bilan boshlanadi va birinchi marta aytilmoqda: a teacher.' },
        { prompt: '___ sun is bright today.', options: ['A', 'An', 'The'], answer: 2, explanation: 'Quyosh yagona va aniq obyekt sifatida tilga olinadi: the sun.' },
      ],
      en: [
        { prompt: 'I saw ___ elephant at the zoo.', options: ['a', 'an', 'the'], answer: 1, explanation: 'Elephant begins with a vowel sound, so use an.' },
        { prompt: 'She is ___ teacher.', options: ['a', 'an', 'the'], answer: 0, explanation: 'Teacher begins with a consonant sound and is mentioned generally: a teacher.' },
        { prompt: '___ sun is bright today.', options: ['A', 'An', 'The'], answer: 2, explanation: 'The sun is a unique, specific object, so use the.' },
      ],
      ru: [
        { prompt: 'I saw ___ elephant at the zoo.', options: ['a', 'an', 'the'], answer: 1, explanation: 'Elephant начинается с гласного звука, поэтому используется an.' },
        { prompt: 'She is ___ teacher.', options: ['a', 'an', 'the'], answer: 0, explanation: 'Teacher начинается с согласного звука: a teacher.' },
        { prompt: '___ sun is bright today.', options: ['A', 'An', 'The'], answer: 2, explanation: 'Солнце — конкретный уникальный объект: the sun.' },
      ],
    },
  }, {
    title: { uz: 'English Foundation: Present Simple', en: 'English Foundations: Present Simple', ru: 'Основы английского: Present Simple' },
    objective: { uz: 'Present Simple’da odatiy ish-harakatlar va he/she/it qo‘shimchasini tushunish.', en: 'Describe routines and use the third-person singular form in the Present Simple.', ru: 'Описывать привычки и использовать форму третьего лица в Present Simple.' },
    explanation: {
      uz: 'Present Simple odatlar va doimiy holatlar uchun ishlatiladi. I/you/we/they bilan fe’lning oddiy shakli keladi. He/she/it bilan odatda -s yoki -es qo‘shiladi: work → works.',
      en: 'Use the Present Simple for routines and facts. Use the base verb with I/you/we/they. Add -s or -es with he/she/it: work → works.',
      ru: 'Present Simple используется для привычек и фактов. С I/you/we/they ставится начальная форма глагола. С he/she/it обычно добавляется -s или -es: work → works.',
    },
    example: { uz: 'I study English. She studies English every day.', en: 'I study English. She studies English every day.', ru: 'I study English. She studies English every day.' },
    questions: {
      uz: [
        { prompt: 'He ___ football every Saturday.', options: ['play', 'plays', 'playing'], answer: 1, explanation: 'He bilan Present Simple’da fe’lga -s qo‘shiladi: plays.' },
        { prompt: 'They ___ to school by bus.', options: ['go', 'goes', 'going'], answer: 0, explanation: 'They bilan fe’lning oddiy shakli ishlatiladi: go.' },
        { prompt: 'My sister ___ English.', options: ['study', 'studies', 'studying'], answer: 1, explanation: 'She/my sister bilan study → studies bo‘ladi.' },
      ],
      en: [
        { prompt: 'He ___ football every Saturday.', options: ['play', 'plays', 'playing'], answer: 1, explanation: 'Add -s to the verb with he in the Present Simple: plays.' },
        { prompt: 'They ___ to school by bus.', options: ['go', 'goes', 'going'], answer: 0, explanation: 'Use the base form with they: go.' },
        { prompt: 'My sister ___ English.', options: ['study', 'studies', 'studying'], answer: 1, explanation: 'My sister is third-person singular: study becomes studies.' },
      ],
      ru: [
        { prompt: 'He ___ football every Saturday.', options: ['play', 'plays', 'playing'], answer: 1, explanation: 'С he в Present Simple к глаголу добавляется -s: plays.' },
        { prompt: 'They ___ to school by bus.', options: ['go', 'goes', 'going'], answer: 0, explanation: 'С they используется начальная форма: go.' },
        { prompt: 'My sister ___ English.', options: ['study', 'studies', 'studying'], answer: 1, explanation: 'My sister — третье лицо единственного числа: study превращается в studies.' },
      ],
    },
  }],
  sat: [{
    title: { uz: 'SAT Reading: words in context', en: 'SAT Reading: words in context', ru: 'SAT Reading: значение слов в контексте' },
    objective: { uz: 'So‘z ma’nosini gapdagi dalillar orqali aniqlash.', en: 'Determine a word’s meaning from contextual clues.', ru: 'Определять значение слова по подсказкам в контексте.' },
    explanation: {
      uz: 'SAT’da so‘zning eng ko‘p uchraydigan tarjimasini tanlash shart emas. Gap va paragrafdagi dalillar aynan qaysi ma’no mos kelishini ko‘rsatadi. So‘zni o‘rniga variantni qo‘yib, gap ma’nosini tekshiring.',
      en: 'On the SAT, do not choose a meaning just because it is common. Use clues in the sentence and passage, then substitute the option to check whether the meaning fits.',
      ru: 'На SAT не выбирайте значение только потому, что оно часто встречается. Используйте подсказки в предложении и тексте, затем подставьте вариант и проверьте смысл.',
    },
    example: {
      uz: 'The explanation was concise; it used only a few words. Concise = brief.',
      en: 'The explanation was concise; it used only a few words. Concise = brief.',
      ru: 'The explanation was concise; it used only a few words. Concise = brief.',
    },
    questions: {
      uz: [
        { prompt: 'The scientist’s explanation was concise; it used very few words. “Concise” most nearly means:', options: ['brief', 'confusing', 'detailed'], answer: 0, explanation: '“Used very few words” kontekstdagi dalil. Concise — qisqa va lo‘nda.' },
        { prompt: 'The bridge was fragile, so heavy vehicles were not allowed to cross. “Fragile” most nearly means:', options: ['new', 'easily damaged', 'very long'], answer: 1, explanation: 'Og‘ir transport cheklangani ko‘prik oson shikastlanishi mumkinligini anglatadi. Fragile — mo‘rt.' },
        { prompt: 'The author challenges the conventional view shared by many historians. “Conventional” most nearly means:', options: ['widely accepted', 'recently invented', 'scientifically impossible'], answer: 0, explanation: '“Shared by many historians” dalili conventional — odatda qabul qilingan degani.' },
      ],
      en: [
        { prompt: 'The scientist’s explanation was concise; it used very few words. “Concise” most nearly means:', options: ['brief', 'confusing', 'detailed'], answer: 0, explanation: '“Used very few words” is the clue. Concise means brief and clear.' },
        { prompt: 'The bridge was fragile, so heavy vehicles were not allowed to cross. “Fragile” most nearly means:', options: ['new', 'easily damaged', 'very long'], answer: 1, explanation: 'The restriction suggests the bridge could be damaged easily. Fragile means delicate.' },
        { prompt: 'The author challenges the conventional view shared by many historians. “Conventional” most nearly means:', options: ['widely accepted', 'recently invented', 'scientifically impossible'], answer: 0, explanation: '“Shared by many historians” indicates a widely accepted view.' },
      ],
      ru: [
        { prompt: 'The scientist’s explanation was concise; it used very few words. “Concise” most nearly means:', options: ['brief', 'confusing', 'detailed'], answer: 0, explanation: 'Подсказка — “used very few words”. Concise означает краткий и ясный.' },
        { prompt: 'The bridge was fragile, so heavy vehicles were not allowed to cross. “Fragile” most nearly means:', options: ['new', 'easily damaged', 'very long'], answer: 1, explanation: 'Ограничение показывает, что мост легко повредить. Fragile означает хрупкий.' },
        { prompt: 'The author challenges the conventional view shared by many historians. “Conventional” most nearly means:', options: ['widely accepted', 'recently invented', 'scientifically impossible'], answer: 0, explanation: 'Фраза “shared by many historians” указывает на общепринятое мнение.' },
      ],
    },
  }, {
    title: { uz: 'SAT Reading: command of evidence', en: 'SAT Reading: command of evidence', ru: 'SAT Reading: подтверждение выводов текстом' },
    objective: { uz: 'Matndagi aniq dalil qaysi xulosani qo‘llab-quvvatlashini topish.', en: 'Identify the evidence that best supports a claim.', ru: 'Находить доказательство, которое лучше всего подтверждает утверждение.' },
    explanation: {
      uz: 'Avval savoldagi xulosani aniqlang. Keyin faqat matnda bevosita aytilgan ma’lumotga tayaning. Javob matndan kuchliroq da’vo qilmasligi kerak.',
      en: 'Identify the claim first, then choose evidence directly supported by the passage. The answer must not make a stronger claim than the text.',
      ru: 'Сначала определите утверждение, затем выберите доказательство, прямо подтверждаемое текстом. Ответ не должен утверждать больше, чем сказано в тексте.',
    },
    example: {
      uz: 'Passage: The new schedule reduced average waiting time from 18 minutes to 11 minutes. Claim: waiting time decreased. Evidence: 18 → 11 minutes.',
      en: 'Passage: The new schedule reduced average waiting time from 18 minutes to 11 minutes. Claim: waiting time decreased. Evidence: 18 → 11 minutes.',
      ru: 'Passage: The new schedule reduced average waiting time from 18 minutes to 11 minutes. Claim: waiting time decreased. Evidence: 18 → 11 minutes.',
    },
    questions: {
      uz: [
        { prompt: 'Claim: the new schedule reduced waiting time. Which evidence best supports it?', options: ['The schedule has five pages.', 'Average waiting time fell from 18 to 11 minutes.', 'The office moved to a new building.'], answer: 1, explanation: 'Faqat ikkinchi variant kutish vaqti kamayganini bevosita ko‘rsatadi.' },
        { prompt: 'Claim: the plant grows faster in sunlight. Which evidence is strongest?', options: ['Plants are often green.', 'The sunny group grew 4 cm; the shaded group grew 1 cm.', 'The pots were made of clay.'], answer: 1, explanation: 'O‘sish natijalari ikki guruhni to‘g‘ridan-to‘g‘ri taqqoslaydi.' },
        { prompt: 'Claim: most surveyed students prefer the library. Which result supports it?', options: ['52 of 80 students chose the library.', 'The library has three floors.', 'The survey was printed on blue paper.'], answer: 0, explanation: '52/80 ko‘pchilikni tashkil etadi va xulosani to‘g‘ridan-to‘g‘ri qo‘llaydi.' },
      ],
      en: [
        { prompt: 'Claim: the new schedule reduced waiting time. Which evidence best supports it?', options: ['The schedule has five pages.', 'Average waiting time fell from 18 to 11 minutes.', 'The office moved to a new building.'], answer: 1, explanation: 'Only the second choice directly shows a reduction in waiting time.' },
        { prompt: 'Claim: the plant grows faster in sunlight. Which evidence is strongest?', options: ['Plants are often green.', 'The sunny group grew 4 cm; the shaded group grew 1 cm.', 'The pots were made of clay.'], answer: 1, explanation: 'The measured growth directly compares the two groups.' },
        { prompt: 'Claim: most surveyed students prefer the library. Which result supports it?', options: ['52 of 80 students chose the library.', 'The library has three floors.', 'The survey was printed on blue paper.'], answer: 0, explanation: '52 out of 80 is a majority and directly supports the claim.' },
      ],
      ru: [
        { prompt: 'Claim: the new schedule reduced waiting time. Which evidence best supports it?', options: ['The schedule has five pages.', 'Average waiting time fell from 18 to 11 minutes.', 'The office moved to a new building.'], answer: 1, explanation: 'Только второй вариант прямо показывает сокращение времени ожидания.' },
        { prompt: 'Claim: the plant grows faster in sunlight. Which evidence is strongest?', options: ['Plants are often green.', 'The sunny group grew 4 cm; the shaded group grew 1 cm.', 'The pots were made of clay.'], answer: 1, explanation: 'Измерения роста напрямую сравнивают две группы.' },
        { prompt: 'Claim: most surveyed students prefer the library. Which result supports it?', options: ['52 of 80 students chose the library.', 'The library has three floors.', 'The survey was printed on blue paper.'], answer: 0, explanation: '52 из 80 — большинство, и это прямо подтверждает утверждение.' },
      ],
    },
  }],
  math: [{
    title: { uz: 'Math Foundations: o‘nli kasrlar va foizlar', en: 'Math Foundations: decimals and percentages', ru: 'Основы математики: десятичные дроби и проценты' },
    objective: { uz: 'O‘nli kasrlarni qo‘shish va foizli miqdorni hisoblash.', en: 'Add decimals and calculate a percentage of a quantity.', ru: 'Складывать десятичные дроби и вычислять процент от числа.' },
    explanation: {
      uz: 'O‘nli kasrlarni qo‘shishda vergullarni bir ustunga tekislang. Foizni hisoblashda foizni 100 ga bo‘lib, songa ko‘paytiring: 35% × 200 = 0.35 × 200.',
      en: 'When adding decimals, align the decimal points. To find a percentage of a quantity, convert the percent to a decimal and multiply: 35% of 200 = 0.35 × 200.',
      ru: 'При сложении десятичных дробей выравнивайте запятые. Чтобы найти процент от числа, переведите процент в десятичную дробь и умножьте: 35% от 200 = 0.35 × 200.',
    },
    example: { uz: '0.6 + 0.25 = 0.85. 35% of 200 = 0.35 × 200 = 70.', en: '0.6 + 0.25 = 0.85. 35% of 200 = 0.35 × 200 = 70.', ru: '0.6 + 0.25 = 0.85. 35% of 200 = 0.35 × 200 = 70.' },
    questions: {
      uz: [
        { prompt: '0.6 + 0.25 = ?', options: ['0.31', '0.85', '0.65'], answer: 1, explanation: '0.60 + 0.25 = 0.85. Vergullar bir ustunda turishi kerak.' },
        { prompt: '200 ning 35% i nechaga teng?', options: ['35', '70', '85'], answer: 1, explanation: '35% = 0.35. 0.35 × 200 = 70.' },
        { prompt: '1.2 × 10 = ?', options: ['1.20', '12', '120'], answer: 1, explanation: '10 ga ko‘paytirganda vergul bir xona o‘ngga siljiydi: 12.' },
      ],
      en: [
        { prompt: '0.6 + 0.25 = ?', options: ['0.31', '0.85', '0.65'], answer: 1, explanation: 'Write 0.6 as 0.60. Then 0.60 + 0.25 = 0.85.' },
        { prompt: 'What is 35% of 200?', options: ['35', '70', '85'], answer: 1, explanation: '35% = 0.35. Then 0.35 × 200 = 70.' },
        { prompt: '1.2 × 10 = ?', options: ['1.20', '12', '120'], answer: 1, explanation: 'Multiplying by 10 moves the decimal point one place to the right: 12.' },
      ],
      ru: [
        { prompt: '0.6 + 0.25 = ?', options: ['0.31', '0.85', '0.65'], answer: 1, explanation: 'Запишем 0.6 как 0.60. Тогда 0.60 + 0.25 = 0.85.' },
        { prompt: 'Сколько составляет 35% от 200?', options: ['35', '70', '85'], answer: 1, explanation: '35% = 0.35. Затем 0.35 × 200 = 70.' },
        { prompt: '1.2 × 10 = ?', options: ['1.20', '12', '120'], answer: 1, explanation: 'При умножении на 10 запятая сдвигается на один знак вправо: 12.' },
      ],
    },
  }, {
    title: { uz: 'Math Foundations: nisbatlar', en: 'Math Foundations: ratios', ru: 'Основы математики: отношения' },
    objective: { uz: 'Nisbatni qisqartirish va teng nisbatlarni aniqlash.', en: 'Simplify ratios and identify equivalent ratios.', ru: 'Сокращать отношения и находить равные отношения.' },
    explanation: {
      uz: 'Nisbat ikki miqdorni taqqoslaydi. 6:9 nisbatining ikkala qismini 3 ga bo‘lsak, 2:3 hosil bo‘ladi. Nisbatning ikkala tomonini bir xil nol bo‘lmagan songa ko‘paytirish yoki bo‘lish qiymatni saqlaydi.',
      en: 'A ratio compares two quantities. Divide both parts of 6:9 by 3 to get 2:3. Multiplying or dividing both parts by the same non-zero number keeps the ratio equivalent.',
      ru: 'Отношение сравнивает две величины. Разделив обе части 6:9 на 3, получим 2:3. Умножение или деление обеих частей на одно и то же ненулевое число сохраняет отношение.',
    },
    example: { uz: '6:9 = 2:3. If 2 parts represent 10, then 1 part = 5.', en: '6:9 = 2:3. If 2 parts represent 10, then 1 part = 5.', ru: '6:9 = 2:3. If 2 parts represent 10, then 1 part = 5.' },
    questions: {
      uz: [
        { prompt: '12:18 nisbatini qisqartiring.', options: ['2:3', '3:2', '6:9'], answer: 0, explanation: '12 va 18 ni 6 ga bo‘lamiz: 2:3.' },
        { prompt: 'Qaysi nisbat 3:4 ga teng?', options: ['6:10', '9:12', '12:9'], answer: 1, explanation: '3:4 ning ikkala qismini 3 ga ko‘paytirsak 9:12 bo‘ladi.' },
        { prompt: '2:5 nisbatida jami 21 qism bo‘lsa, 2 qismga nechta birlik to‘g‘ri keladi?', options: ['6', '7', '14'], answer: 0, explanation: 'Jami qismlar 2+5=7. Har bir qism 21÷7=3, demak 2 qism 6.' },
      ],
      en: [
        { prompt: 'Simplify the ratio 12:18.', options: ['2:3', '3:2', '6:9'], answer: 0, explanation: 'Divide both 12 and 18 by 6 to get 2:3.' },
        { prompt: 'Which ratio is equivalent to 3:4?', options: ['6:10', '9:12', '12:9'], answer: 1, explanation: 'Multiply both parts of 3:4 by 3 to get 9:12.' },
        { prompt: 'In a 2:5 ratio, there are 21 units in total. How many units are in the 2-part group?', options: ['6', '7', '14'], answer: 0, explanation: 'There are 7 total parts. Each part is 21 ÷ 7 = 3, so 2 parts equal 6.' },
      ],
      ru: [
        { prompt: 'Сократите отношение 12:18.', options: ['2:3', '3:2', '6:9'], answer: 0, explanation: 'Делим 12 и 18 на 6 и получаем 2:3.' },
        { prompt: 'Какое отношение равно 3:4?', options: ['6:10', '9:12', '12:9'], answer: 1, explanation: 'Умножаем обе части 3:4 на 3 и получаем 9:12.' },
        { prompt: 'В отношении 2:5 всего 21 единица. Сколько единиц приходится на группу из 2 частей?', options: ['6', '7', '14'], answer: 0, explanation: 'Всего 7 частей. Одна часть равна 21 ÷ 7 = 3, две части — 6.' },
      ],
    },
  }],
}
 
export function getAcademyLessons(track: TrackId): Lesson[] {
  return [academyLessons[track], ...extraLessons[track], ...expandedLessons[track]]
}

export function isValidSavedProgress(track: TrackId, lessonIndex: number, value: unknown): value is SavedProgress {
  if (!value || typeof value !== 'object') return false
  const candidate = value as Partial<SavedProgress>
  const lesson = getAcademyLessons(track)[lessonIndex]
  if (!lesson) return false
  const questionCount = lesson.questions.uz.length
  if (!Array.isArray(candidate.answers) || candidate.answers.length > questionCount) return false
  if (candidate.answers.some((answer, index) => !Number.isInteger(answer) || Number(answer) < 0 || Number(answer) >= lesson.questions.uz[index].options.length)) return false
  if (!Number.isInteger(candidate.index) || Number(candidate.index) < 0 || Number(candidate.index) >= questionCount) return false
  if (candidate.answers.length < Number(candidate.index) || candidate.answers.length > Number(candidate.index) + 1) return false
  if (!Number.isInteger(candidate.bestScore) || Number(candidate.bestScore) < 0 || Number(candidate.bestScore) > questionCount) return false
  if (typeof candidate.complete !== 'boolean' || typeof candidate.updatedAt !== 'string' || !Number.isFinite(Date.parse(candidate.updatedAt))) return false
  if (candidate.complete && (candidate.answers.length !== questionCount || candidate.index !== questionCount - 1)) return false
  return true
}

export function scoreAcademyAnswers(track: TrackId, language: Language, answers: number[], lessonIndex = 0): number {
  const questions = getAcademyLessons(track)[lessonIndex]?.questions[language] ?? []
  return answers.reduce((total, answer, index) => total + (answer === questions[index]?.answer ? 1 : 0), 0)
}

export function validateAcademyLessons(): string[] {
  const errors: string[] = []
  for (const track of ['ielts', 'sat', 'math'] as TrackId[]) {
    getAcademyLessons(track).forEach((lesson, lessonIndex) => {
      for (const language of ['uz', 'en', 'ru'] as Language[]) {
        const prefix = track + ':lesson-' + lessonIndex + ':' + language + ':'
        if (!lesson.title[language].trim() || !lesson.objective[language].trim() || !lesson.explanation[language].trim() || !lesson.example[language].trim()) {
          errors.push(prefix + ' missing lesson text')
        }
        const questions = lesson.questions[language]
        if (questions.length < 3) errors.push(prefix + ' fewer than three questions')
        questions.forEach((question, index) => {
          if (!question.prompt.trim() || question.options.length < 2 || question.options.some(option => !option.trim())) errors.push(prefix + ' invalid question ' + index)
          if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer >= question.options.length) errors.push(prefix + ' invalid answer key ' + index)
          if (new Set(question.options).size !== question.options.length) errors.push(prefix + ' duplicate options ' + index)
          if (!question.explanation.trim()) errors.push(prefix + ' missing explanation ' + index)
        })
      }
    })
  }
  return errors
}

