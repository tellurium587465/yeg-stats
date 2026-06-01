import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import type { Team } from '@/lib/supabase/types'

export default async function TeamsPage() {
  const supabase = await createClient()
  const { data: raw } = await supabase.from('teams').select('*').order('name')
  const teams = raw as Team[] | null

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">チーム管理</h1>
          <p className="text-slate-400 text-sm mt-1">登録済み: {teams?.length ?? 0} チーム</p>
        </div>
        <Link href="/teams/new"
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-2 transition-colors">
          + チームを登録
        </Link>
      </div>

      {!teams || teams.length === 0 ? (
        <div className="rounded-xl bg-slate-800/40 border border-slate-700/50 p-12 text-center">
          <div className="text-4xl mb-3">🎮</div>
          <p className="text-slate-400">チームデータがありません</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {teams.map((t) => (
            <div key={t.id} className="rounded-xl bg-slate-800/40 border border-slate-700/50 p-5">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg bg-violet-900/50 flex items-center justify-center text-lg">🎮</div>
                <div>
                  <p className="font-semibold text-white">{t.name}</p>
                  <p className="text-xs text-slate-500">{t.game_title}</p>
                </div>
              </div>
              {t.region && (
                <span className="inline-flex rounded-full bg-slate-900/60 border border-slate-700 px-2.5 py-0.5 text-xs text-slate-400">
                  📍 {t.region}
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
