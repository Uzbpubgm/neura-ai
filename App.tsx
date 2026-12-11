import { useEffect, useRef, useState } from 'react'
import type { ChangeEvent, FormEvent, ReactNode } from 'react'
import { LearningAcademy } from './LearningAcademy'

type Tab = 'home' | 'discover' | 'history' | 'profile'

type Language = 'uz' | 'en' | 'ru'
type ImageStyle = 'auto' | 'photo' | '3d' | 'anime' | 'illustration'
const COPY: Record<Language, Record<string, string>> = {
  uz: {
    'Appearance':'Ko‘rinish',
    'Upload a text file':'Matnli fayl yuklash',
    'Supported: TXT, MD, CSV · up to 1 MB':'TXT, MD, CSV · 1 MB gacha',
    'File loaded':'Fayl yuklandi',
    'File is too large. Maximum size is 1 MB.':'Fayl hajmi katta. Maksimal hajm 1 MB.',
    'Unsupported file type. Choose TXT, MD or CSV.':'Fayl turi qo‘llanmaydi. TXT, MD yoki CSV tanlang.',
    'Could not read this file.':'Faylni o‘qib bo‘lmadi.',
    'The file is empty.':'Fayl bo‘sh.',
    'File text exceeds the 6000 character limit.':'Fayl matni 6000 belgidan oshadi.',
    'Remove file':'Faylni olib tashlash',
    'Home screen shortcut':'Bosh ekran yorlig‘i',
    'Add NEURA to home screen':'NEURA’ni bosh ekranga qo‘shish',
    'NEURA is already on your home screen.':'NEURA bosh ekraningizga qo‘shilgan.',
    'This Telegram version or device does not support home screen shortcuts.':'Bu Telegram versiyasi yoki qurilma bosh ekran yorliqlarini qo‘llab-quvvatlamaydi.',
    'Telegram cannot confirm whether the shortcut is already added.':'Telegram yorliq avval qo‘shilganini tasdiqlay olmaydi.',
    'Checking shortcut status…':'Yorliq holati tekshirilmoqda…',
    'Add NEURA for faster access from your device.':'NEURA’ni qurilmangizdan tezroq ochish uchun bosh ekranga qo‘shing.',
    'Response style':'Javob uslubi',
    'Concise':'Qisqa',
    'Balanced':'Muvozanatli',
    'Detailed':'Batafsil',
    'Controls how much detail NEURA uses in its replies.':'NEURA javoblaridagi tafsilotlar miqdorini boshqaradi.',
    'Context memory':'Suhbat konteksti',
    'When off, AI replies do not use earlier messages in this chat.':'O‘chirilsa, AI shu suhbatdagi oldingi xabarlarni hisobga olmaydi.',
    'Custom instructions':'Shaxsiy ko‘rsatmalar',
    'Example: Keep answers concise and explain technical terms simply.':'Masalan: Qisqa javob ber va murakkab atamalarni sodda tushuntir.',
    'Saved on this device and applied to new AI replies.':'Bu qurilmada saqlanadi va yangi AI javoblariga qo‘llanadi.',
    'Automatic':'Avtomatik',
    'Light':'Yorug‘',
    'Dark':'Qorong‘i',
    'Automatic follows Telegram theme. Light and Dark override it.':'Avtomatik Telegram mavzusiga moslashadi. Yorug‘ va qorong‘i rejim uni almashtiradi.',
    'AI vosital':'AI vositalari',
    'AI Chat':'AI suhbat',
    'AI Image':'AI rasm',
    'AI Voice':'AI ovoz',
    'AI Documents':'AI hujjatlar',
    'AI Coding':'AI kod',
    'AI Video':'AI video',
    'Web Research':'Internet tadqiqoti',
    'NEURA AI Research':'Internet tadqiqoti',
    'Student':'O‘quvchi',
    'Developer':'Dasturchi',
    'Designer':'Dizayner',
    'Content creator':'Kontent yaratuvchi',
    'Founder':'Loyiha asoschisi',
    'Other':'Boshqa',
    'Rasm uslubi':'Rasm uslubi',
    'Avtomatik':'Avtomatik',
    'Fotorealistik':'Fotorealistik',
    '3D':'3D',
    'Anime':'Anime',
    'Illustratsiya':'Illustratsiya',
    'Internetdan ishonchli ma’lumot topish':'Internetdan ishonchli ma’lumot topish',
  },
  en: {
    'Appearance':'Appearance',
    'Upload a text file':'Upload a text file',
    'Supported: TXT, MD, CSV · up to 1 MB':'TXT, MD, CSV · up to 1 MB',
    'File loaded':'File loaded',
    'File is too large. Maximum size is 1 MB.':'File is too large. Maximum size is 1 MB.',
    'Unsupported file type. Choose TXT, MD or CSV.':'Unsupported file type. Choose TXT, MD or CSV.',
    'Could not read this file.':'Could not read this file.',
    'The file is empty.':'The file is empty.',
    'File text exceeds the 6000 character limit.':'File text exceeds the 6000 character limit.',
    'Remove file':'Remove file',
    'Home screen shortcut':'Home screen shortcut',
    'Add NEURA to home screen':'Add NEURA to home screen',
    'NEURA is already on your home screen.':'NEURA is already on your home screen.',
    'This Telegram version or device does not support home screen shortcuts.':'This Telegram version or device does not support home screen shortcuts.',
    'Telegram cannot confirm whether the shortcut is already added.':'Telegram cannot confirm whether the shortcut is already added.',
    'Checking shortcut status…':'Checking shortcut status…',
    'Add NEURA for faster access from your device.':'Add NEURA for faster access from your device.',
    'Response style':'Response style',
    'Concise':'Concise',
    'Balanced':'Balanced',
    'Detailed':'Detailed',
    'Controls how much detail NEURA uses in its replies.':'Controls how much detail NEURA uses in its replies.',
    'Context memory':'Context memory',
    'When off, AI replies do not use earlier messages in this chat.':'When off, AI replies do not use earlier messages in this chat.',
    'Custom instructions':'Custom instructions',
    'Example: Keep answers concise and explain technical terms simply.':'Example: Keep answers concise and explain technical terms simply.',
    'Saved on this device and applied to new AI replies.':'Saved on this device and applied to new AI replies.',
    'Automatic':'Automatic',
    'Light':'Light',
    'Dark':'Dark',
    'Automatic follows Telegram theme. Light and Dark override it.':'Automatic follows Telegram theme. Light and Dark override it.',
    'Orqaga':'Back',
    'Tariflar':'Plans',
    'Sozlamalar':'Settings',
    'Yordam markazi':'Help center',
    'Do‘stlarni taklif qilish':'Invite friends',
    'Salom,':'Hello,',
    'AI vositalar':'AI tools',
    'Barchasi':'All tools',
    'Kashf qilish':'Discover',
    'Tarix':'History',
    'Profil':'Profile',
    'Matndan rasm yaratish':'Create images from text',
    'Matnni tabiiy ovozga aylantirish':'Convert text to natural speech',
    'Matnli hujjatni tahlil qilish':'Analyze text documents',
    'Kod yozish va tushuntirish':'Write and explain code',
    'Xabaringizni yozing...':'Write your message...',
    'Savolingizni yozing. Javoblar shu yerda ko‘rinadi.':'Ask a question. Replies will appear here.',
    'Siz':'You',
    'Javob yuborilmadi':'Message failed',
    'Ovoz yaratish':'Generate audio',
    'Ovozdan matn olish':'Transcribe speech',
    'Yozishni to‘xtatish':'Stop recording',
    'Ovoz matnga aylantirilmoqda…':'Transcribing audio…',
    'Mikrofon orqali gapiring — matn shu maydonga qo‘shiladi. Transkripsiya 1 kredit.':'Speak into the microphone; the transcript will be added here. Transcription costs 1 credit.',
    'Yozuv juda qisqa yoki bo‘sh.':'Recording is too short or empty.',
    'Yozuv 3 MB dan oshmasligi kerak.':'Recording must be 3 MB or less.',
    'Ovoz yaratilmoqda…':'Generating audio…',
    'Audioni saqlash':'Save audio',
    'Tayyor audio':'Audio ready',
    'Hujjatni tahlil qilish':'Analyze document',
    'Kod bo‘yicha yordam olish':'Get coding help',
    'Tahlil qilinmoqda…':'Analyzing…',
    'Hujjat matnini shu yerga joylang (6000 belgigacha)...':'Paste document text here (up to 6000 characters)...',
    'Vosita qidirish...':'Search tools...',
    'Hech narsa topilmadi.':'Nothing found.',
    'Hozircha saqlangan chat yo‘q. AI Chat orqali suhbat boshlang.':'No saved chats yet. Start a conversation in AI Chat.',
    'Tarif':'Plan',
    'Kredit':'Credits',
    'Yordam':'Help',
    'NEURA AI buyruqlari':'NEURA AI commands',
    'Til':'Language',
    'Tilni tanlang':'Choose language',
    'Standart til':'Default language',
    'Suhbat tarixi profilingizda saqlanadi.':'Your chat history is saved to your profile.',
    'Kredit balansi ulanmoqda':'Loading credits',
    'API tayyor':'API ready',
    'Tez kunda':'Coming soon',
    '1 xabar = 1 kredit':'1 message = 1 credit',
    'Oddiy chat':'Regular chat',
    'Web Research = 2 kredit':'Web Research = 2 credits',
    'Manbalar':'Sources',
    'Internetdan izlanmoqda…':'Searching the web…',
    'Manbalar suhbat tarixida saqlanadi. Web qidiruv 2 kredit sarflaydi.':'Sources are saved in chat history. Web search uses 2 credits.',
    '1 rasm = 5 kredit':'1 image = 5 credits',
    '1 audio = 2 kredit':'1 audio = 2 credits',
    '1 so‘rov = 1 kredit':'1 request = 1 credit',
    'Home':'Home',
    'Discover':'Discover',
    'History':'History',
    'Profile':'Profile',
    'FREE':'FREE',
    'Mehmon':'Guest',
    'Qanday rasm yaratilsin? Batafsil tasvir yozing...':'Describe the image you want to create...',
    'Ovozga aylantiriladigan matnni kiriting...':'Enter text to convert to speech...',
    'Vazifani yozing yoki kodingizni joylang. Masalan: xatoni top va tuzatilgan variantni tushuntir...':'Describe the task or paste code. For example: find the bug and explain the fix...',
    'Server bilan bog‘lanishda xatolik':'Server connection error',
    'Tarix yuklanmadi':'History could not be loaded',
    'So‘rov bajarilmadi':'Request failed',
    'FREE tarif hozircha boshlang‘ich kreditlar bilan ishlaydi. PRO va ULTRA tariflari hamda to‘lovlar keyingi bosqichda ulanadi.':'The FREE plan currently includes starter credits. PRO, ULTRA and payments are coming later.',
    'Referal havola va mukofot kreditlari hali server tomonda ishlab chiqilmoqda.':'Referral links and reward credits are still being developed on the server.',
    'Til va bildirishnoma sozlamalari keyingi bosqichda qo‘shiladi.':'Language and notification settings are coming soon.',
    'Yordam markazi va murojaatlarni boshqarish keyingi bosqichda qo‘shiladi.':'The help center and support requests are coming soon.',
    "AI Chat": "AI Chat",
    "AI Image": "AI Image",
    "AI Voice": "AI Voice",
    "AI Documents": "AI Documents",
    "AI Coding": "AI Coding",
    "Web Research": "Web Research",
    "O‘tkazib yuborish": "Skip",
    "Sozlash": "Setup",
    "Aqlli yordamchi · yagona ish maydoni": "Your AI workspace",
    "xush kelibsiz": "welcome",
    "O‘qish, ijod va kundalik vazifalaringiz uchun barcha AI imkoniyatlari bir joyda.": "AI tools for learning, creativity and everyday tasks — all in one place.",
    "Shaxsiy AI yordamchi": "Personal AI assistant",
    "Savollar, g‘oyalar va kundalik vazifalar": "Questions, ideas and everyday tasks",
    "Foydali AI vositalari": "Useful AI tools",
    "Matn, rasm, ovoz va kod bilan ishlash": "Work with text, images, voice and code",
    "Sizga mos tajriba": "An experience that adapts to you",
    "Qiziqishlaringizga mos tavsiyalar": "Suggestions based on your interests",
    "Siz haqingizda": "About you",
    "O‘zingiz haqingizda ayting": "Tell us about yourself",
    "NEURA sizga mosroq yordam berishi uchun": "So NEURA can tailor its help to you",
    "Masalan: Ingliz tili va dasturlashni o‘rganaman...": "For example: I am learning English and programming...",
    "Qiziqishlar": "Interests",
    "Nimalar sizni qiziqtiradi?": "What are you interested in?",
    "Bir nechta yo‘nalishni tanlang": "Choose a few areas",
    "Yo‘nalish": "Your focus",
    "Sizning yo‘nalishingiz?": "What best describes you?",
    "Tavsiyalarni moslashtirish uchun tanlang": "Choose one to personalize suggestions",
    "Sizni nima deb chaqiray?": "What should we call you?",
    "Ismingizni kiriting": "Enter your name",
    "Ismingiz": "Your name",
    "Bu ism faqat ilova ichidagi profilingizda ko‘rinadi.": "This name is only shown inside the app.",
    "NEURA AI’ni boshlash": "Start NEURA AI",
    "Boshlash": "Get started",
    "Davom etish": "Continue",
    "Umumiy chat": "General chat",
    "Loyihalar": "Projects",
    "Loyihalarni qidirish...": "Search projects...",
    "Faol": "Active",
    "Arxiv": "Archived",
    "Mahkamlash": "Pin",
    "Mahkamdan olish": "Unpin",
    "Arxivlash": "Archive",
    "Arxivdan chiqarish": "Restore from archive",
    "Mahkamlangan": "Pinned",
    "Arxiv bo‘sh": "Archive is empty",
    "Faol loyihalar yo‘q": "No active projects",
    "Baza migratsiyasi kerak": "Database migration required. Apply the project management migration first.",
    "Chatni eksport qilish": "Export chat",
    "Tarixni tozalash": "Clear history",
    "Chat tarixini butunlay o‘chirishni tasdiqlaysizmi?": "Permanently delete this chat history?",
    "Chat tarixi tozalandi": "Chat history cleared",
    "Yangilangan:": "Updated:",
    "Yangi loyiha nomi...": "New project name...",
    "Loyihani va uning chat tarixini o‘chirishni tasdiqlaysizmi?": "Delete this project and its chat history?",
    "Loyiha yaratish uchun Mini App’ni Telegram ichidan oching.": "Open the Mini App inside Telegram to create a project.",
    "Loyiha yaratilmadi": "Could not create project",
    "Loyiha nomi yangilanmadi": "Could not rename project",
    "Loyiha o‘chirilmadi": "Could not delete project",
    "Loyihalar yuklanmadi": "Could not load projects",
    "Loyihalar yuklanmoqda…": "Loading projects…",
    "Hozircha loyiha yo‘q. Yuqoridan birinchi loyihangizni yarating.": "No projects yet. Create your first project above.",
    "Saqlash": "Save",
    "Loyiha nomini o‘zgartirish": "Rename project",
    "Loyihani o‘chirish": "Delete project",
    "Loyihaga biriktirilmagan suhbatlar": "Chats not assigned to a project",
    "Mavzuni sodda tushuntir": "Explain a topic simply",
    "Menga reja tuzib ber": "Make me a plan",
    "Matnni yaxshilab ber": "Improve my text",
    "Nusxa olish": "Copy",
    "Siz uchun": "For you",
    "shaxsiy ish maydoni": "personal workspace",
    "Qiziqishlaringiz:": "Your interests:",
    "NEURA AI siz tanlagan yo‘nalishlar asosida tajribangizni moslashtiradi.": "NEURA AI adapts your experience to the areas you choose.",
    "Matnni joylash orqali ishlaydi; PDF/DOCX fayl yuklash keyingi bosqichda.": "Works by pasting text; PDF/DOCX uploads are not available yet.",
    "Kod tahlil qilinadi, lekin loyiha ichida avtomatik bajarilmaydi.": "Code is analyzed, but not executed inside your project.",
    "Ulangan": "Connected",
    "Keyingi bosqich": "Coming soon",
    "Ushbu vosita backend API orqali ishlaydi.": "This tool uses the backend API.",
    "Bu vosita provayderi va server integratsiyasi tugagach ishga tushadi.": "This tool will be available after its provider and server integration are complete.",
    "Telegram foydalanuvchi": "Telegram user",
    "Tez boshlash": "Quick start",
    "G‘oya topib ber": "Find an idea",
    "Post matni yoz": "Write a post",
    "Matnni tarjima qil": "Translate text",
    "Yangi loyiha": "New project",
    "Loyiha yaratish": "Create project",
    "Rasm nisbati": "Image aspect ratio",
    "Kvadrat": "Square",
    "Portret": "Portrait",
    "Landshaft": "Landscape",
    "Internetdan izla": "Research the web",
    "Dolzarb ma’lumot va manbalar": "Current information and sources",
    "Yangi g‘oyalar": "Fresh ideas",
    "Kontent yozish": "Write content",
    "Tarjima": "Translate",
    "Mavzuni o‘rganish": "Research a topic",
    "Qisqa tavsif yozing": "Add a short description",
    "Tanlangan til": "Selected language",
    "Tilni o‘zgartirish": "Change language",
    "AI suhbat": "AI chat",
    "O‘qish va o‘rganish": "Study and learning",
    "Dasturlash": "Programming",
    "Dizayn va ijod": "Design and creativity",
    "Tillar": "Languages",
    "Matn yozish": "Writing",
    "Hujjatlar": "Documents",
    "Shaxsiy rivojlanish": "Personal growth",
    "Kontent yaratish": "Content creation",
    "Loyiha va biznes": "Projects and business",
    "Student": "Student",
    "Developer": "Developer",
    "Designer": "Designer",
    "Content creator": "Content creator",
    "Founder": "Founder",
    "Other": "Other",
    "Javob tayyorlanmoqda…": "Preparing a reply…",
    "To‘xtatish": "Stop",
    "Qayta urinish": "Retry",
    "Tarjima qilish": "Translate",
    "Qisqartirish": "Summarize",
    "Xabarlarni qidirish": "Search messages",
    "Xabarni tahrirlash": "Edit message",
    "Tahrirni yuborish": "Send edit",
    "Tahrirlash bekor": "Cancel edit",
    "Natija topilmadi": "No messages found",
    "Amal bajarilmoqda…": "Working…",
    "Xabar yuborilmadi": "Message could not be sent",
    "Rasm yaratilmadi": "Image generation failed",
    "Ovoz yaratilmadi": "Voice generation failed",
    "Quyidagi mavzuni sodda tilda, misollar bilan tushuntir: ": "Explain this topic in simple language with examples: ",
    "Maqsadimga erishish uchun aniq, bosqichma-bosqich reja tuzib ber: ": "Create a clear step-by-step plan to help me reach this goal: ",
    "Quyidagi matnni mazmunini saqlagan holda aniq va ravon qilib tahrirla: ": "Edit the following text for clarity and flow while keeping its meaning: ",
    "Menga yangi va foydali loyiha g‘oyalarini taklif qil.": "Suggest useful and original project ideas for me.",
    "Ijtimoiy tarmoq uchun qiziqarli post matni yoz.": "Write an engaging social media post.",
    "Quyidagi matnni tarjima qilishga yordam ber: ": "Help me translate the following text into my chosen language: ",
    "Rasm yaratish": "Generate image",
    "Rasm yaratilmoqda…": "Generating image…",
    "Rasmni saqlash": "Save image",
    "AI Video": "AI Video",
    "Suhbat, matn, tarjima va savollarga javob": "Chat, writing, translation and answers",
    "Matn yoki rasmdan video yaratish": "Create videos from text or images",
    "Tilni Profil bo‘limida o‘zgartiring. Ilova Telegram mavzusiga moslashadi.": "Change the language in Profile. The interface follows Telegram's theme.",
    "Xatolik yuz berdi. Qayta urinib ko‘ring.": "Something went wrong. Please try again.",
    "Autentifikatsiya xatosi": "Authentication error",
    "Rasm yaratish provayderida balans tugagan. Xizmat vaqtincha ishlamayapti.": "The image provider balance is exhausted. Image generation is temporarily unavailable.",
    "AI xizmati hozircha sozlanmagan.": "The AI service is not configured yet.",
    "Kredit yetarli emas. Tarifni yangilang yoki kredit oling.": "Not enough credits. Upgrade your plan or add credits.",
    "Mini App’ni Telegram ichidan oching. Brauzerda AI amallari ishlamaydi.": "Open the Mini App inside Telegram. AI features are unavailable in a browser.",
    "AI Chat uchun Mini App’ni Telegram ichidan oching.": "Open the Mini App inside Telegram to use AI Chat.",
    "AI Image uchun Mini App’ni Telegram ichidan oching.": "Open the Mini App inside Telegram to use AI Image.",
    "AI Voice uchun Mini App’ni Telegram ichidan oching.": "Open the Mini App inside Telegram to use AI Voice.",
    "Ushbu vosita uchun Mini App’ni Telegram ichidan oching.": "Open the Mini App inside Telegram to use this tool.",
    "Til va ko‘rinish sozlamalari Profil bo‘limida.": "Language and appearance settings are in Profile.",
    "Matn tahlili hozircha nusxa ko‘chirilgan matn bilan ishlaydi. Fayl yuklash keyinroq qo‘shiladi.": "Text analysis currently works with pasted text. File uploads will be added later.",
    "Kod tahlil qilinadi, lekin avtomatik bajarilmaydi.": "Code is analyzed, not executed automatically.",
    "Manbalar bilan internet qidiruvi": "Web search with sources",
    "Rasm yaratish uchun prompt yozing.": "Describe the image you want to create.",
    "Rasm yaratish uchun OpenAI hisobida tasvir yaratish ruxsati talab qilinishi mumkin.": "Image generation may require image-generation access on the OpenAI account.",
    'Xabar yuborish':'Send message',
    'NEURA AI’ga xush kelibsiz':'Welcome to NEURA AI',
    'AI vosital':'AI tools',
    'NEURA AI Research':'NEURA AI Research',
    'Menga shu mavzu bo‘yicha ishonchli manbalardan dolzarb ma’lumot top: ':'Find current information about this topic from reliable sources: ',
    'Tilni Profil bo‘limida o‘zgartiring; ko‘rinish Telegram mavzusiga moslashadi.':'Change the language in Profile; appearance follows your Telegram theme.',
    'Rasm uslubi':'Image style',
    'Avtomatik':'Auto',
    'Fotorealistik':'Photorealistic',
    '3D':'3D',
    'Anime':'Anime',
    'Illustratsiya':'Illustration',
    'Internetdan ishonchli ma’lumot topish':'Find reliable information on the web',
    'Ovoz NEURA AI tomonidan yaratiladi.':'This audio is generated by NEURA AI.',
    'kredit':'credits'
  },
  ru: {
    'Appearance':'Внешний вид',
    'Upload a text file':'Загрузить текстовый файл',
    'Supported: TXT, MD, CSV · up to 1 MB':'TXT, MD, CSV · до 1 МБ',
    'File loaded':'Файл загружен',
    'File is too large. Maximum size is 1 MB.':'Файл слишком большой. Максимум 1 МБ.',
    'Unsupported file type. Choose TXT, MD or CSV.':'Неподдерживаемый тип. Выберите TXT, MD или CSV.',
    'Could not read this file.':'Не удалось прочитать файл.',
    'The file is empty.':'Файл пуст.',
    'File text exceeds the 6000 character limit.':'Текст файла превышает лимит в 6000 символов.',
    'Remove file':'Удалить файл',
    'Home screen shortcut':'Ярлык на главном экране',
    'Add NEURA to home screen':'Добавить NEURA на главный экран',
    'NEURA is already on your home screen.':'NEURA уже добавлена на главный экран.',
    'This Telegram version or device does not support home screen shortcuts.':'Эта версия Telegram или устройство не поддерживает ярлыки на главном экране.',
    'Telegram cannot confirm whether the shortcut is already added.':'Telegram не может подтвердить, добавлен ли ярлык.',
    'Checking shortcut status…':'Проверка состояния ярлыка…',
    'Add NEURA for faster access from your device.':'Добавьте NEURA на главный экран для быстрого доступа.',
    'Response style':'Стиль ответа',
    'Concise':'Кратко',
    'Balanced':'Сбалансированно',
    'Detailed':'Подробно',
    'Controls how much detail NEURA uses in its replies.':'Управляет уровнем подробности ответов NEURA.',
    'Context memory':'Контекст диалога',
    'When off, AI replies do not use earlier messages in this chat.':'Если выключено, ИИ не учитывает предыдущие сообщения в этом чате.',
    'Custom instructions':'Персональные инструкции',
    'Example: Keep answers concise and explain technical terms simply.':'Например: отвечай кратко и объясняй сложные термины просто.',
    'Saved on this device and applied to new AI replies.':'Сохраняется на этом устройстве и применяется к новым ответам ИИ.',
    'Automatic':'Автоматически',
    'Light':'Светлая',
    'Dark':'Тёмная',
    'Automatic follows Telegram theme. Light and Dark override it.':'Автоматически следует теме Telegram. Светлая и тёмная темы заменяют её.',
    'Orqaga':'Назад',
    'Tariflar':'Тарифы',
    'Sozlamalar':'Настройки',
    'Yordam markazi':'Центр помощи',
    'Do‘stlarni taklif qilish':'Пригласить друзей',
    'Salom,':'Здравствуйте,',
    'AI vositalar':'AI-инструменты',
    'Barchasi':'Все инструменты',
    'Kashf qilish':'Обзор',
    'Tarix':'История',
    'Profil':'Профиль',
    'Matndan rasm yaratish':'Создание изображений по тексту',
    'Matnni tabiiy ovozga aylantirish':'Преобразование текста в естественную речь',
    'Matnli hujjatni tahlil qilish':'Анализ текстовых документов',
    'Kod yozish va tushuntirish':'Написание и объяснение кода',
    'Xabaringizni yozing...':'Введите сообщение...',
    'Savolingizni yozing. Javoblar shu yerda ko‘rinadi.':'Задайте вопрос. Ответ появится здесь.',
    'Siz':'Вы',
    'Ovoz yaratish':'Создать аудио',
    'Ovozdan matn olish':'Распознать речь',
    'Yozishni to‘xtatish':'Остановить запись',
    'Ovoz matnga aylantirilmoqda…':'Распознаём речь…',
    'Mikrofon orqali gapiring — matn shu maydonga qo‘shiladi. Transkripsiya 1 kredit.':'Говорите в микрофон — распознанный текст появится здесь. Стоимость — 1 кредит.',
    'Yozuv juda qisqa yoki bo‘sh.':'Запись слишком короткая или пустая.',
    'Yozuv 3 MB dan oshmasligi kerak.':'Запись должна быть не больше 3 МБ.',
    'Ovoz yaratilmoqda…':'Создание аудио…',
    'Audioni saqlash':'Сохранить аудио',
    'Tayyor audio':'Аудио готово',
    'Hujjatni tahlil qilish':'Анализировать документ',
    'Kod bo‘yicha yordam olish':'Помощь с кодом',
    'Tahlil qilinmoqda…':'Анализируем…',
    'Hujjat matnini shu yerga joylang (6000 belgigacha)...':'Вставьте текст документа (до 6000 символов)...',
    'Vosita qidirish...':'Поиск инструментов...',
    'Hech narsa topilmadi.':'Ничего не найдено.',
    'Hozircha saqlangan chat yo‘q. AI Chat orqali suhbat boshlang.':'История пока пуста. Начните чат в AI Chat.',
    'Tarif':'Тариф',
    'Kredit':'Кредиты',
    'Yordam':'Помощь',
    'Til':'Язык',
    'Tilni tanlang':'Выберите язык',
    'Standart til':'Язык по умолчанию',
    'Suhbat tarixi profilingizda saqlanadi.':'История чатов сохраняется в вашем профиле.',
    'Kredit balansi ulanmoqda':'Загрузка кредитов',
    'API tayyor':'API готов',
    'Tez kunda':'Скоро',
    '1 xabar = 1 kredit':'1 сообщение = 1 кредит',
    'Oddiy chat':'Обычный чат',
    'Web Research = 2 kredit':'Веб-поиск = 2 кредита',
    'Manbalar':'Источники',
    'Internetdan izlanmoqda…':'Ищем в интернете…',
    'Manbalar suhbat tarixida saqlanadi. Web qidiruv 2 kredit sarflaydi.':'Источники сохраняются в истории чата. Веб-поиск стоит 2 кредита.',
    '1 rasm = 5 kredit':'1 изображение = 5 кредитов',
    '1 audio = 2 kredit':'1 аудио = 2 кредита',
    '1 so‘rov = 1 kredit':'1 запрос = 1 кредит',
    'Home':'Главная',
    'Discover':'Обзор',
    'History':'История',
    'Profile':'Профиль',
    'Mehmon':'Гость',
    'Qanday rasm yaratilsin? Batafsil tasvir yozing...':'Опишите изображение, которое нужно создать...',
    'Ovozga aylantiriladigan matnni kiriting...':'Введите текст для озвучивания...',
    'Vazifani yozing yoki kodingizni joylang. Masalan: xatoni top va tuzatilgan variantni tushuntir...':'Опишите задачу или вставьте код. Например: найдите ошибку и объясните исправление.',
    'Server bilan bog‘lanishda xatolik':'Ошибка соединения с сервером',
    'Tarix yuklanmadi':'Не удалось загрузить историю',
    'So‘rov bajarilmadi':'Не удалось выполнить запрос',
    'FREE tarif hozircha boshlang‘ich kreditlar bilan ishlaydi. PRO va ULTRA tariflari hamda to‘lovlar keyingi bosqichda ulanadi.':'Тариф FREE пока включает стартовые кредиты. PRO, ULTRA и оплата появятся позже.',
    'Referal havola va mukofot kreditlari hali server tomonda ishlab chiqilmoqda.':'Реферальные ссылки и бонусные кредиты ещё разрабатываются на сервере.',
    'Til va bildirishnoma sozlamalari keyingi bosqichda qo‘shiladi.':'Настройки языка и уведомлений появятся позже.',
    'Yordam markazi va murojaatlarni boshqarish keyingi bosqichda qo‘shiladi.':'Центр помощи и обращения в поддержку появятся позже.',
    "AI Chat": "AI-чат",
    "AI Image": "AI-изображения",
    "AI Voice": "AI-голос",
    "AI Documents": "AI-документы",
    "AI Coding": "AI-кодинг",
    "Web Research": "Поиск в интернете",
    "O‘tkazib yuborish": "Пропустить",
    "Sozlash": "Настройка",
    "Aqlli yordamchi · yagona ish maydoni": "Ваше пространство с ИИ",
    "xush kelibsiz": "добро пожаловать",
    "O‘qish, ijod va kundalik vazifalaringiz uchun barcha AI imkoniyatlari bir joyda.": "Инструменты ИИ для учёбы, творчества и повседневных задач — в одном месте.",
    "Shaxsiy AI yordamchi": "Персональный ИИ-помощник",
    "Savollar, g‘oyalar va kundalik vazifalar": "Вопросы, идеи и повседневные задачи",
    "Foydali AI vositalari": "Полезные ИИ-инструменты",
    "Matn, rasm, ovoz va kod bilan ishlash": "Работа с текстом, изображениями, голосом и кодом",
    "Sizga mos tajriba": "Персональный опыт",
    "Qiziqishlaringizga mos tavsiyalar": "Рекомендации по вашим интересам",
    "Siz haqingizda": "О вас",
    "O‘zingiz haqingizda ayting": "Расскажите о себе",
    "NEURA sizga mosroq yordam berishi uchun": "Чтобы NEURA могла лучше подстроиться под вас",
    "Masalan: Ingliz tili va dasturlashni o‘rganaman...": "Например: изучаю английский и программирование...",
    "Qiziqishlar": "Интересы",
    "Nimalar sizni qiziqtiradi?": "Что вас интересует?",
    "Bir nechta yo‘nalishni tanlang": "Выберите несколько направлений",
    "Yo‘nalish": "Ваш профиль",
    "Sizning yo‘nalishingiz?": "Чем вы занимаетесь?",
    "Tavsiyalarni moslashtirish uchun tanlang": "Выберите, чтобы настроить рекомендации",
    "Sizni nima deb chaqiray?": "Как к вам обращаться?",
    "Ismingizni kiriting": "Введите имя",
    "Ismingiz": "Ваше имя",
    "Bu ism faqat ilova ichidagi profilingizda ko‘rinadi.": "Это имя будет отображаться только внутри приложения.",
    "NEURA AI’ni boshlash": "Начать работу с NEURA AI",
    "Boshlash": "Начать",
    "Davom etish": "Продолжить",
    "Umumiy chat": "Общий чат",
    "Loyihalar": "Проекты",
    "Loyihalarni qidirish...": "Поиск проектов...",
    "Faol": "Активные",
    "Arxiv": "Архив",
    "Mahkamlash": "Закрепить",
    "Mahkamdan olish": "Открепить",
    "Arxivlash": "В архив",
    "Arxivdan chiqarish": "Восстановить из архива",
    "Mahkamlangan": "Закреплено",
    "Arxiv bo‘sh": "Архив пуст",
    "Faol loyihalar yo‘q": "Нет активных проектов",
    "Baza migratsiyasi kerak": "Требуется миграция базы данных. Сначала примените миграцию управления проектами.",
    "Chatni eksport qilish": "Экспорт чата",
    "Tarixni tozalash": "Очистить историю",
    "Chat tarixini butunlay o‘chirishni tasdiqlaysizmi?": "Полностью удалить историю этого чата?",
    "Chat tarixi tozalandi": "История чата очищена",
    "Yangilangan:": "Обновлено:",
    "Yangi loyiha nomi...": "Название нового проекта...",
    "Loyihani va uning chat tarixini o‘chirishni tasdiqlaysizmi?": "Удалить проект и историю его чатов?",
    "Loyiha yaratish uchun Mini App’ni Telegram ichidan oching.": "Откройте Mini App в Telegram, чтобы создать проект.",
    "Loyiha yaratilmadi": "Не удалось создать проект",
    "Loyiha nomi yangilanmadi": "Не удалось переименовать проект",
    "Loyiha o‘chirilmadi": "Не удалось удалить проект",
    "Loyihalar yuklanmadi": "Не удалось загрузить проекты",
    "Loyihalar yuklanmoqda…": "Загружаем проекты…",
    "Hozircha loyiha yo‘q. Yuqoridan birinchi loyihangizni yarating.": "Пока нет проектов. Создайте первый проект выше.",
    "Saqlash": "Сохранить",
    "Loyiha nomini o‘zgartirish": "Переименовать проект",
    "Loyihani o‘chirish": "Удалить проект",
    "Loyihaga biriktirilmagan suhbatlar": "Чаты без проекта",
    "Mavzuni sodda tushuntir": "Объясни тему просто",
    "Menga reja tuzib ber": "Составь план",
    "Matnni yaxshilab ber": "Улучши мой текст",
    "Nusxa olish": "Копировать",
    "Siz uchun": "Для вас",
    "shaxsiy ish maydoni": "персональное пространство",
    "Qiziqishlaringiz:": "Ваши интересы:",
    "NEURA AI siz tanlagan yo‘nalishlar asosida tajribangizni moslashtiradi.": "NEURA AI адаптирует работу под выбранные вами направления.",
    "Matnni joylash orqali ishlaydi; PDF/DOCX fayl yuklash keyingi bosqichda.": "Работает через вставку текста; загрузка PDF/DOCX пока недоступна.",
    "Kod tahlil qilinadi, lekin loyiha ichida avtomatik bajarilmaydi.": "Код анализируется, но не запускается внутри проекта.",
    "Ulangan": "Подключено",
    "Keyingi bosqich": "Скоро",
    "Ushbu vosita backend API orqali ishlaydi.": "Этот инструмент работает через серверный API.",
    "Bu vosita provayderi va server integratsiyasi tugagach ishga tushadi.": "Инструмент станет доступен после интеграции провайдера и сервера.",
    "Telegram foydalanuvchi": "Пользователь Telegram",
    "Tez boshlash": "Быстрый старт",
    "G‘oya topib ber": "Предложи идею",
    "Post matni yoz": "Напиши пост",
    "Matnni tarjima qil": "Переведи текст",
    "Yangi loyiha": "Новый проект",
    "Loyiha yaratish": "Создать проект",
    "Rasm nisbati": "Формат изображения",
    "Kvadrat": "Квадрат",
    "Portret": "Портрет",
    "Landshaft": "Альбомный",
    "Internetdan izla": "Найти в интернете",
    "Dolzarb ma’lumot va manbalar": "Актуальная информация и источники",
    "Yangi g‘oyalar": "Новые идеи",
    "Kontent yozish": "Создать текст",
    "Tarjima": "Перевод",
    "Mavzuni o‘rganish": "Изучить тему",
    "Qisqa tavsif yozing": "Добавьте краткое описание",
    "Tanlangan til": "Выбранный язык",
    "Tilni o‘zgartirish": "Изменить язык",
    "AI suhbat": "ИИ-чат",
    "O‘qish va o‘rganish": "Учёба и обучение",
    "Dasturlash": "Программирование",
    "Dizayn va ijod": "Дизайн и творчество",
    "Tillar": "Языки",
    "Matn yozish": "Работа с текстом",
    "Hujjatlar": "Документы",
    "Shaxsiy rivojlanish": "Саморазвитие",
    "Kontent yaratish": "Создание контента",
    "Loyiha va biznes": "Проекты и бизнес",
    "Student": "Ученик",
    "Developer": "Разработчик",
    "Designer": "Дизайнер",
    "Content creator": "Автор контента",
    "Founder": "Основатель",
    "Other": "Другое",
    "Javob tayyorlanmoqda…": "Готовим ответ…",
    "To‘xtatish": "Остановить",
    "Qayta urinish": "Повторить",
    "Tarjima qilish": "Перевести",
    "Qisqartirish": "Кратко изложить",
    "Xabarlarni qidirish": "Поиск по сообщениям",
    "Xabarni tahrirlash": "Изменить сообщение",
    "Tahrirni yuborish": "Отправить исправление",
    "Tahrirlash bekor": "Отменить изменение",
    "Natija topilmadi": "Сообщения не найдены",
    "Amal bajarilmoqda…": "Выполняется…",
    "Xabar yuborilmadi": "Не удалось отправить сообщение",
    "Rasm yaratilmadi": "Не удалось создать изображение",
    "Ovoz yaratilmadi": "Не удалось создать аудио",
    "Quyidagi mavzuni sodda tilda, misollar bilan tushuntir: ": "Объясни эту тему простым языком и с примерами: ",
    "Maqsadimga erishish uchun aniq, bosqichma-bosqich reja tuzib ber: ": "Составь чёткий пошаговый план для достижения моей цели: ",
    "Quyidagi matnni mazmunini saqlagan holda aniq va ravon qilib tahrirla: ": "Отредактируй текст, сохранив смысл, но сделав его яснее и грамотнее: ",
    "Menga yangi va foydali loyiha g‘oyalarini taklif qil.": "Предложи мне полезные и оригинальные идеи проектов.",
    "Ijtimoiy tarmoq uchun qiziqarli post matni yoz.": "Напиши интересный пост для социальной сети.",
    "Quyidagi matnni tarjima qilishga yordam ber: ": "Помоги перевести следующий текст на выбранный мной язык: ",
    "Rasm yaratish": "Создать изображение",
    "Rasm yaratilmoqda…": "Создаём изображение…",
    "Rasmni saqlash": "Сохранить изображение",
    "AI Video": "AI-видео",
    "Suhbat, matn, tarjima va savollarga javob": "Чат, тексты, перевод и ответы",
    "Matn yoki rasmdan video yaratish": "Создание видео по тексту или изображениям",
    "Tilni Profil bo‘limida o‘zgartiring. Ilova Telegram mavzusiga moslashadi.": "Измените язык в разделе «Профиль». Интерфейс подстраивается под тему Telegram.",
    "Xatolik yuz berdi. Qayta urinib ko‘ring.": "Произошла ошибка. Попробуйте ещё раз.",
    "Autentifikatsiya xatosi": "Ошибка авторизации",
    "Rasm yaratish provayderida balans tugagan. Xizmat vaqtincha ishlamayapti.": "Баланс провайдера изображений исчерпан. Генерация временно недоступна.",
    "AI xizmati hozircha sozlanmagan.": "Сервис ИИ пока не настроен.",
    "Kredit yetarli emas. Tarifni yangilang yoki kredit oling.": "Недостаточно кредитов. Обновите тариф или пополните баланс.",
    "Mini App’ni Telegram ichidan oching. Brauzerda AI amallari ishlamaydi.": "Откройте Mini App в Telegram. В браузере функции ИИ недоступны.",
    "AI Chat uchun Mini App’ni Telegram ichidan oching.": "Откройте Mini App в Telegram, чтобы использовать AI-чат.",
    "AI Image uchun Mini App’ni Telegram ichidan oching.": "Откройте Mini App в Telegram, чтобы создавать изображения.",
    "AI Voice uchun Mini App’ni Telegram ichidan oching.": "Откройте Mini App в Telegram, чтобы создавать аудио.",
    "Ushbu vosita uchun Mini App’ni Telegram ichidan oching.": "Откройте Mini App в Telegram, чтобы использовать этот инструмент.",
    "Til va ko‘rinish sozlamalari Profil bo‘limida.": "Настройки языка и оформления находятся в разделе «Профиль».",
    "Matn tahlili hozircha nusxa ko‘chirilgan matn bilan ishlaydi. Fayl yuklash keyinroq qo‘shiladi.": "Анализ пока работает с вставленным текстом. Загрузка файлов появится позже.",
    "Kod tahlil qilinadi, lekin avtomatik bajarilmaydi.": "Код анализируется, но не выполняется автоматически.",
    "Manbalar bilan internet qidiruvi": "Поиск в интернете с источниками",
    "Rasm yaratish uchun prompt yozing.": "Опишите изображение, которое хотите создать.",
    "Rasm yaratish uchun OpenAI hisobida tasvir yaratish ruxsati talab qilinishi mumkin.": "Для генерации изображений может потребоваться доступ к этой функции в аккаунте OpenAI.",
    'Xabar yuborish':'Отправить сообщение',
    'NEURA AI’ga xush kelibsiz':'Добро пожаловать в NEURA AI',
    'AI vosital':'AI-инструменты',
    'NEURA AI Research':'NEURA AI Research',
    'Menga shu mavzu bo‘yicha ishonchli manbalardan dolzarb ma’lumot top: ':'Найди актуальную информацию по этой теме из надёжных источников: ',
    'Tilni Profil bo‘limida o‘zgartiring; ko‘rinish Telegram mavzusiga moslashadi.':'Измените язык в разделе «Профиль»; оформление подстраивается под тему Telegram.',
    'Rasm uslubi':'Стиль изображения',
    'Avtomatik':'Авто',
    'Fotorealistik':'Фотореализм',
    '3D':'3D',
    'Anime':'Аниме',
    'Illustratsiya':'Иллюстрация',
    'Internetdan ishonchli ma’lumot topish':'Найти надёжную информацию в интернете',
    'Ovoz NEURA AI tomonidan yaratiladi.':'Это аудио создано NEURA AI.',
    'kredit':'кредитов'
  }
}
function translate(language: Language, value: string): string {
  return COPY[language][value] ?? value
}

