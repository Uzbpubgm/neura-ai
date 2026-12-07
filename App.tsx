import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'

const P: Record<string, string> = {
  chat: 'M4 5h16v11H8l-4 4z',
  image: 'M4 5h16v14H4z M4 16l5-5 4 4 3-3 4 4',
  video: 'M4 6h11v12H4z M15 10l5-3v10l-5-3',
  voice: 'M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z M6 11a6 6 0 0 0 12 0 M12 17v4',
  docs: 'M7 3h7l4 4v14H7z M14 3v4h4',
  code: 'M9 8l-5 4 5 4 M15 8l5 4-5 4',
  home: 'M4 11l8-7 8 7v9h-5v-6H9v6H4z',
  discover: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M15 9l-2 5-5 1 2-5z',
  history: 'M12 7v5l3 2 M4 12a8 8 0 1 0 3-6 M4 4v4h4',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z M4 21a8 8 0 0 1 16 0',
  back: 'M15 5l-7 7 7 7',
  next: 'M9 5l7 7-7 7',
}

function Icon({ n, s = 22 }: { n: string; s?: number }) {
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d={P[n]} />
    </svg>
  )
}

type Tool = { id: string; name: string; desc: string; grad: string }
const TOOLS: Tool[] = [
  { id: 'chat', name: 'AI Chat', desc: 'Suhbat, matn, tarjima va savollarga javob', grad: 'from-violet-500 to-blue-500' },
  { id: 'image', name: 'AI Image', desc: 'Matndan rasm yaratish va tahrirlash', grad: 'from-fuchsia-500 to-violet-500' },
  { id: 'video', name: 'AI Video', desc: 'Matn yoki rasmdan video yaratish', grad: 'from-blue-500 to-cyan-400' },
  { id: 'voice', name: 'AI Voice', desc: 'Matnni ovozga va ovozni matnga aylantirish', grad: 'from-cyan-400 to-teal-400' },
  { id: 'docs', name: 'AI Documents', desc: 'PDF tushuntirish, qisqartirish, savol-javob', grad: 'from-indigo-500 to-violet-500' },
  { id: 'code', name: 'AI Coding', desc: 'Kod yozish, tushuntirish va xatolarni topish', grad: 'from-sky-500 to-indigo-500' },
]

const INFO: Record<string, { title: string; text: string }> = {
  credits: { title: 'Kreditlar', text: 'Har bir AI amali kredit sarflaydi. Balans va sarf tarixi serverda hisoblanadi. Bu bo‘lim keyingi bosqichda ishga tushadi.' },
  plans: { title: 'Tariflar', text: 'FREE, PRO va ULTRA tariflari rejalashtirilgan. Narxlar hali tasdiqlanmagan. To‘lov Telegram Stars orqali bo‘ladi.' },
  referral: { title: 'Do‘stlarni taklif qilish', text: 'Har bir foydalanuvchiga shaxsiy havola beriladi. Taklif qilganlar uchun mukofot kreditlari ko‘zda tutilgan.' },
  settings: { title: 'Sozlamalar', text: 'Til va bildirishnomalar sozlamalari keyingi bosqichda qo‘shiladi.' },
  help: { title: 'Yordam markazi', text: 'Savollar va to‘lov bo‘yicha yordam keyingi bosqichda qo‘shiladi.' },
}

function Badge() {
  return <span className="text-[11px] px-2 py-0.5 rounded-full bg-cyan-400/10 text-cyan-300 border border-cyan-400/20">Tez kunda</span>
}

function Screen({ title, onBack, children }: { title: string; onBack: () => void; children: ReactNode }) {
  return (
    <div className="p-4">
      <button onClick={onBack} className="flex items-center gap-1 text-sm text-white/70 mb-4 active:opacity-60">
        <Icon n="back" s={18} /> Orqaga
      </button>
      <h2 className="text-xl font-semibold mb-3">{title}</h2>
      {children}
    </div>
  )
}

const card = 'rounded-2xl border border-white/10 bg-white/5 backdrop-blur'

