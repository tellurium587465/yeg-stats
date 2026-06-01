'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { PLATFORMS } from '@/lib/utils'

const METRICS = ['フォロワー数', 'インプレッション数', 'エンゲージメント数', '投稿数']

export default function NewKpiPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const form = e.currentTarget
    const get = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement).value

    const monthInput = get('month')
    const data = {
      month: monthInput + '-01',
      platform: get('platform'),
      metric: get('metric'),
      target_value: parseInt(get('target_value')),
      actual_value: get('actual_value') ? parseInt(get('actual_value')) : null,
    }

    const supabase = createClient()
    const { error: err } = await supabase.from('kpi_targets').insert(data)

    if (err) {
      setError(err.message)
      setLoading(false)
      return
    }

    router.push('/pr/kpi')
    router.refresh()
  }

  const thisMonth = new Date().toISOString().slice(0, 7)

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="text-2xl font-bold text-white">KPIを設定</h1>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-slate-800/40 border border-slate-700/50 p-6">
        <Field label="対象月 *">
          <input name="month" type="month" required defaultValue={thisMonth} className={inputCls} />
        </Field>

        <Field label="プラットフォーム *">
          <select name="platform" required className={inputCls}>
            {PLATFORMS.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>
        </Field>

        <Field label="指標 *">
          <select name="metric" required className={inputCls}>
            {METRICS.map((m) => <option key={m}>{m}</option>)}
          </select>
        </Field>

        <Field label="目標値 *">
          <input name="target_value" type="number" required min="0" placeholder="1000" className={inputCls} />
        </Field>

        <Field label="実績値（入力済みの場合）">
          <input name="actual_value" type="number" min="0" placeholder="未入力可" className={inputCls} />
        </Field>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading}
            className="rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-sm font-medium px-6 py-2.5 transition-colors">
            {loading ? '設定中...' : '設定する'}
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