function formatCredits(value: number, language: Language): string {
  const locale = language === 'ru' ? 'ru-RU' : language === 'en' ? 'en-US' : 'uz-UZ'
  const number = new Intl.NumberFormat(locale).format(value)
  if (language === 'en') return `${number} ${value === 1 ? 'credit' : 'credits'}`
  if (language === 'ru') {
    const mod10 = value % 10, mod100 = value % 100
    const word = mod10 === 1 && mod100 !== 11 ? 'кредит' : mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14) ? 'кредита' : 'кредитов'
    return `${number} ${word}`
  }
  return `${number} kredit`
}

function localizedError(language: Language, error: unknown): string {
  const message = error instanceof Error ? error.message : ''
  if (/insufficient_credits|not enough credits|kredit yetarli|credit/i.test(message)) return translate(language, 'Kredit yetarli emas. Tarifni yangilang yoki kredit oling.')
  if (/telegram|authentication|auth/i.test(message)) return translate(language, 'Autentifikatsiya xatosi')
  if (/image_provider_balance_empty|exhausted balance|user is locked/i.test(message)) return translate(language, 'Rasm yaratish provayderida balans tugagan. Xizmat vaqtincha ishlamayapti.')
  if (/not configured|openai_not_configured/i.test(message)) return translate(language, 'AI xizmati hozircha sozlanmagan.')
  return translate(language, 'Xatolik yuz berdi. Qayta urinib ko‘ring.')
}

