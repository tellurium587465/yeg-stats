import { createClient } from '@/lib/supabase/server'
import { WinRateChart } from '@/components/charts/win-rate-chart'
import { formatDate } from '@/lib/utils'
import type { Tournament } from '@/lib/supabase/types'

export default async function DashboardPage() {
  const supabase = await createClient()

  const { data: t1 } = await supabase
    .from('tournaments')
    .select('*')
    .order('held_at', { ascending: false })
    .limit(5)
  const tournaments = t1 as Tournament[] | null

  const { data: m1 } = await supabase.from('matches').select('id').limit(100)
  const { data: p1 } = await supabase.from('players').select('id').limit(100)

  const stats = [
    { label: '総大会数', value: tournaments?.length ?? 0, icon: '🏆' },
    { label: '総試合数', value: (m1 ?? []).length, icon: '⚔️' },
    { label: '登録プレイヤー', value: (p1 ?? []).length, icon: '👤' },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">ダッシュボード</h1>
        <p className="text-slate-400 text-sm mt-1">YeG Stats 概要</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl bg-slate-800/60 border border-slate-700/50 p-5">
            <div className="text-2xl mb-2">{s.icon}</div>
            <div className="text-3xl font-bold text-white">{s.value}</div>
            <div className="text-sm text-slate-400 mt-1">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-xl bg-slate-800/60 border border-slate-700/50 p-5">
          <h2 className="font-semibold text-white mb-4">勝率推移</h2>
          <WinRateChart />
        </div>

        <div className="rounded-xl bg-slate-800/60 border border-slate-700/50 p-5">
          <h2 className="font-semibold text-white mb-4">最近の大会</h2>
          {!tournaments || tournaments.length === 0 ? (
            <p className="text-slate-500 text-sm">大会データがありません</p>
          ) : (
            <ul className="space-y-3">
              {tournaments.map((t) => (
                <li key={t.id} className="flex items-start gap-3">
                  <div className="rounded-md bg-violet-900/40 p-1.5 text-sm shrink-0">🏆</div>
                  <div>
                    <p className="text-sm font-medium text-white">{t.name}</p>
                    <p className="text-xs text-slate-400">{t.game_title} · {formatDate(t.held_at)}</p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  )
}
