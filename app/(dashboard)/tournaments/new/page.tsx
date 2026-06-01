'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { GAME_TITLES } from '@/lib/utils'

export default function NewTournamentPage() {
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
      game_title: (form.elements.namedItem('game_title') as HTMLSelectElement).value,
      held_at: (form.elements.namedItem('held_at') as HTMLInputElement).value,
      location: (form.elements.namedItem('location') as HTMLInputElement).value || null,
      organizer: (form.elements.namedItem('organizer') as HTMLInputElement).value || null,
      description: (form.elements.namedItem('description') as HTMLTextAreaElement).value || null,
    }

    const supabase = createClient()
    const { error: err } = await supabase.from('tournaments').insert(data)

    if (err) {
      setError(err.message)
      setLoading(false)
      return
    }

    router.push('/tournaments')
    router.refresh()
  }

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">大会を登録</h1>
        <p className="text-slate-400 text-sm mt-1">新しい大会情報を入力してください</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-slate-800/40 border border-slate-700/50 p-6">
        <Field label="大会名 *">
          <input name="name" required placeholder="第1回 YeG VALORANT Tournament" className={inputCls} />
        </Field>

        <Field label="ゲームタイトル *">
          <select name="game_title" required className={inputCls}>
            {GAME_TITLES.map((g) => <option key={g}>{g}</option>)}
          </select>
        </Field>

        <Field label="開催日時 *">
          <input name="held_at" type="datetime-local" required className={inputCls} />
        </Field>

        <Field label="場所">
          <input name="location" placeholder="横須賀市文化会館" className={inputCls} />
        </Field>

        <Field label="主催者">
          <input name="organizer" placeholder="YeG 事務局" className={inputCls} />
        </Field>

        <Field label="概要">
          <textarea name="description" rows={3} placeholder="大会の説明..." className={inputCls} />
        </Field>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-sm font-medium px-6 py-2.5 transition-colors"
          >
            {loading ? '登録中...' : '登録する'}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-lg border border-slate-700 hover:border-slate-500 text-slate-300 text-sm font-medium px-6 py-2.5 transition-colors"
          >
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

const inputCls =
  'w-full rounded-lg bg-slate-900/60 border border-slate-700 text-slate-200 placeholder:text-slate-600 px-3 py-2.5 text-sm focus:outline-none focus:border-violet-600 transition-colors'