type Citation = { title: string; url: string }
function renderMessageContent(content: string): ReactNode {
  const parts = content.split(/```([a-zA-Z0-9_+-]*)\n([\s\S]*?)```/g)
  if (parts.length === 1) return content
  const nodes: ReactNode[] = []
  for (let i = 0; i < parts.length; i += 3) {
    if (parts[i]) nodes.push(<span key={'text-' + i}>{parts[i]}</span>)
    if (i + 2 < parts.length) {
      const language = parts[i + 1]
      const code = parts[i + 2].replace(/\n$/, '')
      nodes.push(<div key={'code-' + i} className="my-3 overflow-hidden rounded-xl border border-white/10 bg-[#090d18]">
        <div className="flex items-center justify-between border-b border-white/10 px-3 py-1.5 text-[10px] text-white/45"><span>{language || 'code'}</span><button type="button" onClick={() => { void navigator.clipboard?.writeText(code) }} className="rounded px-2 py-1 text-cyan-200 hover:bg-white/10">Copy</button></div>
        <pre className="overflow-x-auto p-3 text-xs leading-5 text-cyan-50"><code>{code}</code></pre>
      </div>)
    }
  }
  return <>{nodes}</>
}

type Message = { id?: string | number; role: 'user' | 'assistant'; content: string; citations?: Citation[] }
type Project = { id: string; name: string; created_at: string; updated_at: string; is_pinned?: boolean; is_archived?: boolean }
type Profile = { telegram_id: number; username: string | null; first_name: string; plan: string; credits: number }
type TelegramWebApp = { initData?: string; initDataUnsafe?: { user?: { first_name?: string; username?: string; language_code?: string } }; colorScheme?: string; themeParams?: Record<string, string>; ready?: () => void; expand?: () => void; onEvent?: (event: string, callback: (...args: unknown[]) => void) => void; offEvent?: (event: string, callback: (...args: unknown[]) => void) => void; BackButton?: { show?: () => void; hide?: () => void; onClick?: (callback: () => void) => void; offClick?: (callback: () => void) => void }; HapticFeedback?: { impactOccurred?: (style: string) => void; notificationOccurred?: (type: string) => void; selectionChanged?: () => void }; setHeaderColor?: (color: string) => void; setBackgroundColor?: (color: string) => void; addToHomeScreen?: () => void; checkHomeScreenStatus?: (callback?: (status: 'unsupported' | 'unknown' | 'added' | 'missed') => void) => void }
declare global { interface Window { Telegram?: { WebApp?: TelegramWebApp } } }