export default function App() {
  const [tab, setTab] = useState<'home' | 'discover' | 'history' | 'profile'>('home')
  const [screen, setScreen] = useState<string | null>(null)
  const [q, setQ] = useState('')
  const tg = (window as any).Telegram?.WebApp
  const user = tg?.initDataUnsafe?.user
  const name: string = user?.first_name ?? 'Mehmon'

  useEffect(() => { tg?.ready?.(); tg?.expand?.() }, [tg])
  const go = (t: typeof tab) => { setScreen(null); setTab(t) }
  const tool = TOOLS.find(t => t.id === screen)

  let body
  if (tool) {
    body = (
      <Screen title={tool.name} onBack={() => setScreen(null)}>
        <div className={`${card} p-5`}>
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${tool.grad} flex items-center justify-center mb-3`}><Icon n={tool.id} /></div>
          <p className="text-white/70 text-sm mb-3">{tool.desc}</p>
          <Badge />
          <p className="text-xs text-white/40 mt-3">Bu vosita AI provayder ulanganidan keyin ishga tushadi.</p>
        </div>
      </Screen>
    )
  } else if (screen && INFO[screen]) {
    body = (
      <Screen title={INFO[screen].title} onBack={() => setScreen(null)}>
        <div className={`${card} p-5 text-sm text-white/70`}>{INFO[screen].text}<div className="mt-3"><Badge /></div></div>
      </Screen>
    )
  } else if (tab === 'home') {
    body = (
      <div className="p-4">
        <p className="text-white/50 text-sm">Salom,</p>
        <h1 className="text-2xl font-bold mb-4">{name}</h1>
        <div className={`${card} p-4 mb-5 flex items-center justify-between`}>
          <div><p className="text-xs text-white/50">Tarif</p><p className="font-semibold">FREE</p></div>
          <button onClick={() => setScreen('plans')} className="text-sm px-3 py-1.5 rounded-xl bg-gradient-to-r from-violet-500 to-cyan-400 text-black font-medium active:opacity-70">Tariflar</button>
        </div>
        <h3 className="text-sm text-white/50 mb-2">AI vositalar</h3>
        <div className="grid grid-cols-2 gap-3">
          {TOOLS.map(t => (
            <button key={t.id} onClick={() => setScreen(t.id)} className={`${card} p-4 text-left active:scale-95 transition`}>
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${t.grad} flex items-center justify-center mb-2`}><Icon n={t.id} s={20} /></div>
              <p className="font-medium text-sm">{t.name}</p>
            </button>
          ))}
        </div>
      </div>
    )
  } else if (tab === 'discover') {
    const list = TOOLS.filter(t => (t.name + t.desc).toLowerCase().includes(q.toLowerCase()))
    body = (
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-3">Kashf qilish</h2>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Vosita qidirish..." className="w-full mb-4 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 outline-none text-sm placeholder:text-white/30" />
        <div className="space-y-3">
          {list.map(t => (
            <button key={t.id} onClick={() => setScreen(t.id)} className={`${card} w-full p-4 flex items-center gap-3 text-left active:opacity-70`}>
              <div className={`w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br ${t.grad} flex items-center justify-center`}><Icon n={t.id} s={20} /></div>
              <div className="flex-1"><p className="font-medium text-sm">{t.name}</p><p className="text-xs text-white/50">{t.desc}</p></div>
              <Icon n="next" s={16} />
            </button>
          ))}
          {list.length === 0 && <p className="text-sm text-white/40">Hech narsa topilmadi.</p>}
        </div>
      </div>
    )
  } else if (tab === 'history') {
    body = (
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-3">Tarix</h2>
        <div className={`${card} p-6 text-center text-sm text-white/50`}>Hozircha tarix bo‘sh. AI vositalardan foydalanganingizda natijalar shu yerda saqlanadi.</div>
      </div>
    )
  } else {
    body = (
      <div className="p-4">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 flex items-center justify-center text-xl font-bold text-black">{name[0]}</div>
          <div><p className="font-semibold">{name}</p><p className="text-xs text-white/50">{user?.username ? '@' + user.username : 'Telegram foydalanuvchi'}</p></div>
        </div>
        <div className="space-y-2">
          {Object.entries(INFO).map(([k, v]) => (
            <button key={k} onClick={() => setScreen(k)} className={`${card} w-full px-4 py-3 flex items-center justify-between text-sm active:opacity-70`}>{v.title}<Icon n="next" s={16} /></button>
          ))}
        </div>
      </div>
    )
  }

  const nav = [['home', 'Home'], ['discover', 'Discover'], ['history', 'History'], ['profile', 'Profile']] as const
  return (
    <div className="min-h-screen pb-24 bg-[radial-gradient(ellipse_at_top,#2a1b5c_0%,#0b0b14_55%)]">
      {body}
      <nav className="fixed bottom-0 inset-x-0 flex justify-around py-2 border-t border-white/10 bg-[#0b0b14]/90 backdrop-blur" style={{ paddingBottom: 'max(8px, env(safe-area-inset-bottom))' }}>
        {nav.map(([id, label]) => (
          <button key={id} onClick={() => go(id)} className={`flex flex-col items-center gap-0.5 text-[11px] px-3 py-1 ${tab === id ? 'text-cyan-300' : 'text-white/40'}`}>
            <Icon n={id === 'profile' ? 'user' : id} s={22} />{label}
          </button>
        ))}
      </nav>
    </div>
  )
}
