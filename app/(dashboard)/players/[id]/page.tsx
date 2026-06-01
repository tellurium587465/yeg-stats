import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { formatDate } from '@/lib/utils'
import type { Player } from '@/lib/supabase/types'

interface MvpMatch {
  id: string
  score_a: number | null
  score_b: number | null
  played_at: string | null
  tournament: { name: string; game_title: string } | null
  team_a: { name: string } | null
  team_b: { name: string } | null
}

export default async function PlayerDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: pRaw } = await supabase.from('players').select('*').eq('id', id).single()
  const player = pRaw as Player | null
  if (!player) notFound()

  const { data: mRaw } = await supabase
    .from('matches')
    .select('id, score_a, score_b, played_at, tournament:tournaments(name, game_title), team_a:teams!matches_team_a_id_fkey(name), team_b:teams!matches_team_b_id_fkey(name)')
    .eq('mvp_player_id', id)
    .order('played_at', { ascending: false })
  const matches = mRaw as unknown as MvpMatch[] | null

  return (
    <div className="space-y-6 max-w-2xl">
      <Link href="/players" className="text-xs text-slate-500 hover:text-slate-300">← プレイヤー一覧</Link>

      <div className="rounded-xl bg-slate-800/40 border border-slate-700/50 p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-full bg-violet-900/50 flex items-center justify-center text-3xl">👤</div>
          <div>
            <h1 className="text-2xl font-bold text-white">{player.name}</h1>
            {player.discord_id && <p className="text-sm text-slate-400 mt-0.5">Discord: {player.discord_id}</p>}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {player.region && (
            <span className="inline-flex rounded-full bg-slate-900/60 border border-slate-700 px-3 py-1 text-xs text-slate-400">
              📍 {player.region}
            </span>
          )}
        </div>

        {player.bio && (
          <p className="text-sm text-slate-400 bg-slate-900/40 rounded-lg p-3 border border-slate-800">{player.bio}</p>
        )}
      </div>

      <div>
        <h2 className="font-semibold text-white mb-3">MVP 獲得試合 ({matches?.length ?? 0} 回)</h2>
        {!matches || matches.length === 0 ? (
          <p className="text-slate-500 text-sm">MVP獲得履歴がありません</p>
        ) : (
          <div className="space-y-3">
            {matches.map((m) => (
              <div key={m.id} className="rounded-lg bg-slate-800/40 border border-slate-700/50 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-white text-sm">
                      👑 {m.team_a?.name ?? '?'} {m.score_a} - {m.score_b} {m.team_b?.name ?? '?'}
                    </p>
                    {m.tournament && <p className="text-xs text-slate-500 mt-0.5">{m.tournament.name} ({m.tournament.game_title})</p>}
                  </div>
                  <span className="text-xs text-slate-500">{formatDate(m.played_at)}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
