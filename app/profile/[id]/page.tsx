import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import type { Player } from '@/lib/supabase/types'

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const supabase = await createClient()
  const { data: raw } = await supabase.from('players').select('name, bio').eq('id', id).single()
  const player = raw as Pick<Player, 'name' | 'bio'> | null

  if (!player) return { title: 'プレイヤーが見つかりません' }

  return {
    title: `${player.name} | YeG Stats`,
    description: player.bio ?? `${player.name} のeスポーツプロフィール`,
    openGraph: {
      title: `${player.name} | YeG Stats`,
      description: player.bio ?? `${player.name} のeスポーツプロフィール`,
    },
  }
}

interface MvpMatch {
  id: string
  tournament: { name: string; game_title: string } | null
}

export default async function PublicProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = await createClient()

  const { data: pRaw } = await supabase.from('players').select('*').eq('id', id).single()
  const player = pRaw as Player | null
  if (!player) notFound()

  const { data: mRaw } = await supabase
    .from('matches')
    .select('id, tournament:tournaments(name, game_title)')
    .eq('mvp_player_id', id)
    .order('played_at', { ascending: false })
  const mvpMatches = mRaw as unknown as MvpMatch[] | null

  return (
    <div className="min-h-screen bg-[#0f1117] px-4 py-12">
      <div className="max-w-xl mx-auto space-y-6">
        <Link href="/" className="text-xs text-slate-500 hover:text-slate-300 block mb-4">← YeG Stats</Link>

        <div className="rounded-2xl bg-gradient-to-br from-violet-900/30 to-slate-800/60 border border-violet-800/30 p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-violet-900/50 flex items-center justify-center text-4xl mx-auto mb-4">
            👤
          </div>
          <h1 className="text-2xl font-bold text-white">{player.name}</h1>
          {player.discord_id && (
            <p className="text-sm text-slate-400 mt-1">Discord: {player.discord_id}</p>
          )}
          {player.region && (
            <span className="inline-flex mt-3 rounded-full bg-slate-900/60 border border-slate-700 px-3 py-1 text-xs text-slate-400">
              📍 {player.region}
            </span>
          )}
          {player.bio && (
            <p className="text-sm text-slate-400 mt-4 bg-slate-900/40 rounded-lg p-3">{player.bio}</p>
          )}
        </div>

        <div className="rounded-xl bg-slate-800/40 border border-slate-700/50 p-5">
          <h2 className="font-semibold text-white mb-4">MVP 獲得 ({mvpMatches?.length ?? 0} 回) 👑</h2>
          {!mvpMatches || mvpMatches.length === 0 ? (
            <p className="text-slate-500 text-sm">MVP獲得履歴がありません</p>
          ) : (
            <div className="space-y-3">
              {mvpMatches.map((m) => (
                <div key={m.id} className="flex items-center gap-3 text-sm">
                  <span className="text-amber-400">👑</span>
                  <div>
                    <p className="text-white">{m.tournament?.name ?? '不明な大会'}</p>
                    <p className="text-xs text-slate-500">{m.tournament?.game_title}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <p className="text-center text-xs text-slate-600">
          Powered by <span className="text-violet-400">YeG Stats</span>
        </p>
      </div>
    </div>
  )
}
