import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { formatDate } from '@/lib/utils'
import type { Tournament } from '@/lib/supabase/types'

export default async function TournamentsPage() {
  const supabase = await createClient()
  const { data: raw } = await supabase
    .from('tournaments')
    .select('*')
    .order('held_at', { ascending: false })
  const tournaments = raw as Tournament[] | null

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">大会管理</h1>
          <p className="text-slate-400 text-sm mt-1">登録済み大会: {tournaments?.length ?? 0} 件</p>
        </div>
        <Link
          href="/tournaments/new"
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-2 transition-colors"
        >
          + 大会を登録
        </Link>
      </div>

      {!tournaments || tournaments.length === 0 ? (
        <div className="rounded-xl bg-slate-800/40 border border-slate-700/50 p-12 text-center">
          <div className="text-4xl mb-3">🏆</div>
          <p className="text-slate-400">大会データがありません</p>
          <Link href="/tournaments/new" className="mt-4 inline-block text-violet-400 hover:text-violet-300 text-sm">
            最初の大会を登録する →
          </Link>
        </div>
      ) : (
        <div className="rounded-xl bg-slate-800/40 border border-slate-700/50 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-700 bg-slate-800/60">
                <th className="text-left px-5 py-3 text-slate-400 font-medium">大会名</th>
                <th className="text-left px-5 py-3 text-slate-400 font-medium">ゲーム</th>
                <th className="text-left px-5 py-3 text-slate-400 font-medium">開催日</th>
                <th className="text-left px-5 py-3 text-slate-400 font-medium">場所</th>
                <th className="px-5 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {tournaments.map((t) => (
                <tr key={t.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="px-5 py-4 font-medium text-white">{t.name}</td>
                  <td className="px-5 py-4">
                    <span className="inline-flex rounded-full bg-violet-900/40 border border-violet-700/40 px-2.5 py-0.5 text-xs text-violet-300">
                      {t.game_title}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-300">{formatDate(t.held_at)}</td>
                  <td className="px-5 py-4 text-slate-400">{t.location ?? '—'}</td>
                  <td className="px-5 py-4">
                    <Link href={`/tournaments/${t.id}`} className="text-violet-400 hover:text-violet-300 text-xs">
                      詳細 →
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
