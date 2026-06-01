import { createClient } from '@/lib/supabase/server'
import { formatDate } from '@/lib/utils'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Tournament } from '@/lib/supabase/types'

interface MatchRow {
  id: string
  round: string | null
  score_a: number | null
  score_b: number | null
  played_at: string | null
  notes: string | null
  team_a: { name: string } | null
  team_b: { name: string } | null
  mvp: { name: string } | null
}

export default async function TournamentDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: tRaw } = await supabase.from('tournaments').select('*').eq('id', id).single()
  const tournament = tRaw as Tournament | null
  if (!tournament) notFound()

  const { data: mRaw } = await supabase
    .from('matches')
    .select('id, round, score_a, score_b, played_at, notes, team_a:teams!matches_team_a_id_fkey(name), team_b:teams!matches_team_b_id_fkey(name), mvp:players!matches_mvp_player_id_fkey(name)')
    .eq('tournament_id', id)
    .order('played_at')
  const matches = mRaw as unknown as MatchRow[] | null

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <Link href="/tournaments" className="text-xs text-slate-500 hover:text-slate-300">← 大会一覧</Link>
          <h1 className="text-2xl font-bold text-white mt-1">{tournament.name}</h1>
          <div className="flex items-center gap-3 mt-2">
            <span className="inline-flex rounded-full bg-violet-900/40 border border-violet-700/40 px-2.5 py-0.5 text-xs text-violet-300">
              {tournament.game_title}
            </span>
            <span className="text-sm text-slate-400">{formatDate(tournament.held_at)}</span>
            {tournament.location && <span className="text-sm text-slate-400">📍 {tournament.location}</span>}
          </div>
        </div>
        <Link
          href={`/tournaments/${id}/matches/new`}
          className="inline-flex items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-2 transition-colors"
        >
          + 試合を追加
        </Link>
      </div>

      {tournament.description && (
        <p className="text-slate-400 text-sm bg-slate-800/40 rounded-lg p-4 border border-slate-700/50">
          {tournament.description}
        </p>
      )}

      <div>
        <h2 className="font-semibold text-white mb-3">試合結果 ({matches?.length ?? 0} 試合)</h2>
        {!matches || matches.length === 0 ? (
          <div className="rounded-xl bg-slate-800/40 border border-slate-700/50 p-8 text-center">
            <p className="text-slate-500 text-sm">試合データがありません</p>
          </div>
        ) : (
          <div className="space-y-3">
            {matches.map((m) => {
              const winnerA = (m.score_a ?? 0) > (m.score_b ?? 0)
              return (
                <div key={m.id} className="rounded-xl bg-slate-800/40 border border-slate-700/50 p-4 flex items-center gap-4">
                  {m.round && <span className="text-xs text-slate-500 w-16 shrink-0">{m.round}</span>}
                  <div className="flex-1 flex items-center gap-4">
                    <span className={`font-semibold text-sm ${winnerA ? 'text-white' : 'text-slate-400'}`}>
                      {m.team_a?.name ?? '未定'}
                    </span>
                    <div className="flex items-center gap-2 text-lg font-bold">
                      <span className={winnerA ? 'text-violet-400' : 'text-slate-400'}>{m.score_a ?? '-'}</span>
                      <span className="text-slate-600 text-sm">vs</span>
                      <span className={!winnerA ? 'text-violet-400' : 'text-slate-400'}>{m.score_b ?? '-'}</span>
                    </div>
                    <span className={`font-semibold text-sm ${!winnerA ? 'text-white' : 'text-slate-400'}`}>
                      {m.team_b?.name ?? '未定'}
                    </span>
                  </div>
                  {m.mvp && (
                    <span className="text-xs text-amber-400 shrink-0">👑 MVP: {m.mvp.name}</span>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
