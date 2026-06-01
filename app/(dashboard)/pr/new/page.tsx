'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { PLATFORMS } from '@/lib/utils'

export default function NewPrMetricPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const form = e.currentTarget
    const get = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement).value

    const data = {
      recorded_at: get('recorded_at'),
      platform: get('platform') as 'twitter' | 'instagram' | 'tiktok',
      followers: parseInt(get('followers')) || 0,
      impressions: parseInt(get('impressions')) || 0,
      engagements: parseInt(get('engagements')) || 0,
    }

    const supabase = createClient()
    const { error: err } = await supabase.from('pr_metrics').insert(data)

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
      <h1 className="text-2xl font-bold text-white">SNS指標を記録</h1>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-slate-800/40 border border-slate-700/50 p-6">
        <Field label="記録日 *">
          <input name="recorded_at" type="date" required defaultValue={today} className={inputCls} />
        </Field>

        <Field label="プラットフォーム *">
          <select name="platform" required className={inputCls}>
            {PLATFORMS.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>
        </Field>

        <Field label="フォロワー数 *">
          <input name="followers" type="number" required min="0" placeholder="0" className={inputCls} />
        </Field>

        <Field label="インプレッション数">
          <input name="impressions" type="number" min="0" placeholder="0" className={inputCls} />
        </Field>

        <Field label="エンゲージメント数">
          <input name="engagements" type="number" min="0" placeholder="0" className={inputCls} />
        </Field>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading}
            className="rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-sm font-medium px-6 py-2.5 transition-colors">
            {loading ? '記録中...' : '記録する'}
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
