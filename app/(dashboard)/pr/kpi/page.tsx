import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import type { KpiTarget } from '@/lib/supabase/types'

export default async function KpiPage() {
  const supabase = await createClient()
  const { data: raw } = await supabase
    .from('kpi_targets')
    .select('*')
    .order('month', { ascending: false })
  const kpis = raw as KpiTarget[] | null

  const platformLabels: Record<string, string> = {
    twitter: 'Twitter/X',
    instagram: 'Instagram',
    tiktok: 'TikTok',
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">KPIトラッカー</h1>
          <p className="text-slate-400 text-sm mt-1">月次目標設定と達成率</p>
        </div>
        <Link href="/pr/kpi/new"
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-2 transition-colors">
          + KPIを設定
        </Link>
      </div>

      {!kpis || kpis.length === 0 ? (
        <div className="rounded-xl bg-slate-800/40 border border-slate-700/50 p-12 text-center">
          <div className="text-4xl mb-3">🎯</div>
          <p className="text-slate-400">KPIデータがありません</p>
        </div>
      ) : (
        <div className="space-y-4">
          {kpis.map((k) => {
            const pct = k.actual_value != null ? Math.min(100, Math.round((k.actual_value / k.target_value) * 100)) : null
            return (
              <div key={k.id} className="rounded-xl bg-slate-800/40 border border-slate-700/50 p-5">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-semibold text-white">{platformLabels[k.platform] ?? k.platform} — {k.metric}</p>
                    <p className="text-xs text-slate-500">{k.month.slice(0, 7)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-300">
                      <span className="text-white font-bold">{k.actual_value ?? '—'}</span>
                      <span className="text-slate-500"> / {k.target_value}</span>
                    </p>
                    {pct != null && (
                      <p className={`text-xs font-semibold mt-0.5 ${pct >= 100 ? 'text-emerald-400' : pct >= 70 ? 'text-amber-400' : 'text-red-400'}`}>
                        {pct}%
                      </p>
                    )}
                  </div>
                </div>
                <div className="h-2 rounded-full bg-slate-700 overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${pct == null ? 'w-0' : pct >= 100 ? 'bg-emerald-500' : pct >= 70 ? 'bg-amber-500' : 'bg-red-500'}`}
                    style={{ width: `${pct ?? 0}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
