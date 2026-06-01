'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { REGIONS } from '@/lib/utils'

export default function NewPlayerPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      discord_id: (form.elements.namedItem('discord_id') as HTMLInputElement).value || null,
      region: (form.elements.namedItem('region') as HTMLSelectElement).value || null,
      bio: (form.elements.namedItem('bio') as HTMLTextAreaElement).value || null,
    }

    const supabase = createClient()
    const { error: err } = await supabase.from('players').insert(data)

    if (err) {
      setError(err.message)
      setLoading(false)
      return
    }

    router.push('/players')
    router.refresh()
  }

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">プレイヤーを登録</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-slate-800/40 border border-slate-700/50 p-6">
        <Field label="プレイヤー名 *">
          <input name="name" required placeholder="GameTag" className={inputCls} />
        </Field>

        <Field label="Discord ID">
          <input name="discord_id" placeholder="username#0000" className={inputCls} />
        </Field>

        <Field label="地域">
          <select name="region" className={inputCls}>
            <option value="">選択してください</option>
            {REGIONS.map((r) => <option key={r}>{r}</option>)}
          </select>
        </Field>

        <Field label="自己紹介">
          <textarea name="bio" rows={3} placeholder="使用キャラクター・得意ゲームなど" className={inputCls} />
        </Field>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading}
            className="rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-sm font-medium px-6 py-2.5 transition-colors">
            {loading ? '登録中...' : '登録する'}
          </button>
          <button type="button" onClick={() => router.back()}
            className="rounded-lg border border-slate-700 hover:border-slate-500 text-slate-300 text-sm font-medium px-6 py-2.5 transition-colors">
            キャンセル
          </button>
        </div>
      </form>
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm text-slate-300 mb-1.5">{label}</label>
      {children}
    </div>
  )
}

const inputCls = 'w-full rounded-lg bg-slate-900/60 border border-slate-700 text-slate-200 placeholder:text-slate-600 px-3 py-2.5 text-sm focus:outline-none focus:border-violet-600 transition-colors'
