import { createClient } from '@supabase/supabase-js'
import type { TelegramUser } from './telegram.js'

function requiredEnv(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error('Missing server environment variable: ' + name)
  return value
}

export function database() {
  return createClient(requiredEnv('SUPABASE_URL'), process.env.SUPABASE_SERVICE_ROLE_KEY2 || requiredEnv('SUPABASE_SERVICE_ROLE_KEY'), {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}

export async function upsertTelegramUser(user: TelegramUser) {
  const db = database()
  const { data, error } = await db.from('telegram_users').upsert({
    telegram_id: user.id,
    username: user.username ?? null,
    first_name: user.first_name,
    last_seen_at: new Date().toISOString(),
  }, { onConflict: 'telegram_id' }).select('telegram_id, username, first_name, plan, credits').single()
  if (error) throw new Error('User profile unavailable: ' + error.message)
  return data
}

export async function reserveCredits(telegramId: number, amount: number, action: string): Promise<number> {
  const { data, error } = await database().rpc('consume_telegram_credits', {
    p_telegram_id: telegramId, p_amount: amount, p_action: action,
  })
  if (error) {
    if (error.message.includes('INSUFFICIENT_CREDITS')) throw new Error('INSUFFICIENT_CREDITS')
    throw new Error('Credit reservation failed: ' + error.message)
  }
  return Number(data)
}

export async function refundCredits(telegramId: number, amount: number, action: string): Promise<void> {
  const { error } = await database().rpc('refund_telegram_credits', {
    p_telegram_id: telegramId, p_amount: amount, p_action: action,
  })
  if (error) throw new Error('Credit refund failed: ' + error.message)
}
