import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import type { Player } from '@/lib/supabase/types'

export default async function PlayersPage() {
  const supabase = await createClient()
  const { data: raw } = await supabase.from('players').select('*').order('name')
  const players = raw as Player[] | null

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">プレイヤー管理</h1>
          <p className="text-slate-400 text-sm mt-1">登録済み: {players?.length ?? 0} 名</p>
        </div>
        <Link href="/players/new"
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-2 transition-colors">
          + プレイヤーを登録
        </Link>
      </div>

      {!players || players.length === 0 ? (
        <div className="rounded-xl bg-slate-800/40 border border-slate-700/50 p-12 text-center">
          <div className="text-4xl mb-3">👤</div>
          <p className="text-slate-400">プレイヤーデータがありません</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {players.map((p) => (
            <Link key={p.id} href={`/players/${p.id}`}
              className="rounded-xl bg-slate-800/40 border border-slate-700/50 p-5 hover:border-violet-700/50 hover:bg-slate-800/60 transition-all group">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-violet-900/50 flex items-center justify-center text-lg shrink-0">
                  👤
                </div>
                <div>
                  <p className="font-semibold text-white group-hover:text-violet-300 transition-colors">{p.name}</p>
                  {p.discord_id && <p className="text-xs text-slate-500">{p.discord_id}</p>}
                </div>
              </div>
              {p.region && (
                <span className="inline-flex rounded-full bg-slate-900/60 border border-slate-700 px-2.5 py-0.5 text-xs text-slate-400">
                  📍 {p.region}
                </span>
              )}
              {p.bio && <p className="text-xs text-slate-500 mt-2 line-clamp-2">{p.bio}</p>}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
