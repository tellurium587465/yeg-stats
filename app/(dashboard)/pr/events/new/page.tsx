'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'

export default function NewEventPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const form = e.currentTarget
    const get = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement).value

    const data = {
      title: get('title'),
      event_date: get('event_date'),
      category: get('category') || null,
      description: get('description') || null,
    }

    const supabase = createClient()
    const { error: err } = await supabase.from('events').insert(data)

    if (err) {
      setError(err.message)
      setLoading(false)
      return
    }

    router.push('/pr')
    router.refresh()
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="text-2xl font-bold text-white">イベントを追加</h1>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-slate-800/40 border border-slate-700/50 p-6">
        <Field label="イベント名 *">
          <input name="title" required placeholder="第1回 YeG オフライン大会" className={inputCls} />
        </Field>

        <Field label="開催日 *">
          <input name="event_date" type="date" required defaultValue={today} className={inputCls} />
        </Field>

        <Field label="カテゴリ">
          <select name="category" className={inputCls}>
            <option value="">選択してください</option>
            {['大会', 'オフ会', 'SNS投稿', 'メディア掲載', 'その他'].map((c) => <option key={c}>{c}</option>)}
          </select>
        </Field>

        <Field label="説明">
          <textarea name="description" rows={3} className={inputCls} />
        </Field>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading}
            className="rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-sm font-medium px-6 py-2.5 transition-colors">
            {loading ? '追加中...' : '追加する'}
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