const ICON_PATHS: Record<string, string> = {
  chat: 'M4 5h16v11H8l-4 4z',
  image: 'M4 5h16v14H4z M4 16l5-5 4 4 3-3 4 4',
  video: 'M4 6h11v12H4z M15 10l5-3v10l-5-3',
  voice: 'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M6 11a6 6 0 0 0 12 0 M12 17v4',
  docs: 'M7 3h7l4 4v14H7z M14 3v4h4',
  code: 'M9 8l-5 4 5 4 M15 8l5 4-5 4',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  discover: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M15 9l-2 5-5 1 2-5z',
  history: 'M12 7v5l3 2 M4 12a8 8 0 1 0 3-6 M4 4v4h4',
  folder: 'M3 6h7l2 2h9v11H3z M3 10h18',
  pin: 'M16 3l5 5-4 1-4 4v4l-2 2-2-6-6-2 2-2h4l4-4z M5 19l5-5',
  archive: 'M3 4h18v4H3z M5 8v12h14V8 M9 12h6',
  unarchive: 'M3 4h18v4H3z M5 8v12h14V8 M12 16v-6 M9 13l3-3 3 3',
  trash: 'M4 7h16 M10 11v6 M14 11v6 M6 7l1 14h10l1-14 M9 7V4h6v3',
  edit: 'M12 20h9 M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0',
  back: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
  send: 'M22 2L11 13 M22 2l-7 20-4-9-9-4z',
  sparkle: 'M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z',
}
function Icon({ name, size = 22 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={ICON_PATHS[name] ?? ICON_PATHS.sparkle} /></svg>
}

const TOOLS = [
  { id: 'chat', name: 'AI Chat', desc: 'Suhbat, matn, tarjima va savollarga javob', gradient: 'from-violet-500 to-blue-500', active: true },
  { id: 'image', name: 'AI Image', desc: 'Matndan rasm yaratish', gradient: 'from-fuchsia-500 to-violet-500', active: true },
  { id: 'video', name: 'AI Video', desc: 'Matn yoki rasmdan video yaratish', gradient: 'from-blue-500 to-cyan-400', active: false },
  { id: 'voice', name: 'AI Voice', desc: 'Matnni tabiiy ovozga aylantirish', gradient: 'from-cyan-400 to-teal-400', active: true },
  { id: 'docs', name: 'AI Documents', desc: 'Matnli hujjatni tahlil qilish', gradient: 'from-indigo-500 to-violet-500', active: true },
  { id: 'code', name: 'AI Coding', desc: 'Kod yozish va tushuntirish', gradient: 'from-sky-500 to-indigo-500', active: true },
] as const

const INFO: Record<string, { title: string; text: string }> = {
  plans: { title: 'Tariflar', text: 'FREE tarif hozircha boshlang‘ich kreditlar bilan ishlaydi. PRO va ULTRA tariflari hamda to‘lovlar keyingi bosqichda ulanadi.' },
  referral: { title: 'Do‘stlarni taklif qilish', text: 'Referal havola va mukofot kreditlari hali server tomonda ishlab chiqilmoqda.' },
  settings: { title: 'Sozlamalar', text: 'Tilni Profil bo‘limida o‘zgartiring; ko‘rinish Telegram mavzusiga moslashadi.' },
  help: { title: 'Yordam markazi', text: 'Yordam markazi va murojaatlarni boshqarish keyingi bosqichda qo‘shiladi.' },
}
const card = 'rounded-2xl border border-white/10 bg-white/5 backdrop-blur'
function Screen({ title, onBack, children, backLabel = 'Orqaga' }: { title: string; onBack: () => void; children: ReactNode; backLabel?: string }) {
  return <div className="p-4"><button onClick={onBack} className="mb-4 flex items-center gap-1 text-sm text-white/70 active:opacity-60"><Icon name="back" size={18} /> {backLabel}</button><h2 className="mb-3 text-xl font-semibold">{title}</h2>{children}</div>
}
function Status({ children }: { children: ReactNode }) {
  return <span className="inline-flex rounded-full border border-cyan-400/20 bg-cyan-400/10 px-2 py-1 text-[11px] text-cyan-300">{children}</span>
}
async function postApi<T>(path: string, payload: Record<string, unknown>): Promise<T> {
  const response = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
  const result = await response.json().catch(() => ({})) as { error?: string } & T
  if (!response.ok) throw new Error(result.error || 'Server bilan bog‘lanishda xatolik')
  return result
}

function readStoredInterests(): string[] {
  try {
    const value: unknown = JSON.parse(window.localStorage.getItem('neura-interests') || '[]')
    return Array.isArray(value) ? value.filter((item): item is string => typeof item === 'string').slice(0, 10) : []
  } catch {
    return []
  }
}

export default function App() {
  const tg = window.Telegram?.WebApp
  const initData = tg?.initData ?? ''
  const unsafeUser = tg?.initDataUnsafe?.user
  const [tab, setTab] = useState<Tab>('home')
  const [language, setLanguage] = useState<Language>(() => { const saved = window.localStorage.getItem('neura-language'); if (saved === 'en' || saved === 'ru' || saved === 'uz') return saved; const code = window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code?.toLowerCase() ?? ''; return code.startsWith('ru') ? 'ru' : code.startsWith('en') ? 'en' : 'uz' })
  const [themePreference, setThemePreference] = useState<'auto' | 'light' | 'dark'>(() => { const saved = window.localStorage.getItem('neura-theme'); return saved === 'light' || saved === 'dark' ? saved : 'auto' })
  const [contextEnabled, setContextEnabled] = useState(() => window.localStorage.getItem('neura-context') !== 'off')
  const [customInstructions, setCustomInstructions] = useState(() => window.localStorage.getItem('neura-custom-instructions') || '')
  const [responseStyle, setResponseStyle] = useState<'concise' | 'balanced' | 'detailed'>(() => { const saved = window.localStorage.getItem('neura-response-style'); return saved === 'concise' || saved === 'detailed' ? saved : 'balanced' })
  const [homeScreenStatus, setHomeScreenStatus] = useState<'checking' | 'unsupported' | 'unknown' | 'added' | 'missed'>('checking')
  useEffect(() => { window.localStorage.setItem('neura-response-style', responseStyle) }, [responseStyle])
  useEffect(() => { window.localStorage.setItem('neura-context', contextEnabled ? 'on' : 'off') }, [contextEnabled])
  useEffect(() => { window.localStorage.setItem('neura-custom-instructions', customInstructions.slice(0, 1000)) }, [customInstructions])
  useEffect(() => { window.localStorage.setItem('neura-theme', themePreference) }, [themePreference])
  useEffect(() => {
    if (!tg?.checkHomeScreenStatus) {
      setHomeScreenStatus(tg?.addToHomeScreen ? 'unknown' : 'unsupported')
      return
    }
    const handleAdded = () => setHomeScreenStatus('added')
    const handleChecked = (...args: unknown[]) => {
      const payload = args[0]
      if (payload && typeof payload === 'object' && 'status' in payload) {
        const status = (payload as { status?: unknown }).status
        if (status === 'unsupported' || status === 'unknown' || status === 'added' || status === 'missed') setHomeScreenStatus(status)
      }
    }
    tg.onEvent?.('homeScreenAdded', handleAdded)
    tg.onEvent?.('homeScreenChecked', handleChecked)
    tg.checkHomeScreenStatus(status => setHomeScreenStatus(status))
    return () => {
      tg.offEvent?.('homeScreenAdded', handleAdded)
      tg.offEvent?.('homeScreenChecked', handleChecked)
    }
  }, [tg])
  const t = (value: string) => translate(language, value)
  useEffect(() => { window.localStorage.setItem('neura-language', language); document.documentElement.lang = language; document.documentElement.dataset.language = language }, [language])
  const changeLanguage = (next: Language) => { tg?.HapticFeedback?.selectionChanged?.(); setLanguage(next) }
  const haptic = () => tg?.HapticFeedback?.impactOccurred?.('light')
  const [screen, setScreen] = useState<string | null>(null)
  const [query, setQuery] = useState('')
  const [homePrompt, setHomePrompt] = useState('')
  const [profile, setProfile] = useState<Profile | null>(null)
  const [authError, setAuthError] = useState('')
  const [messages, setMessages] = useState<Message[]>([])
  const [historyLoaded, setHistoryLoaded] = useState(false)
  const [projects, setProjects] = useState<Project[]>([])
  const [projectsLoaded, setProjectsLoaded] = useState(false)
  const [projectName, setProjectName] = useState('')
  const [projectSearch, setProjectSearch] = useState('')
  const [projectView, setProjectView] = useState<'active' | 'archived'>('active')
  const [editingProjectId, setEditingProjectId] = useState<string | null>(null)
  const [editingProjectName, setEditingProjectName] = useState('')
  const [projectError, setProjectError] = useState('')
  const [projectBusy, setProjectBusy] = useState(false)
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null)
  const [activeProjectName, setActiveProjectName] = useState('Umumiy chat')
  const [chatPrompt, setChatPrompt] = useState('')
  const [chatMode, setChatMode] = useState<'chat' | 'research'>('chat')
  const [chatLoading, setChatLoading] = useState(false)
  const [chatAbortController, setChatAbortController] = useState<AbortController | null>(null)
  const [messageActionKey, setMessageActionKey] = useState<string | null>(null)
  const [chatSearch, setChatSearch] = useState('')
  const [editingMessageIndex, setEditingMessageIndex] = useState<number | null>(null)
  const [editingMessageId, setEditingMessageId] = useState<string | number | null>(null)
  const [chatError, setChatError] = useState('')
  useEffect(() => { const container = document.getElementById('neura-chat-messages'); if (container) container.scrollTop = container.scrollHeight }, [messages, chatLoading])
  const [imagePrompt, setImagePrompt] = useState('')
  const [imageSize, setImageSize] = useState<'1024x1024' | '1024x1536' | '1536x1024'>('1024x1024')
  const [imageStyle, setImageStyle] = useState<ImageStyle>('auto')
  const [imageResult, setImageResult] = useState('')
  const [imageLoading, setImageLoading] = useState(false)
  const [imageError, setImageError] = useState('')
  const [voiceText, setVoiceText] = useState('')
  const [voiceAudio, setVoiceAudio] = useState('')
  const [voiceLoading, setVoiceLoading] = useState(false)
  const [voiceError, setVoiceError] = useState('')
  useEffect(() => {
    if (screen !== 'image') {
      setImagePrompt('')
      setImageResult('')
      setImageError('')
    }
    if (screen !== 'voice') {
      setVoiceText('')
      setVoiceAudio('')
      setVoiceError('')
      if (recorderRef.current?.state === 'recording') recorderRef.current.stop()
      mediaStreamRef.current?.getTracks().forEach(track => track.stop())
      mediaStreamRef.current = null
      recorderRef.current = null
      setRecording(false)
      setTranscribeLoading(false)
    }
  }, [screen])
  const [recording, setRecording] = useState(false)
  const [transcribeLoading, setTranscribeLoading] = useState(false)
  const recorderRef = useRef<MediaRecorder | null>(null)
  const mediaStreamRef = useRef<MediaStream | null>(null)
  const audioChunksRef = useRef<Blob[]>([])
  useEffect(() => () => {
    const recorder = recorderRef.current
    if (recorder) {
      recorder.onstop = null
      if (recorder.state !== 'inactive') recorder.stop()
    }
    mediaStreamRef.current?.getTracks().forEach(track => track.stop())
  }, [])
  const [workspacePrompt, setWorkspacePrompt] = useState('')
  const [workspaceFileName, setWorkspaceFileName] = useState('')
  const [workspaceReply, setWorkspaceReply] = useState('')
  const [workspaceLoading, setWorkspaceLoading] = useState(false)
  const [workspaceError, setWorkspaceError] = useState('')
  const [onboardingStep, setOnboardingStep] = useState<number>(() => window.localStorage.getItem('neura-onboarding-v1') === 'done' ? 5 : 0)
  const [about, setAbout] = useState(() => window.localStorage.getItem('neura-about') || '')
  const [interests, setInterests] = useState<string[]>(readStoredInterests)
  const [role, setRole] = useState(() => window.localStorage.getItem('neura-role') || 'Student')
  const [displayName, setDisplayName] = useState(() => window.localStorage.getItem('neura-display-name') || unsafeUser?.first_name || '')
  const interestOptions = [
    ['💬','AI suhbat'],['📚','O‘qish va o‘rganish'],['💻','Dasturlash'],['🎨','Dizayn va ijod'],
    ['🌍','Tillar'],['✍️','Matn yozish'],['📄','Hujjatlar'],['🧠','Shaxsiy rivojlanish'],
    ['🎬','Kontent yaratish'],['📊','Loyiha va biznes']
  ] as const
  const roleOptions = ['Student','Developer','Designer','Content creator','Founder','Other']
  const finishOnboarding = () => {
    window.localStorage.setItem('neura-onboarding-v1','done')
    window.localStorage.setItem('neura-about',about)
    window.localStorage.setItem('neura-interests',JSON.stringify(interests))
    window.localStorage.setItem('neura-role',role)
    window.localStorage.setItem('neura-display-name',displayName.trim() || userName)
    setOnboardingStep(5)
  }
  const toggleInterest = (item:string) => { haptic(); setInterests(current => current.includes(item) ? current.filter(value => value !== item) : [...current,item]) }

  useEffect(() => {
    tg?.ready?.()
    tg?.expand?.()
    const applyTheme = () => {
      const params = tg?.themeParams ?? {}
      const root = document.documentElement
      const resolvedTheme = themePreference === 'auto' ? (tg?.colorScheme === 'light' ? 'light' : 'dark') : themePreference
      root.dataset.telegramTheme = resolvedTheme
      if (themePreference === 'auto') {
        for (const [key, value] of Object.entries(params)) if (typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value)) root.style.setProperty('--tg-' + key.replaceAll('_','-'), value)
        if (params.bg_color) tg?.setBackgroundColor?.(params.bg_color)
        if (params.header_bg_color || params.bg_color) tg?.setHeaderColor?.(params.header_bg_color || params.bg_color || '#0b0b14')
      } else {
        const background = resolvedTheme === 'dark' ? '#0b0d12' : '#f5f6fa'
        const foreground = resolvedTheme === 'dark' ? '#edf0f6' : '#182033'
        root.style.setProperty('--tg-bg-color', background)
        root.style.setProperty('--tg-text-color', foreground)
        tg?.setBackgroundColor?.(background)
        tg?.setHeaderColor?.(background)
      }
    }
    applyTheme()
    tg?.onEvent?.('themeChanged', applyTheme)
    if (!initData) { setAuthError(t('Mini App’ni Telegram ichidan oching. Brauzerda AI amallari ishlamaydi.')); return () => tg?.offEvent?.('themeChanged', applyTheme) }
    let cancelled = false
    postApi<{ user: Profile }>('/api/auth', { initData })
      .then(data => { if (!cancelled) { setProfile(data.user); setAuthError('') } })
      .catch(error => { if (!cancelled) setAuthError(localizedError(language, error)) })
    return () => { cancelled = true; tg?.offEvent?.('themeChanged', applyTheme) }
  }, [initData, tg, themePreference])

  useEffect(() => {
    if (!initData) return
    let cancelled = false
    postApi<{ projects: Project[] }>('/api/projects', { initData, action: 'list' })
      .then(result => { if (!cancelled) setProjects(result.projects ?? []) })
      .catch(error => { if (!cancelled) setProjectError(localizedError(language, error)) })
      .finally(() => { if (!cancelled) setProjectsLoaded(true) })
    return () => { cancelled = true }
  }, [initData])

  useEffect(() => {
    if (screen !== 'chat' || !initData || historyLoaded) return
    let cancelled = false
    postApi<{ messages: Message[] }>('/api/history', { initData, projectId: activeProjectId })
      .then(result => { if (!cancelled) setMessages(result.messages ?? []) })
      .catch(error => { if (!cancelled) setChatError(localizedError(language, error)) })
      .finally(() => { if (!cancelled) setHistoryLoaded(true) })
    return () => { cancelled = true }
  }, [screen, initData, historyLoaded, activeProjectId])

  useEffect(() => {
    const backButton = tg?.BackButton
    if (!backButton) return
    const handleBack = () => { if (screen) setScreen(null); else if (tab !== 'home') setTab('home') }
    if (screen || tab !== 'home') { backButton.onClick?.(handleBack); backButton.show?.() }
    else backButton.hide?.()
    return () => { backButton.offClick?.(handleBack); backButton.hide?.() }
  }, [screen, tab, tg])

  const userName = displayName.trim() || profile?.first_name || unsafeUser?.first_name || t('Mehmon')
  const visibleProjects = projects.filter(project => !!project.is_archived === (projectView === 'archived')).filter(project => project.name.toLocaleLowerCase().includes(projectSearch.trim().toLocaleLowerCase())).sort((a, b) => Number(!!b.is_pinned) - Number(!!a.is_pinned) || b.updated_at.localeCompare(a.updated_at))
  const tool = TOOLS.find(item => item.id === screen)
  const go = (next: Tab) => { haptic(); setScreen(null); setTab(next) }
  const openChat = (projectId: string | null, name: string) => {
    haptic()
    setActiveProjectId(projectId)
    setActiveProjectName(name)
    setChatMode('chat')
    setMessages([])
    setHistoryLoaded(false)
    setChatError('')
    setScreen('chat')
  }

  function exportChat() {
    if (!messages.length) return
    const transcript = messages.map(message => (message.role === 'user' ? 'YOU' : 'NEURA AI') + String.fromCharCode(10) + message.content).join(String.fromCharCode(10, 10))
    const blob = new Blob([transcript], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'neura-chat-' + new Date().toISOString().slice(0, 10) + '.txt'
    link.click()
    URL.revokeObjectURL(url)
  }

  async function clearChatHistory() {
    if (!initData || chatLoading || projectBusy || messages.length === 0) return
    if (!window.confirm(t('Chat tarixini butunlay o‘chirishni tasdiqlaysizmi?'))) return
    setProjectBusy(true)
    setChatError('')
    try {
      await postApi<{ deleted: number }>('/api/history', { initData, projectId: activeProjectId, action: 'clear' })
      setMessages([])
      setChatSearch('')
      setHistoryLoaded(true)
      tg?.HapticFeedback?.notificationOccurred?.('success')
    } catch (error) {
      setChatError(localizedError(language, error))
      tg?.HapticFeedback?.notificationOccurred?.('error')
    } finally {
      setProjectBusy(false)
    }
  }

  async function createProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = projectName.trim()
    if (!name || projectBusy) return
    if (!initData) { setProjectError(t('Loyiha yaratish uchun Mini App’ni Telegram ichidan oching.')); return }
    setProjectBusy(true)
    setProjectError('')
    try {
      const result = await postApi<{ project: Project }>('/api/projects', { initData, action: 'create', name })
      setProjects(current => [{ ...result.project, is_pinned: false, is_archived: false }, ...current].slice(0, 50))
      setProjectName('')
      openChat(result.project.id, result.project.name)
    } catch (error) {
      setProjectError(localizedError(language, error))
    } finally { setProjectBusy(false) }
  }

  async function renameProject(event: FormEvent<HTMLFormElement>, projectId: string) {
    event.preventDefault()
    const name = editingProjectName.trim()
    if (!name || !initData || projectBusy) return
    setProjectBusy(true)
    setProjectError('')
    try {
      const result = await postApi<{ project: Project }>('/api/projects', { initData, action: 'rename', projectId, name })
      setProjects(current => current.map(project => project.id === projectId ? { ...project, ...result.project } : project).sort((a, b) => Number(!!b.is_pinned) - Number(!!a.is_pinned) || b.updated_at.localeCompare(a.updated_at)))
      if (activeProjectId === projectId) setActiveProjectName(result.project.name)
      setEditingProjectId(null)
      setEditingProjectName('')
    } catch (error) {
      setProjectError(localizedError(language, error))
    } finally { setProjectBusy(false) }
  }

  async function updateProjectFlag(projectId: string, action: 'pin' | 'archive', enabled: boolean) {
    if (!initData || projectBusy) return
    setProjectBusy(true)
    setProjectError('')
    try {
      const result = await postApi<{ project: Project }>('/api/projects', { initData, action, projectId, enabled })
      setProjects(current => current.map(project => project.id === projectId ? { ...project, ...result.project } : project)
        .sort((a, b) => Number(!!b.is_pinned) - Number(!!a.is_pinned) || b.updated_at.localeCompare(a.updated_at)))
    } catch (error) {
      const message = error instanceof Error ? error.message : ''
      setProjectError(message.toLowerCase().includes('migration') ? t('Baza migratsiyasi kerak') : localizedError(language, error))
    } finally { setProjectBusy(false) }
  }

  async function deleteProject(projectId: string) {
    if (!initData || projectBusy) return
    if (!window.confirm(t('Loyihani va uning chat tarixini o‘chirishni tasdiqlaysizmi?'))) return
    setProjectBusy(true)
    setProjectError('')
    try {
      await postApi<{ deleted: boolean }>('/api/projects', { initData, action: 'delete', projectId })
      setProjects(current => current.filter(project => project.id !== projectId))
      if (activeProjectId === projectId) {
        setActiveProjectId(null)
        setActiveProjectName('Umumiy chat')
        setMessages([])
        setHistoryLoaded(false)
        setScreen(null)
      }
    } catch (error) {
      setProjectError(localizedError(language, error))
    } finally { setProjectBusy(false) }
  }

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const prompt = chatPrompt.trim()
    if (!prompt || chatLoading) return
    if (!initData) { setChatError(t('AI Chat uchun Mini App’ni Telegram ichidan oching.')); return }
    const previous = editingMessageIndex !== null ? messages.slice(0, editingMessageIndex) : messages
    const truncateFromMessageId = editingMessageId
    setChatPrompt('')
    setEditingMessageIndex(null)
    setEditingMessageId(null)
    setChatError('')
    setChatLoading(true)
    const controller = new AbortController()
    setChatAbortController(controller)
    if (chatMode === 'research') {
      setMessages([...previous, { role: 'user', content: prompt }])
      try {
        const result = await postApi<{ reply: string; credits: number; citations?: Citation[] }>('/api/chat', { initData, prompt, history: contextEnabled ? previous : [], projectId: activeProjectId, mode: chatMode, language, truncateFromMessageId, customInstructions: [responseStyle === 'concise' ? 'Prefer concise answers.' : responseStyle === 'detailed' ? 'Give detailed, structured explanations when useful.' : 'Use a balanced level of detail.', customInstructions].filter(Boolean).join('\\n\\n').slice(0, 1000) })
        setMessages(current => [...current, { role: 'assistant', content: result.reply, citations: result.citations ?? [] }])
        const refreshedHistory = await postApi<{ messages: Message[] }>('/api/history', { initData, projectId: activeProjectId })
        setMessages(refreshedHistory.messages ?? [])
        tg?.HapticFeedback?.notificationOccurred?.('success')
        if (activeProjectId) setProjects(current => current.map(project => project.id === activeProjectId ? { ...project, updated_at: new Date().toISOString() } : project).sort((a, b) => b.updated_at.localeCompare(a.updated_at)))
        setProfile(current => current ? { ...current, credits: result.credits } : current)
      } catch (error) {
        setMessages(current => current.slice(0, -1))
        setChatPrompt(prompt)
        setChatError(localizedError(language, error))
        tg?.HapticFeedback?.notificationOccurred?.('error')
      } finally { setChatLoading(false); setChatAbortController(null) }
      return
    }
    setMessages([...previous, { role: 'user', content: prompt }, { role: 'assistant', content: '' }])
    try {
      const response = await fetch('/api/chat', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ initData, prompt, history: contextEnabled ? previous : [], projectId: activeProjectId, mode: chatMode, language, stream: true, truncateFromMessageId, customInstructions: [responseStyle === 'concise' ? 'Prefer concise answers.' : responseStyle === 'detailed' ? 'Give detailed, structured explanations when useful.' : 'Use a balanced level of detail.', customInstructions].filter(Boolean).join('\n\n').slice(0, 1000) }),
        signal: controller.signal,
      })
      if (!response.ok) {
        const result = await response.json().catch(() => ({})) as { error?: string }
        throw new Error(result.error || 'Server bilan bog‘lanishda xatolik')
      }
      if (!response.body) throw new Error('Streaming response is unavailable')
      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      let receivedCredits: number | null = null
      const processFrame = (frame: string) => {
        for (const line of frame.split(/\r?\n/)) {
          if (!line.startsWith('data:')) continue
          const raw = line.slice(5).trim()
          if (!raw) continue
          const event = JSON.parse(raw) as { type?: string; text?: string; error?: string; credits?: number }
          if (event.type === 'delta' && typeof event.text === 'string') {
            setMessages(current => {
              const next = [...current]
              const last = next[next.length - 1]
              if (last?.role === 'assistant') next[next.length - 1] = { ...last, content: last.content + event.text }
              return next
            })
          } else if (event.type === 'done' && typeof event.credits === 'number') receivedCredits = event.credits
          else if (event.type === 'error') throw new Error(event.error || 'Javobni yaratishda xatolik yuz berdi.')
        }
      }
      try {
        while (true) {
          const { value, done } = await reader.read()
          if (done) break
          buffer += decoder.decode(value, { stream: true })
          let boundary = buffer.indexOf('\n\n')
          while (boundary >= 0) {
            processFrame(buffer.slice(0, boundary))
            buffer = buffer.slice(boundary + 2)
            boundary = buffer.indexOf('\n\n')
          }
        }
        buffer += decoder.decode()
        if (buffer.trim()) processFrame(buffer)
      } finally { reader.releaseLock() }
      if (receivedCredits !== null) {
        setProfile(current => current ? { ...current, credits: receivedCredits as number } : current)
        if (activeProjectId) setProjects(current => current.map(project => project.id === activeProjectId ? { ...project, updated_at: new Date().toISOString() } : project).sort((a, b) => b.updated_at.localeCompare(a.updated_at)))
      }
      const refreshedHistory = await postApi<{ messages: Message[] }>('/api/history', { initData, projectId: activeProjectId })
      setMessages(refreshedHistory.messages ?? [])
      tg?.HapticFeedback?.notificationOccurred?.('success')
    } catch (error) {
      if (!controller.signal.aborted) {
        setMessages(current => current.slice(0, -2))
        setChatPrompt(prompt)
        setChatError(localizedError(language, error))
        tg?.HapticFeedback?.notificationOccurred?.('error')
      }
    } finally { setChatLoading(false); setChatAbortController(null) }
  }


  async function runMessageAction(index: number, action: 'retry' | 'translate' | 'summarize') {
    if (chatLoading || messageActionKey) return
    const message = messages[index]
    if (!message || message.role !== 'assistant' || !message.content.trim() || !initData) return
    const preceding = messages.slice(0, index)
    let userIndex = -1
    for (let i = preceding.length - 1; i >= 0; i--) {
      if (preceding[i].role === 'user') { userIndex = i; break }
    }
    if (userIndex < 0) return
    const originalPrompt = messages[userIndex].content
    const history = action === 'retry' ? messages.slice(0, userIndex) : messages.slice(0, index)
    const prompt = action === 'retry'
      ? originalPrompt
      : action === 'translate'
        ? 'Translate the following assistant response into ' + (language === 'ru' ? 'Russian' : language === 'en' ? 'English' : 'Uzbek (Latin script)') + '. Preserve meaning and formatting. Return only the translation.\n\n' + message.content
        : 'Summarize the following assistant response in ' + (language === 'ru' ? 'Russian' : language === 'en' ? 'English' : 'Uzbek (Latin script)') + '. Keep the key facts and important caveats. Be concise.\n\n' + message.content
    const key = index + ':' + action
    setMessageActionKey(key)
    setChatError('')
    try {
      const result = await postApi<{ reply: string; credits: number; citations?: Citation[] }>('/api/chat', {
        initData, prompt, history, projectId: activeProjectId,
        mode: action === 'retry' ? chatMode : 'chat', language,
      })
      setMessages(current => [...current,
        { role: 'user', content: action === 'retry' ? originalPrompt : action === 'translate' ? t('Tarjima qilish') : t('Qisqartirish') },
        { role: 'assistant', content: result.reply, citations: result.citations ?? [] },
      ])
      setProfile(current => current ? { ...current, credits: result.credits } : current)
      if (activeProjectId) setProjects(current => current.map(project => project.id === activeProjectId ? { ...project, updated_at: new Date().toISOString() } : project).sort((x, y) => y.updated_at.localeCompare(x.updated_at)))
      tg?.HapticFeedback?.notificationOccurred?.('success')
    } catch (error) {
      setChatError(localizedError(language, error))
      tg?.HapticFeedback?.notificationOccurred?.('error')
    } finally {
      setMessageActionKey(null)
    }
  }

  async function createImage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const prompt = imagePrompt.trim()
    if (!prompt || imageLoading) return
    if (!initData) { setImageError(t('AI Image uchun Mini App’ni Telegram ichidan oching.')); return }
    setImageError('')
    setImageResult('')
    setImageLoading(true)
    try {
      const result = await postApi<{ image: string; credits: number }>('/api/image', { initData, prompt, size: imageSize, style: imageStyle })
      setImageResult(result.image)
      tg?.HapticFeedback?.notificationOccurred?.('success')
      setProfile(current => current ? { ...current, credits: result.credits } : current)
    } catch (error) {
      setImageError(localizedError(language, error))
      tg?.HapticFeedback?.notificationOccurred?.('error')
    } finally { setImageLoading(false) }
  }

  async function createVoice(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = voiceText.trim()
    if (!text || voiceLoading) return
    if (!initData) { setVoiceError(t('AI Voice uchun Mini App’ni Telegram ichidan oching.')); return }
    setVoiceError('')
    setVoiceAudio('')
    setVoiceLoading(true)
    try {
      const result = await postApi<{ audio: string; credits: number }>('/api/voice', { initData, text })
      setVoiceAudio(result.audio)
      tg?.HapticFeedback?.notificationOccurred?.('success')
      setProfile(current => current ? { ...current, credits: result.credits } : current)
    } catch (error) {
      setVoiceError(localizedError(language, error))
      tg?.HapticFeedback?.notificationOccurred?.('error')
    } finally { setVoiceLoading(false) }
  }

  async function startTranscriptionRecording() {
    if (recording || transcribeLoading) return
    if (!initData) { setVoiceError(t('AI Voice uchun Mini App’ni Telegram ichidan oching.')); return }
    setVoiceError('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const supportedType = ['audio/webm;codecs=opus', 'audio/mp4', 'audio/webm', 'audio/ogg;codecs=opus']
        .find(type => MediaRecorder.isTypeSupported(type))
      const recorder = supportedType ? new MediaRecorder(stream, { mimeType: supportedType }) : new MediaRecorder(stream)
      audioChunksRef.current = []
      recorder.ondataavailable = event => { if (event.data.size > 0) audioChunksRef.current.push(event.data) }
      recorder.onstop = () => {
        void (async () => {
          try {
            const blob = new Blob(audioChunksRef.current, { type: recorder.mimeType || 'audio/webm' })
            if (blob.size < 100) throw new Error(t('Yozuv juda qisqa yoki bo‘sh.'))
            if (blob.size > 3 * 1024 * 1024) throw new Error(t('Yozuv 3 MB dan oshmasligi kerak.'))
            const bytes = new Uint8Array(await blob.arrayBuffer())
            let binary = ''
            for (let offset = 0; offset < bytes.length; offset += 0x8000) {
              binary += String.fromCharCode(...bytes.subarray(offset, offset + 0x8000))
            }
            const result = await postApi<{ transcript: string; credits: number }>('/api/transcribe', {
              initData, audio: btoa(binary), contentType: (blob.type || 'audio/webm').split(';')[0],
            })
            setVoiceText(current => current.trim() ? current.trim() + '\n' + result.transcript : result.transcript)
            setProfile(current => current ? { ...current, credits: result.credits } : current)
            tg?.HapticFeedback?.notificationOccurred?.('success')
          } catch (error) {
            setVoiceError(localizedError(language, error))
            tg?.HapticFeedback?.notificationOccurred?.('error')
          } finally {
            mediaStreamRef.current?.getTracks().forEach(track => track.stop())
            mediaStreamRef.current = null
            recorderRef.current = null
            setRecording(false)
            setTranscribeLoading(false)
          }
        })()
      }
      mediaStreamRef.current = stream
      recorderRef.current = recorder
      recorder.start()
      setRecording(true)
    } catch (error) {
      setVoiceError(localizedError(language, error))
      setRecording(false)
    }
  }

  function stopTranscriptionRecording() {
    const recorder = recorderRef.current
    if (recorder?.state === 'recording') {
      setTranscribeLoading(true)
      recorder.stop()
    }
  }

  async function handleDocumentFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0]
    event.currentTarget.value = ''
    if (!file) return
    const extension = file.name.split('.').pop()?.toLowerCase()
    if (!['txt', 'md', 'csv'].includes(extension || '')) { setWorkspaceError(t('Unsupported file type. Choose TXT, MD or CSV.')); return }
    if (file.size > 1024 * 1024) { setWorkspaceError(t('File is too large. Maximum size is 1 MB.')); return }
    try {
      const content = await file.text()
      if (!content.trim()) { setWorkspaceError(t('The file is empty.')); return }
      if (content.length > 6000) { setWorkspaceError(t('File text exceeds the 6000 character limit.')); return }
      setWorkspacePrompt(content)
      setWorkspaceFileName(file.name)
      setWorkspaceError('')
    } catch {
      setWorkspaceError(t('Could not read this file.'))
    }
  }

  async function runWorkspace(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const prompt = workspacePrompt.trim()
    if (!prompt || workspaceLoading) return
    if (!initData) { setWorkspaceError(t('Ushbu vosita uchun Mini App’ni Telegram ichidan oching.')); return }
    const mode = screen === 'code' ? 'coding' : 'documents'
    const task = mode === 'documents'
      ? 'Quyidagi hujjat matnini tahlil qil. Avval asosiy mazmunini qisqacha bayon qil, keyin muhim faktlar va noaniq joylarni ajrat. Faqat berilgan matnga tayan.\n\n' + prompt
      : prompt
    setWorkspaceError('')
    setWorkspaceReply('')
    setWorkspaceLoading(true)
    try {
      const result = await postApi<{ reply: string; credits: number }>('/api/chat', { initData, prompt: task, mode, history: [], language })
      setWorkspaceReply(result.reply)
      setProfile(current => current ? { ...current, credits: result.credits } : current)
    } catch (error) {
      setWorkspaceError(localizedError(language, error))
    } finally { setWorkspaceLoading(false) }
  }

  const onboarding = onboardingStep < 5 ? <main className="neura-onboarding relative min-h-[100svh] w-full overflow-x-hidden bg-[radial-gradient(ellipse_at_50%_-15%,rgba(124,58,237,.32),transparent_52%),radial-gradient(ellipse_at_100%_100%,rgba(34,211,238,.10),transparent_42%),#0b0b14] px-4 pb-6 pt-[max(16px,env(safe-area-inset-top))] text-white sm:px-5 sm:pb-8 sm:pt-[max(24px,env(safe-area-inset-top))]">
    <div className="pointer-events-none absolute -left-24 top-1/3 h-64 w-64 rounded-full bg-violet-600/10 blur-3xl" />
    <div className="pointer-events-none absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-cyan-400/10 blur-3xl" />
    <div className="relative mx-auto flex min-h-[calc(100svh-40px)] w-full max-w-md flex-col sm:min-h-[calc(100svh-56px)]">
      <header className="mb-6 flex flex-wrap items-center justify-between gap-3 sm:mb-8">
        <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-violet-300/25 bg-gradient-to-br from-violet-500 to-cyan-400 text-lg font-black text-[#090914] shadow-lg shadow-violet-950/30">N</div>
          <div><p className="break-words text-sm font-bold tracking-[.12em] sm:text-base sm:tracking-[.16em]">NEURA <span className="font-medium text-cyan-300">AI</span></p><p className="text-[10px] tracking-[.18em] text-white/40">{t('Aqlli yordamchi · yagona ish maydoni')}</p></div>
        </div>
        <div className="flex min-w-0 flex-wrap items-center justify-end gap-1.5">{(['uz','en','ru'] as Language[]).map(code => <button key={code} onClick={() => changeLanguage(code)} aria-pressed={language === code} className={'rounded-lg border px-2 py-1.5 text-[10px] font-bold ' + (language === code ? 'border-cyan-300/60 bg-cyan-300/15 text-cyan-100' : 'border-white/10 bg-white/5 text-white/45')}>{code.toUpperCase()}</button>)}<button onClick={finishOnboarding} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-white/65 transition hover:bg-white/10 active:scale-95">{t('O‘tkazib yuborish')}</button></div>
      </header>
      <div className="mb-5 sm:mb-7">
        <div className="mb-2 flex items-center justify-between text-[10px] font-medium uppercase tracking-[.16em] text-white/40"><span>{t('Sozlash')}</span><span>{onboardingStep + 1} / 5</span></div>
        <div className="flex gap-1.5">{[0,1,2,3,4].map(step => <div key={step} className={'h-1 flex-1 rounded-full transition-all duration-300 ' + (step <= onboardingStep ? 'bg-gradient-to-r from-violet-400 to-cyan-300 shadow-[0_0_12px_rgba(139,92,246,.45)]' : 'bg-white/10')} />)}</div>
      </div>
      <div className="flex flex-1 flex-col justify-center py-4 pb-6 sm:pb-7">
        <div className="mb-6 flex justify-center">
          <div className="relative flex h-24 w-24 items-center justify-center rounded-[2rem] border border-violet-300/20 bg-gradient-to-br from-violet-500/20 to-cyan-400/10 shadow-2xl shadow-violet-950/30 backdrop-blur-xl">
            <div className="absolute inset-2 rounded-[1.4rem] border border-white/5" />
            <span className="bg-gradient-to-br from-white via-violet-100 to-cyan-200 bg-clip-text text-5xl font-black text-transparent">✦</span>
            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#0b0b14] bg-cyan-300 shadow-[0_0_14px_rgba(103,232,249,.8)]" />
          </div>
        </div>
        {onboardingStep === 0 && <div className="text-center">
          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[.24em] text-cyan-300">{t('Aqlli yordamchi · yagona ish maydoni')}</p>
          <h1 className="break-words text-[clamp(1.65rem,7vw,2rem)] font-extrabold leading-[1.15] tracking-tight"><span className="bg-gradient-to-r from-violet-300 to-cyan-300 bg-clip-text text-transparent">{t('NEURA AI’ga xush kelibsiz')}</span></h1>
          <p className="mx-auto mt-4 max-w-xs text-sm leading-6 text-white/55">{t('O‘qish, ijod va kundalik vazifalaringiz uchun barcha AI imkoniyatlari bir joyda.')}</p>
          <div className="mt-7 space-y-2.5 text-left">
            <div className="flex min-w-0 items-start gap-3 rounded-2xl border border-white/10 bg-white/[.045] p-3 sm:p-3.5 backdrop-blur"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-violet-400/15 text-lg">✧</span><div><p className="text-sm font-semibold">{t('Shaxsiy AI yordamchi')}</p><p className="mt-0.5 break-words text-xs leading-5 text-white/40">{t('Savollar, g‘oyalar va kundalik vazifalar')}</p></div></div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.045] p-3.5 backdrop-blur"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/15 text-lg">⌘</span><div><p className="text-sm font-semibold">{t('Foydali AI vositalari')}</p><p className="mt-0.5 text-xs text-white/40">{t('Matn, rasm, ovoz va kod bilan ishlash')}</p></div></div>
            <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[.045] p-3.5 backdrop-blur"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-400/15 text-lg">◈</span><div><p className="text-sm font-semibold">{t('Sizga mos tajriba')}</p><p className="mt-0.5 text-xs text-white/40">{t('Qiziqishlaringizga mos tavsiyalar')}</p></div></div>
          </div>
        </div>}
        {onboardingStep === 1 && <div>
          <div className="mb-2 text-center text-[11px] font-semibold uppercase tracking-[.2em] text-cyan-300">01 · {t('Siz haqingizda')}</div>
          <h1 className="text-center text-2xl font-extrabold tracking-tight">{t('O‘zingiz haqingizda ayting')}</h1>
          <p className="mt-3 text-center text-sm text-white/50">{t('NEURA sizga mosroq yordam berishi uchun')}</p>
          <textarea value={about} onChange={event=>setAbout(event.target.value)} maxLength={240} rows={4} placeholder={t('Masalan: Ingliz tili va dasturlashni o‘rganaman...')} className="mt-7 w-full rounded-2xl border border-white/10 bg-white/[.05] p-4 text-sm leading-6 text-white outline-none transition placeholder:text-white/25 focus:border-violet-400/50 focus:bg-white/[.07]" />
          <p className="mt-2 text-right text-xs text-white/35">{about.length}/240</p>
        </div>}
        {onboardingStep === 2 && <div>
          <div className="mb-2 text-center text-[11px] font-semibold uppercase tracking-[.2em] text-cyan-300">02 · {t('Qiziqishlar')}</div>
          <h1 className="text-center text-2xl font-extrabold tracking-tight">{t('Nimalar sizni qiziqtiradi?')}</h1>
          <p className="mt-3 text-center text-sm text-white/50">{t('Bir nechta yo‘nalishni tanlang')}</p>
          <div className="mt-6 grid grid-cols-2 gap-2 sm:mt-7 sm:gap-2.5">{interestOptions.map(([emoji,label])=><button key={label} onClick={()=>toggleInterest(label)} className={'flex min-h-[58px] min-w-0 items-center gap-2 rounded-2xl border px-2.5 py-3 text-left text-xs font-semibold leading-5 transition active:scale-[.98] sm:gap-2.5 sm:px-3 ' + (interests.includes(label) ? 'border-violet-300/60 bg-violet-400/15 text-white shadow-[0_0_18px_rgba(139,92,246,.12)]' : 'border-white/10 bg-white/[.04] text-white/65 hover:bg-white/[.07]')}><span className="shrink-0 text-lg">{emoji}</span><span className="min-w-0 flex-1 break-words">{t(label)}</span>{interests.includes(label) && <span className="ml-auto text-cyan-300">✓</span>}</button>)}</div>
        </div>}
        {onboardingStep === 3 && <div>
          <div className="mb-2 text-center text-[11px] font-semibold uppercase tracking-[.2em] text-cyan-300">03 · {t('Yo‘nalish')}</div>
          <h1 className="text-center text-2xl font-extrabold tracking-tight">{t('Sizning yo‘nalishingiz?')}</h1>
          <p className="mt-3 text-center text-sm text-white/50">{t('Tavsiyalarni moslashtirish uchun tanlang')}</p>
          <div className="mt-7 grid grid-cols-2 gap-2.5">{roleOptions.map(item=><button key={item} onClick={()=>setRole(item)} className={'min-w-0 rounded-2xl border px-2.5 py-4 text-xs font-semibold leading-5 transition active:scale-[.98] sm:px-3 sm:text-sm ' + (role===item ? 'border-violet-300/60 bg-violet-400/15 text-white shadow-[0_0_18px_rgba(139,92,246,.12)]' : 'border-white/10 bg-white/[.04] text-white/65 hover:bg-white/[.07]')}>{item==='Student'?'🎓':item==='Developer'?'💻':item==='Designer'?'🎨':item==='Content creator'?'🎬':item==='Founder'?'🚀':'✦'} <span className="ml-1">{t(item)}</span>{role===item && <span className="ml-2 text-cyan-300">✓</span>}</button>)}</div>
        </div>}
        {onboardingStep === 4 && <div>
          <div className="mb-2 text-center text-[11px] font-semibold uppercase tracking-[.2em] text-cyan-300">04 · {t('Profil')}</div>
          <h1 className="text-center text-2xl font-extrabold tracking-tight">{t('Sizni nima deb chaqiray?')}</h1>
          <p className="mt-3 text-center text-sm text-white/50">{t('Ismingizni kiriting')}</p>
          <input value={displayName} onChange={event=>setDisplayName(event.target.value)} maxLength={32} placeholder={t('Ismingiz')} className="mt-6 box-border block min-h-12 w-full min-w-0 max-w-full rounded-2xl border border-white/10 bg-white/[.05] px-4 py-3.5 text-base text-white outline-none transition placeholder:text-white/25 focus:border-violet-400/50 focus:bg-white/[.07]" />
          <p className="mt-3 text-center text-xs text-white/35">{t('Bu ism faqat ilova ichidagi profilingizda ko‘rinadi.')}</p>
        </div>}
      </div>
      <div className="mt-auto">
        <button onClick={()=>onboardingStep===4 ? finishOnboarding() : setOnboardingStep(step=>Math.min(4,step+1))} className="group flex min-h-12 w-full min-w-0 items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-violet-500 to-cyan-400 px-4 py-3.5 text-center text-sm font-bold leading-5 text-[#080812] shadow-lg shadow-violet-950/30 transition hover:brightness-110 active:scale-[.99]">{onboardingStep===4?t('NEURA AI’ni boshlash'):onboardingStep===0?t('Boshlash'):t('Davom etish')} <span className="text-base transition-transform group-hover:translate-x-1">→</span></button>
        <p className="mt-4 text-center text-[10px] tracking-wide text-white/30">NEURA AI · {t('Aqlli yordamchi · yagona ish maydoni')}</p>
      </div>
    </div>
  </main> : null

  let body: ReactNode
  if (screen === 'academy') {
    body = <LearningAcademy language={language} userId={profile?.telegram_id ?? null} onBack={() => setScreen(null)} />
  } else if (screen === 'chat') {
    body = <Screen backLabel={t('Orqaga')} title={activeProjectId ? activeProjectName : t('Umumiy chat')} onBack={() => setScreen(null)}>
      <div className="mb-3 flex items-center justify-between"><Status>{chatMode === 'research' ? t('Web Research = 2 kredit') : t('1 xabar = 1 kredit')}</Status><span className="text-xs text-white/50">{profile ? formatCredits(profile.credits, language) : '—'}</span></div>
      <div className="mb-3 flex flex-wrap justify-end gap-2"><button type="button" onClick={exportChat} disabled={!messages.length} className="rounded-lg border border-white/10 bg-white/[.04] px-3 py-1.5 text-[11px] text-cyan-100 disabled:opacity-30">{t('Chatni eksport qilish')}</button><button type="button" onClick={() => void clearChatHistory()} disabled={!messages.length || chatLoading || projectBusy || !initData} className="rounded-lg border border-red-400/20 bg-red-400/[.06] px-3 py-1.5 text-[11px] text-red-200 disabled:opacity-30">{projectBusy ? '…' : t('Tarixni tozalash')}</button></div>
      <div className="mb-3 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-black/20 p-1">
        <button type="button" onClick={() => setChatMode('chat')} aria-pressed={chatMode === 'chat'} className={'rounded-lg px-3 py-2 text-xs font-medium transition ' + (chatMode === 'chat' ? 'bg-violet-500/25 text-white' : 'text-white/45')}>{t('Oddiy chat')}</button>
        <button type="button" onClick={() => setChatMode('research')} aria-pressed={chatMode === 'research'} className={'rounded-lg px-3 py-2 text-xs font-medium transition ' + (chatMode === 'research' ? 'bg-cyan-400/20 text-cyan-100' : 'text-white/45')}>{t('Web Research')}</button>
      </div>
      <input value={chatSearch} onChange={event => setChatSearch(event.target.value)} placeholder={t('Xabarlarni qidirish')} aria-label={t('Xabarlarni qidirish')} className="mb-3 w-full rounded-xl border border-white/10 bg-white/[.04] px-3 py-2.5 text-xs text-white outline-none placeholder:text-white/35 focus:border-cyan-300/40" />
      <div id="neura-chat-messages" className="mb-3 max-h-[58svh] min-h-64 space-y-3 overflow-y-auto rounded-2xl border border-white/10 bg-black/20 p-3">
        {messages.length > 0 && chatSearch.trim() && !messages.some(message => message.content.toLocaleLowerCase().includes(chatSearch.trim().toLocaleLowerCase())) && <p className="py-8 text-center text-xs text-white/40">{t('Natija topilmadi')}</p>}
        {messages.length === 0 && <div className="py-7 text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/15 bg-gradient-to-br from-violet-500/20 to-cyan-400/10 text-violet-200"><Icon name="sparkle" size={26} /></div>
          <p className="font-semibold">{chatMode === 'research' ? 'NEURA AI · ' + t('NEURA AI Research') : 'NEURA AI'}</p>
          <p className="mx-auto mt-1 max-w-[230px] text-xs leading-5 text-white/45">{t('Savolingizni yozing. Javoblar shu yerda ko‘rinadi.')}</p>
          <div className="mt-5 grid grid-cols-1 gap-2 text-left">
            {[
              { label: 'Mavzuni sodda tushuntir', prompt: 'Quyidagi mavzuni sodda tilda, misollar bilan tushuntir: ' },
              { label: 'Menga reja tuzib ber', prompt: 'Maqsadimga erishish uchun aniq, bosqichma-bosqich reja tuzib ber: ' },
              { label: 'Matnni yaxshilab ber', prompt: 'Quyidagi matnni mazmunini saqlagan holda aniq va ravon qilib tahrirla: ' },
            ].map(item => <button key={item.label} type="button" onClick={() => setChatPrompt(t(item.prompt))} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[.04] px-3 py-3 text-xs text-white/75 transition hover:border-violet-300/25 hover:bg-white/[.07] active:scale-[.99]"><span>{t(item.label)}</span><Icon name="next" size={14} /></button>)}
          </div>
        </div>}
        {messages.map((message, index) => ({ message, index })).filter(({ message }) => !chatSearch.trim() || message.content.toLocaleLowerCase().includes(chatSearch.trim().toLocaleLowerCase())).map(({ message, index }) => <div key={index} className={message.role === 'user' ? 'ml-8 rounded-2xl rounded-br-sm bg-violet-500/25 p-3 text-sm' : 'mr-2 rounded-2xl rounded-bl-sm border border-white/5 bg-white/[.07] p-3 text-sm text-white/90'}>
          <div className="mb-2 flex items-center justify-between gap-2"><p className="text-[10px] font-semibold tracking-wide text-white/40">{message.role === 'user' ? t('Siz') : 'NEURA AI'}</p>
            {message.role === 'user' && <button type="button" disabled={chatLoading || !!messageActionKey} onClick={() => { setEditingMessageIndex(index); setEditingMessageId(message.id ?? null); setChatPrompt(message.content); setChatError('') }} className="rounded-lg px-2 py-1 text-[10px] text-violet-200/80 hover:bg-white/10 disabled:opacity-30">{t('Xabarni tahrirlash')}</button>}
            {message.role === 'assistant' && <div className="flex flex-wrap items-center gap-1">
              <button type="button" onClick={() => { void navigator.clipboard?.writeText(message.content) }} className="rounded-lg px-2 py-1 text-[10px] text-cyan-300/75 transition hover:bg-cyan-300/10 hover:text-cyan-200">{t('Nusxa olish')}</button>
              {!!message.content.trim() && <button type="button" disabled={!!messageActionKey || chatLoading} onClick={() => void runMessageAction(index, 'retry')} className="rounded-lg px-2 py-1 text-[10px] text-white/55 transition hover:bg-white/10 disabled:opacity-30">{messageActionKey === index + ':retry' ? t('Amal bajarilmoqda…') : t('Qayta urinish')}</button>}
              {!!message.content.trim() && <button type="button" disabled={!!messageActionKey || chatLoading} onClick={() => void runMessageAction(index, 'translate')} className="rounded-lg px-2 py-1 text-[10px] text-white/55 transition hover:bg-white/10 disabled:opacity-30">{messageActionKey === index + ':translate' ? '…' : t('Tarjima qilish')}</button>}
              {!!message.content.trim() && <button type="button" disabled={!!messageActionKey || chatLoading} onClick={() => void runMessageAction(index, 'summarize')} className="rounded-lg px-2 py-1 text-[10px] text-white/55 transition hover:bg-white/10 disabled:opacity-30">{messageActionKey === index + ':summarize' ? '…' : t('Qisqartirish')}</button>}
            </div>}
          </div>
          <div className="whitespace-pre-wrap break-words leading-6">{renderMessageContent(message.content)}</div>
          {!!message.citations?.length && <div className="mt-3 border-t border-white/10 pt-2">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-cyan-200/70">{t('Manbalar')}</p>
            <div className="space-y-1">{message.citations.map((citation, citationIndex) => <a key={citation.url + citationIndex} href={citation.url} target="_blank" rel="noopener noreferrer" className="block break-all text-xs leading-5 text-cyan-300 underline decoration-cyan-300/30 underline-offset-2">{citation.title}</a>)}</div>
          </div>}
        </div>)}
        {chatLoading && <div className="mr-5 flex items-center justify-between gap-2 rounded-2xl border border-white/5 bg-white/[.07] p-3 text-sm text-white/60"><span className="flex min-w-0 items-center gap-2"><span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-cyan-300" /> {chatMode === 'research' ? t('Internetdan izlanmoqda…') : t('Javob tayyorlanmoqda…')}</span>{chatMode !== 'research' && <button type="button" onClick={() => chatAbortController?.abort()} className="shrink-0 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-white/75">{t('To‘xtatish')}</button>}</div>}
      </div>
      {chatError && <p className="mb-3 rounded-xl bg-red-500/10 p-3 text-xs text-red-300">{chatError}</p>}
      {editingMessageIndex !== null && <div className="mb-2 flex items-center justify-between rounded-lg border border-violet-300/20 bg-violet-400/10 px-3 py-2 text-xs text-violet-100"><span>{t('Xabarni tahrirlash')}</span><button type="button" onClick={() => { setEditingMessageIndex(null); setEditingMessageId(null); setChatPrompt('') }} className="rounded px-2 py-1 hover:bg-white/10">{t('Tahrirlash bekor')}</button></div>}
      {historyLoaded && messages.length === 0 && <button type="button" onClick={() => { setChatPrompt(''); setChatSearch(''); setChatError(''); document.getElementById('neura-chat-input')?.focus() }} className="mb-3 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 px-4 py-3 text-sm font-bold text-[#080812] shadow-lg shadow-violet-950/20 transition hover:brightness-110 active:scale-[.99]">{t('Boshlash')} <span aria-hidden="true">→</span></button>}
      <form onSubmit={sendMessage} className="flex min-w-0 items-end gap-2">
        <input id="neura-chat-input" value={chatPrompt} onChange={event => setChatPrompt(event.target.value)} maxLength={6000} placeholder={t('Xabaringizni yozing...')} className="box-border min-h-11 min-w-0 max-w-full flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-3 text-sm leading-5 outline-none placeholder:text-white/30 focus:border-violet-400/50" />
        <button disabled={!historyLoaded || chatLoading || !chatPrompt.trim()} aria-label={editingMessageIndex !== null ? t('Tahrirni yuborish') : t('Xabar yuborish')} className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400 text-black disabled:opacity-40"><Icon name="send" size={19} /></button>
      </form>
      <p className="mt-2 text-[10px] text-white/35">{chatMode === 'research' ? t('Manbalar suhbat tarixida saqlanadi. Web qidiruv 2 kredit sarflaydi.') : t('Suhbat tarixi profilingizda saqlanadi.')}</p>
    </Screen>
  } else if (screen === 'image') {
    body = <Screen backLabel={t('Orqaga')} title={t('AI Image')} onBack={() => setScreen(null)}>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><Status>{t('1 rasm = 5 kredit')}</Status><span className="text-xs text-white/50">{profile ? formatCredits(profile.credits, language) : '—'}</span></div>
      <form onSubmit={createImage} className="space-y-3">
        <textarea value={imagePrompt} onChange={event => setImagePrompt(event.target.value)} maxLength={1500} rows={4} placeholder={t('Qanday rasm yaratilsin? Batafsil tasvir yozing...')} className="block min-h-28 w-full min-w-0 max-w-full resize-none rounded-xl border border-white/10 bg-white/5 p-3 text-sm leading-6 outline-none placeholder:text-white/30 focus:border-violet-400/50" />
        <div className={card + ' p-3'}><p className="mb-2 text-xs font-medium text-white/60">{t('Rasm nisbati')}</p><div className="grid grid-cols-3 gap-2">{([['1024x1024','Kvadrat'],['1024x1536','Portret'],['1536x1024','Landshaft']] as const).map(([size,label]) => <button key={size} type="button" onClick={() => { haptic(); setImageSize(size) }} aria-pressed={imageSize === size} className={'flex min-h-11 min-w-0 items-center justify-center rounded-xl border px-1.5 py-2 text-center text-[11px] leading-4 break-words ' + (imageSize === size ? 'border-cyan-300/50 bg-cyan-300/10 text-cyan-100' : 'border-white/10 bg-white/5 text-white/55')}>{t(label)}</button>)}</div></div>
        <div className={card + ' p-3'}><p className="mb-2 text-xs font-medium text-white/60">{t('Rasm uslubi')}</p><div className="grid grid-cols-3 gap-2">{([['auto','Avtomatik'],['photo','Fotorealistik'],['3d','3D'],['anime','Anime'],['illustration','Illustratsiya']] as const).map(([style,label]) => <button key={style} type="button" onClick={() => { haptic(); setImageStyle(style) }} aria-pressed={imageStyle === style} className={'flex min-h-11 min-w-0 items-center justify-center rounded-xl border px-1.5 py-2 text-center text-[11px] leading-4 break-words ' + (imageStyle === style ? 'border-violet-300/50 bg-violet-300/10 text-violet-100' : 'border-white/10 bg-white/5 text-white/55')}>{t(label)}</button>)}</div></div>
        <button disabled={imageLoading || !imagePrompt.trim()} className="w-full rounded-xl bg-gradient-to-r from-fuchsia-500 to-violet-500 px-4 py-3 text-sm font-semibold text-white disabled:opacity-40">{imageLoading ? t('Rasm yaratilmoqda…') : t('Rasm yaratish')}</button>
      </form>
      {imageError && <p className="mt-3 rounded-xl bg-red-500/10 p-3 text-xs text-red-300">{imageError}</p>}
      {imageResult && <div className="mt-4 space-y-2"><img src={imageResult} alt={t('Rasm yaratish')} className="block h-auto w-full rounded-2xl border border-white/10 object-contain" /><a href={imageResult} download="neura-ai-image.png" className="block rounded-xl border border-white/10 p-3 text-center text-sm">{t('Rasmni saqlash')}</a></div>}
    </Screen>
  } else if (screen === 'voice') {
    body = <Screen backLabel={t('Orqaga')} title={t('AI Voice')} onBack={() => setScreen(null)}>
      <div className="mb-3 flex items-center justify-between"><Status>{t('1 audio = 2 kredit')}</Status><span className="text-xs text-white/50">{profile ? formatCredits(profile.credits, language) : '—'}</span></div>
      <form onSubmit={createVoice} className="space-y-3">
        <p className="text-[10px] leading-4 text-white/40">{t('Ovoz NEURA AI tomonidan yaratiladi.')}</p>
        <button type="button" onClick={recording ? stopTranscriptionRecording : startTranscriptionRecording} disabled={transcribeLoading} className="w-full rounded-xl border border-cyan-300/30 bg-cyan-300/10 px-4 py-3 text-sm font-medium text-cyan-100 disabled:opacity-40">{transcribeLoading ? t('Ovoz matnga aylantirilmoqda…') : recording ? t('Yozishni to‘xtatish') : t('Ovozdan matn olish')}</button>
        <p className="text-[10px] leading-4 text-white/40">{t('Mikrofon orqali gapiring — matn shu maydonga qo‘shiladi. Transkripsiya 1 kredit.')}</p>
        <textarea value={voiceText} onChange={event => setVoiceText(event.target.value)} maxLength={3000} rows={5} placeholder={t('Ovozga aylantiriladigan matnni kiriting...')} className="w-full resize-none rounded-xl border border-white/10 bg-white/5 p-3 text-sm outline-none placeholder:text-white/30 focus:border-cyan-400/50" />
        <button disabled={voiceLoading || !voiceText.trim()} className="w-full rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-4 py-3 text-sm font-semibold text-black disabled:opacity-40">{voiceLoading ? t('Ovoz yaratilmoqda…') : t('Ovoz yaratish')}</button>
      </form>
      {voiceError && <p className="mt-3 rounded-xl bg-red-500/10 p-3 text-xs text-red-300">{voiceError}</p>}
      {voiceAudio && <div className={card + ' mt-4 space-y-3 p-4'}><p className="text-sm font-medium">{t('Tayyor audio')}</p><audio controls src={voiceAudio} className="w-full" /><a href={voiceAudio} download="neura-ai-voice.mp3" className="block rounded-xl border border-white/10 p-3 text-center text-sm" >{t('Audioni saqlash')}</a></div>}
    </Screen>
  } else if (screen === 'docs' || screen === 'code') {
    const documentsMode = screen === 'docs'
    body = <Screen backLabel={t('Orqaga')} title={t(documentsMode ? 'AI Documents' : 'AI Coding')} onBack={() => setScreen(null)}>
      <div className="mb-3 flex items-center justify-between"><Status>{t('1 so‘rov = 1 kredit')}</Status><span className="text-xs text-white/50">{profile ? formatCredits(profile.credits, language) : '—'}</span></div>
      <form onSubmit={runWorkspace} className="space-y-3">
        {documentsMode && <div className="rounded-xl border border-white/10 bg-white/[.035] p-3"><label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-white/15 px-3 py-3 text-sm font-medium text-white/80 transition hover:bg-white/[.04]"><span>↑</span><span>{t('Upload a text file')}</span><input type="file" accept=".txt,.md,.csv,text/plain,text/markdown,text/csv" onChange={handleDocumentFile} className="sr-only" /></label><p className="mt-2 text-center text-[10px] text-white/35">{t('Supported: TXT, MD, CSV · up to 1 MB')}</p>{workspaceFileName && <div className="mt-2 flex items-center justify-between gap-2 text-xs text-cyan-200"><span className="truncate">{t('File loaded')}: {workspaceFileName}</span><button type="button" onClick={() => { setWorkspaceFileName(''); setWorkspacePrompt('') }} className="shrink-0 text-white/50 underline">{t('Remove file')}</button></div>}</div>}
        <textarea value={workspacePrompt} onChange={event => setWorkspacePrompt(event.target.value)} maxLength={6000} rows={8} placeholder={t(documentsMode ? 'Hujjat matnini shu yerga joylang (6000 belgigacha)...' : 'Vazifani yozing yoki kodingizni joylang. Masalan: xatoni top va tuzatilgan variantni tushuntir...')} className="block min-h-36 w-full min-w-0 max-w-full resize-y rounded-xl border border-white/10 bg-white/5 p-3 text-sm leading-6 outline-none placeholder:text-white/30 focus:border-violet-400/50" />
        <button disabled={workspaceLoading || !workspacePrompt.trim()} className="w-full rounded-xl bg-gradient-to-r from-indigo-500 to-violet-500 px-4 py-3 text-sm font-semibold disabled:opacity-40">{workspaceLoading ? t('Tahlil qilinmoqda…') : documentsMode ? t('Hujjatni tahlil qilish') : t('Kod bo‘yicha yordam olish')}</button>
      </form>
      {workspaceError && <p className="mt-3 rounded-xl bg-red-500/10 p-3 text-xs text-red-300">{workspaceError}</p>}
      {workspaceReply && <div className={card + ' mt-4 p-4'}><p className="mb-2 text-xs font-semibold text-cyan-300">NEURA AI</p><p className="whitespace-pre-wrap break-words text-sm leading-6 text-white/85">{workspaceReply}</p></div>}
      <p className="mt-3 text-[10px] text-white/35">{documentsMode ? t('TXT, MD va CSV fayllari hozircha 6000 belgigacha tahlil qilinadi. PDF va DOCX qo‘llovi keyingi bosqichda.') : t('Kod tahlil qilinadi, lekin avtomatik bajarilmaydi.')}</p>
    </Screen>
  } else if (tool) {
    body = <Screen backLabel={t('Orqaga')} title={t(tool.name)} onBack={() => setScreen(null)}>
      <div className={card + ' p-5'}>
        <div className={'mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ' + tool.gradient}><Icon name={tool.id} /></div>
        <p className="mb-3 text-sm text-white/70">{t(tool.desc)}</p>
        {tool.active ? <Status>{t('Ulangan')}</Status> : <Status>{t('Keyingi bosqich')}</Status>}
        <p className="mt-3 text-xs text-white/40">{tool.active ? t('Ushbu vosita backend API orqali ishlaydi.') : t('Bu vosita provayderi va server integratsiyasi tugagach ishga tushadi.')}</p>
      </div>
    </Screen>
  } else if (screen && INFO[screen]) {
    body = <Screen backLabel={t('Orqaga')} title={t(INFO[screen].title)} onBack={() => setScreen(null)}><div className={card + ' p-5 text-sm text-white/70'}>{t(INFO[screen].text)}{screen !== 'settings' && <div className="mt-3"><Status>{t('Keyingi bosqich')}</Status></div>}</div></Screen>
  } else if (tab === 'home') {
    const homeTools = TOOLS.filter(item => ['chat', 'research', 'image', 'voice', 'docs', 'code'].includes(item.id))
    const recentProjects = projects.filter(project => !project.is_archived).slice(0, 3)
    const quickPrompts = [
      { label: 'Mavzuni sodda tushuntir', prompt: 'Quyidagi mavzuni sodda tilda, misollar bilan tushuntir: ', icon: 'chat' },
      { label: 'Menga reja tuzib ber', prompt: 'Maqsadimga erishish uchun aniq, bosqichma-bosqich reja tuzib ber: ', icon: 'history' },
      { label: 'Matnni yaxshilab ber', prompt: 'Quyidagi matnni mazmunini saqlagan holda aniq va ravon qilib tahrirla: ', icon: 'edit' },
    ]
    body = <div className="neura-home mx-auto w-full max-w-2xl p-4">
      <header className="neura-home-header mb-6 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className="neura-brand-mark flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-xl font-black">N</div>
          <div className="min-w-0">
            <p className="text-sm font-extrabold tracking-[.16em]">NEURA <span className="text-cyan-300">AI</span></p>
            <p className="truncate text-[10px] text-white/40">{t('Aqlli yordamchi · yagona ish maydoni')}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={() => setScreen('plans')} className="neura-credit-pill flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold">
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(103,232,249,.8)]" />
            {profile ? formatCredits(profile.credits, language) : '—'}
          </button>
          <button type="button" onClick={() => go('profile')} aria-label={t('Profil')} className="neura-avatar flex h-10 w-10 items-center justify-center rounded-full text-sm font-bold">{userName[0]?.toUpperCase()}</button>
        </div>
      </header>

      <section className="neura-home-hero relative mb-6 overflow-hidden rounded-[28px] border p-5 sm:p-6">
        <div className="neura-hero-orb pointer-events-none absolute -right-12 -top-16 h-48 w-48 rounded-full blur-3xl" />
        <div className="relative">
          <div className="mb-5 flex items-center gap-2">
            <span className="neura-live-dot h-2 w-2 rounded-full" />
            <span className="text-[10px] font-bold uppercase tracking-[.2em] text-cyan-200/80">NEURA AI · WORKSPACE</span>
          </div>
          <p className="text-sm text-white/55">{t('Salom,')}</p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight sm:text-4xl">{userName}<span className="text-cyan-300">.</span></h1>
          <p className="mt-3 max-w-sm text-sm leading-6 text-white/60">{t('O‘qish, ijod va kundalik vazifalaringiz uchun barcha AI imkoniyatlari bir joyda.')}</p>
          <form onSubmit={event => { event.preventDefault(); if (!homePrompt.trim()) return; setChatPrompt(homePrompt.trim()); setHomePrompt(''); openChat(null, t('Umumiy chat')) }} className="neura-home-composer mt-6 flex min-w-0 items-center gap-2 rounded-2xl border p-2">
            <span className="pl-2 text-cyan-200"><Icon name="sparkle" size={19} /></span>
            <input value={homePrompt} onChange={event => setHomePrompt(event.target.value)} maxLength={6000} placeholder={t('Xabaringizni yozing...')} aria-label={t('Xabaringizni yozing...')} className="min-w-0 flex-1 bg-transparent px-1 py-3 text-sm text-white outline-none placeholder:text-white/35" />
            <button type="submit" disabled={!homePrompt.trim()} aria-label={t('Boshlash')} className="neura-send-button flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-[#080812] disabled:opacity-35"><Icon name="send" size={18} /></button>
          </form>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {quickPrompts.map(item => <button key={item.label} type="button" onClick={() => { setChatPrompt(t(item.prompt)); openChat(null, t('Umumiy chat')) }} className="neura-prompt-chip inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-[10px] font-medium">
              <Icon name={item.icon} size={13} />{t(item.label)}
            </button>)}
          </div>
        </div>
      </section>

      {authError && <div className="mb-4 rounded-xl border border-amber-400/20 bg-amber-400/10 p-3 text-xs text-amber-200">{authError}</div>}

      <section className="mb-6">
        <div className="mb-3 flex items-center justify-between gap-2">
          <div><h2 className="text-base font-bold">{t('Tez boshlash')}</h2><p className="mt-0.5 text-[11px] text-white/40">{t('AI vosital')}</p></div>
          <button type="button" onClick={() => go('discover')} className="inline-flex items-center gap-1 text-xs font-semibold text-cyan-300">{t('Barchasi')} <Icon name="next" size={14} /></button>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {homeTools.map(item => <button key={item.id} type="button" onClick={() => item.id === 'chat' ? openChat(null, t('Umumiy chat')) : setScreen(item.id)} className="neura-tool-card group flex min-h-[112px] min-w-0 flex-col items-start rounded-2xl border p-3.5 text-left transition active:scale-[.98]">
            <div className={'mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ' + item.gradient}><Icon name={item.id} size={19} /></div>
            <span className="text-sm font-semibold">{t(item.name)}</span>
            <span className="mt-1 text-[10px] text-white/40">{t(item.active ? 'API tayyor' : 'Tez kunda')}</span>
          </button>)}
        </div>
      </section>

      <section className="mb-6">
        <button type="button" onClick={() => setScreen('academy')} className="flex w-full items-center gap-3 rounded-2xl border border-cyan-300/20 bg-gradient-to-r from-violet-500/15 to-cyan-400/10 p-4 text-left transition active:scale-[.99]">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-2xl">🎓</span>
          <span className="min-w-0 flex-1">
            <span className="block text-sm font-bold">Learning Academy</span>
            <span className="mt-1 block text-[10px] leading-4 text-white/50">IELTS · Digital SAT · Mathematics</span>
          </span>
          <Icon name="next" size={17} />
        </button>
      </section>

      <section className="mb-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h2 className="text-base font-bold">{t('Loyihalar')}</h2>
          <button type="button" onClick={() => go('history')} className="text-xs font-semibold text-cyan-300">{t('Barchasi')}</button>
        </div>
        <button type="button" onClick={() => openChat(null, t('Umumiy chat'))} className="neura-project-row mb-2 flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition active:scale-[.99]">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-400/15 text-violet-200"><Icon name="chat" size={19} /></span>
          <span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{t('Umumiy chat')}</span><span className="mt-0.5 block text-[10px] text-white/40">{t('Loyihaga biriktirilmagan suhbatlar')}</span></span>
          <Icon name="next" size={16} />
        </button>
        {recentProjects.map(project => <button key={project.id} type="button" onClick={() => openChat(project.id, project.name)} className="neura-project-row mb-2 flex w-full items-center gap-3 rounded-2xl border p-3.5 text-left transition active:scale-[.99]">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyan-300/10 text-cyan-200"><Icon name="folder" size={18} /></span>
          <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold">{project.name}</span><span className="mt-0.5 block text-[10px] text-white/40">{t('Yangilangan:')} {new Date(project.updated_at).toLocaleDateString(language === 'ru' ? 'ru-RU' : language === 'en' ? 'en-US' : 'uz-UZ')}</span></span>
          <Icon name="next" size={16} />
        </button>)}
        {recentProjects.length === 0 && <p className="px-1 py-2 text-xs text-white/35">{t('Hozircha loyiha yo‘q. Yuqoridan birinchi loyihangizni yarating.')}</p>}
      </section>

      <section className="neura-plan-strip flex items-center justify-between gap-3 rounded-2xl border p-4">
        <div className="min-w-0"><p className="text-[10px] font-semibold uppercase tracking-[.14em] text-white/40">{t('Tarif')}</p><p className="mt-1 text-sm font-bold">{profile?.plan ?? 'FREE'}</p><p className="mt-0.5 text-[11px] text-white/45">{profile ? formatCredits(profile.credits, language) : t('Kredit balansi ulanmoqda')}</p></div>
        <button type="button" onClick={() => setScreen('plans')} className="neura-plan-button shrink-0 rounded-xl px-4 py-2.5 text-xs font-bold">{t('Tariflar')}</button>
      </section>
    </div>
  } else if (tab === 'discover') {
    const filtered = TOOLS.filter(item => (t(item.name) + t(item.desc)).toLowerCase().includes(query.toLowerCase()))
    body = <div className="p-4"><h2 className="mb-3 text-xl font-semibold">{t('Kashf qilish')}</h2>
      <input value={query} onChange={event => setQuery(event.target.value)} placeholder={t('Vosita qidirish...')} className="mb-4 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm outline-none placeholder:text-white/30" />
      <div className="space-y-3">{filtered.map(item => <button key={item.id} onClick={() => item.id === 'chat' ? openChat(null, 'Umumiy chat') : setScreen(item.id)} className={card + ' flex w-full items-center gap-3 p-4 text-left active:opacity-70'}>
        <div className={'flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ' + item.gradient}><Icon name={item.id} size={20} /></div>
        <div className="min-w-0 flex-1"><p className="text-sm font-medium">{t(item.name)}</p><p className="text-xs text-white/50">{t(item.desc)}</p></div><Icon name="next" size={16} />
      </button>)}{filtered.length === 0 && <p className="text-sm text-white/40">{t('Hech narsa topilmadi.')}</p>}</div>
    </div>
  } else if (tab === 'history') {
    body = <div className="p-4">
      <div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-semibold">{t('Loyihalar')}</h2><Status>{projects.length}/50</Status></div>
      <form onSubmit={createProject} className={card + ' mb-3 flex gap-2 p-3'}>
        <input value={projectName} onChange={event => setProjectName(event.target.value)} maxLength={60} placeholder={t('Yangi loyiha nomi...')} className="min-w-0 flex-1 bg-transparent px-2 text-sm outline-none placeholder:text-white/35" />
        <button disabled={!projectName.trim() || projectBusy} className="rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 px-4 py-2 text-sm font-bold text-black disabled:opacity-40">{projectBusy ? '…' : '+'}</button>
      </form>
      {projectError && <p className="mb-3 rounded-xl bg-red-500/10 p-3 text-xs text-red-300">{projectError}</p>}
      <button onClick={() => openChat(null, 'Umumiy chat')} className={card + ' mb-3 flex w-full items-center gap-3 p-4 text-left'}>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500/25 to-cyan-400/20"><Icon name="chat" size={20} /></div>
        <div className="min-w-0 flex-1"><p className="text-sm font-semibold">{t('Umumiy chat')}</p><p className="text-xs text-white/45">{t('Loyihaga biriktirilmagan suhbatlar')}</p></div><Icon name="next" size={16} />
      </button>
      <div className="mb-3 grid grid-cols-2 gap-2 rounded-xl border border-white/10 bg-black/20 p-1">
        <button type="button" onClick={() => setProjectView('active')} aria-pressed={projectView === 'active'} className={'rounded-lg px-3 py-2 text-xs ' + (projectView === 'active' ? 'bg-violet-500/25 text-white' : 'text-white/45')}>{t('Faol')}</button>
        <button type="button" onClick={() => setProjectView('archived')} aria-pressed={projectView === 'archived'} className={'rounded-lg px-3 py-2 text-xs ' + (projectView === 'archived' ? 'bg-cyan-400/20 text-cyan-100' : 'text-white/45')}>{t('Arxiv')}</button>
      </div>
      <input value={projectSearch} onChange={event => setProjectSearch(event.target.value)} placeholder={t('Loyihalarni qidirish...')} aria-label={t('Loyihalarni qidirish...')} className="mb-3 w-full rounded-xl border border-white/10 bg-white/[.04] px-3 py-2.5 text-xs text-white" />
      {!projectsLoaded ? <p className="py-6 text-center text-xs text-white/40">{t('Loyihalar yuklanmoqda…')}</p> : visibleProjects.length === 0 ? <div className={card + ' p-6 text-center text-sm text-white/50'}>{projectSearch.trim() ? t('Natija topilmadi') : projectView === 'archived' ? t('Arxiv bo‘sh') : t('Faol loyihalar yo‘q')}</div> :
        <div className="space-y-2">{visibleProjects.map(project => <div key={project.id} className={card + ' flex items-center gap-1 p-3'}>
          {editingProjectId === project.id ? <form onSubmit={event => renameProject(event, project.id)} className="flex min-w-0 flex-1 gap-2">
            <input autoFocus value={editingProjectName} onChange={event => setEditingProjectName(event.target.value)} maxLength={60} className="min-w-0 flex-1 rounded-lg border border-white/10 bg-white/5 px-2 py-2 text-sm outline-none focus:border-violet-400/50" />
            <button type="submit" disabled={!editingProjectName.trim() || projectBusy} className="rounded-lg bg-cyan-300/15 px-3 text-xs text-cyan-200 disabled:opacity-40">{t('Saqlash')}</button>
            <button type="button" onClick={() => setEditingProjectId(null)} className="rounded-lg px-2 text-xs text-white/45">✕</button>
          </form> : <>
            <button onClick={() => openChat(project.id, project.name)} className="flex min-w-0 flex-1 items-center gap-3 text-left">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 to-violet-500/20"><Icon name="folder" size={19} /></div>
              <div className="min-w-0 flex-1"><p className="flex items-center gap-1 truncate text-sm font-semibold">{project.name}{project.is_pinned && <span className="text-[9px] text-cyan-200">· {t('Mahkamlangan')}</span>}</p><p className="text-[10px] text-white/40">{t('Yangilangan:')} {new Date(project.updated_at).toLocaleDateString(language === 'ru' ? 'ru-RU' : language === 'en' ? 'en-US' : 'uz-UZ')}</p></div>
            </button>
            <button type="button" disabled={projectBusy} onClick={() => void updateProjectFlag(project.id, 'pin', !project.is_pinned)} aria-label={t(project.is_pinned ? 'Mahkamdan olish' : 'Mahkamlash')} title={t(project.is_pinned ? 'Mahkamdan olish' : 'Mahkamlash')} className={'rounded-lg p-2 disabled:opacity-30 ' + (project.is_pinned ? 'text-cyan-200' : 'text-white/35 hover:text-cyan-200')}><Icon name="pin" size={15} /></button>
            <button type="button" disabled={projectBusy} onClick={() => { setEditingProjectId(project.id); setEditingProjectName(project.name) }} aria-label={t('Loyiha nomini o‘zgartirish')} title={t('Loyiha nomini o‘zgartirish')} className="rounded-lg p-2 text-white/35 hover:bg-cyan-300/10 hover:text-cyan-200 disabled:opacity-40"><Icon name="edit" size={15} /></button>
            <button type="button" disabled={projectBusy} onClick={() => void updateProjectFlag(project.id, 'archive', !project.is_archived)} aria-label={t(project.is_archived ? 'Arxivdan chiqarish' : 'Arxivlash')} title={t(project.is_archived ? 'Arxivdan chiqarish' : 'Arxivlash')} className="rounded-lg p-2 text-white/35 hover:bg-white/10 hover:text-white/80 disabled:opacity-40"><Icon name={project.is_archived ? 'unarchive' : 'archive'} size={15} /></button>
            <button type="button" disabled={projectBusy} onClick={() => { void deleteProject(project.id) }} aria-label={t('Loyihani o‘chirish')} title={t('Loyihani o‘chirish')} className="rounded-lg p-2 text-white/35 hover:bg-red-400/10 hover:text-red-300 disabled:opacity-40"><Icon name="trash" size={15} /></button>
          </>}
        </div>)}</div>}

    </div>
  } else {
    body = <div className="p-4">
      <div className="mb-5 flex items-center gap-3"><div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-xl font-bold text-black">{userName[0]?.toUpperCase()}</div><div><p className="font-semibold">{userName}</p><p className="text-xs text-white/50">{profile?.username ? '@' + profile.username : unsafeUser?.username ? '@' + unsafeUser.username : t('Telegram foydalanuvchi')}</p></div></div>
      <div className="mb-4 grid grid-cols-2 gap-2"><div className={card + ' p-3'}><p className="text-xs text-white/45">{t('Tarif')}</p><p className="font-semibold">{profile?.plan ?? 'FREE'}</p></div><div className={card + ' p-3'}><p className="text-xs text-white/45">{t('Kredit')}</p><p className="font-semibold">{profile?.credits ?? '—'}</p></div></div>
      <div className={card + ' mb-3 p-4'}><div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div className="min-w-0 w-full"><p className="text-sm font-medium">{t('Home screen shortcut')}</p><p className="mt-1 text-[11px] leading-5 text-white/40">{t(homeScreenStatus === 'added' ? 'NEURA is already on your home screen.' : homeScreenStatus === 'unsupported' ? 'This Telegram version or device does not support home screen shortcuts.' : homeScreenStatus === 'unknown' ? 'Telegram cannot confirm whether the shortcut is already added.' : homeScreenStatus === 'checking' ? 'Checking shortcut status…' : 'Add NEURA for faster access from your device.')}</p></div>{homeScreenStatus !== 'added' && homeScreenStatus !== 'unsupported' && tg?.addToHomeScreen && <button type="button" onClick={() => { haptic(); tg.addToHomeScreen?.() }} className="w-full max-w-full whitespace-normal rounded-xl bg-cyan-300/15 px-3 py-2.5 text-xs font-semibold leading-4 text-cyan-200 active:scale-[0.98] sm:w-auto">{t('Add NEURA to home screen')}</button>}</div></div>
      <div className={card + ' mb-3 p-4'}><p className="mb-2 text-sm font-medium">{t('Appearance')}</p><div className="grid grid-cols-3 gap-2">{(['auto','light','dark'] as const).map(mode => <button key={mode} type="button" onClick={() => { haptic(); setThemePreference(mode) }} aria-pressed={themePreference === mode} className={'rounded-xl border px-2 py-2.5 text-xs font-semibold ' + (themePreference === mode ? 'border-cyan-300 bg-cyan-300/15 text-cyan-200' : 'border-white/10 bg-white/5 text-white/60')}>{t(mode === 'auto' ? 'Automatic' : mode === 'light' ? 'Light' : 'Dark')}</button>)}</div><p className="mt-2 text-[11px] leading-5 text-white/40">{t('Automatic follows Telegram theme. Light and Dark override it.')}</p></div>
      <div className={card + ' mb-3 p-4'}><p className="mb-2 text-sm font-medium">{t('Response style')}</p><div className="grid grid-cols-3 gap-2">{(['concise','balanced','detailed'] as const).map(style => <button key={style} type="button" onClick={() => { haptic(); setResponseStyle(style) }} aria-pressed={responseStyle === style} className={'min-w-0 rounded-xl border px-1.5 py-2.5 text-center text-[11px] leading-4 font-semibold break-words ' + (responseStyle === style ? 'border-cyan-300 bg-cyan-300/15 text-cyan-200' : 'border-white/10 bg-white/5 text-white/60')}>{t(style === 'concise' ? 'Concise' : style === 'balanced' ? 'Balanced' : 'Detailed')}</button>)}</div><p className="mt-2 text-[11px] leading-5 text-white/40">{t('Controls how much detail NEURA uses in its replies.')}</p></div>
      <div className={card + ' mb-3 p-4'}><div className="flex items-center justify-between gap-3"><div><p className="text-sm font-medium">{t('Context memory')}</p><p className="mt-1 text-[11px] text-white/40">{t('When off, AI replies do not use earlier messages in this chat.')}</p></div><button type="button" role="switch" aria-checked={contextEnabled} onClick={() => setContextEnabled(value => !value)} className={'relative h-7 w-12 shrink-0 rounded-full transition ' + (contextEnabled ? 'bg-cyan-400/70' : 'bg-white/15')}><span className={'absolute top-1 h-5 w-5 rounded-full bg-white transition ' + (contextEnabled ? 'left-6' : 'left-1')} /></button></div></div>
      <div className={card + ' mb-3 p-4'}><p className="mb-2 text-sm font-medium">{t('Custom instructions')}</p><textarea value={customInstructions} onChange={event => setCustomInstructions(event.target.value.slice(0,1000))} rows={3} maxLength={1000} placeholder={t('Example: Keep answers concise and explain technical terms simply.')} className="block min-h-24 w-full min-w-0 max-w-full resize-none rounded-xl border border-white/10 bg-black/10 p-3 text-sm leading-6 text-white outline-none placeholder:text-white/30 focus:border-cyan-300/50" /><p className="mt-1 text-right text-[10px] text-white/35">{customInstructions.length}/1000</p><p className="mt-1 text-[10px] leading-4 text-white/35">{t('Saved on this device and applied to new AI replies.')}</p></div>
      <div className={card + ' mb-3 p-4'}><p className="mb-2 text-sm font-medium">{t('Til')}</p><div className="grid grid-cols-3 gap-2">{(['en','ru','uz'] as Language[]).map(code => <button key={code} onClick={() => changeLanguage(code)} className={'rounded-xl border px-3 py-2 text-sm font-semibold ' + (language === code ? 'border-cyan-300 bg-cyan-300/15 text-cyan-200' : 'border-white/10 bg-white/5 text-white/60')}>{code.toUpperCase()}</button>)}</div></div><div className="space-y-2">{Object.entries(INFO).map(([key, value]) => <button key={key} onClick={() => setScreen(key)} className={card + ' flex w-full items-center justify-between px-4 py-3 text-sm active:opacity-70'}>{t(value.title)}<Icon name="next" size={16} /></button>)}</div>
    </div>
  }

  const navigation = [['home', 'Home'], ['discover', 'Discover'], ['history', 'History'], ['profile', 'Profile']] as const
  if (onboarding) return onboarding

  return <div className="neura-shell min-h-[100svh] pb-24 pt-[env(safe-area-inset-top)]">
    {body}
    <nav className="neura-bottom-nav fixed inset-x-0 bottom-0 z-20 flex justify-around gap-1 border-t border-white/10 px-1 py-2 backdrop-blur" style={{ paddingBottom: 'max(8px, env(safe-area-inset-bottom))' }}>
      {navigation.map(([id, label]) => <button key={id} onClick={() => go(id)} className={'flex min-w-0 flex-1 flex-col items-center gap-0.5 px-1 py-1 text-center text-[11px] leading-4 ' + (tab === id ? 'text-cyan-300' : 'text-white/40')}><Icon name={id === 'profile' ? 'user' : id} size={22} />{t(label)}</button>)}
    </nav>
  </div>
}
