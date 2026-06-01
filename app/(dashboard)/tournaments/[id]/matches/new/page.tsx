'use client'

import { useState, useEffect } from 'react'
import { useRouter, useParams } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import type { Team, Player } from '@/lib/supabase/types'

export default function NewMatchPage() {
  const router = useRouter()
  const params = useParams()
  const tournamentId = params.id as string

  const [teams, setTeams] = useState<Team[]>([])
  const [players, setPlayers] = useState<Player[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const supabase = createClient()
    Promise.all([
      supabase.from('teams').select('*').order('name'),
      supabase.from('players').select('*').order('name'),
    ]).then(([{ data: t }, { data: p }]) => {
      setTeams(t ?? [])
      setPlayers(p ?? [])
    })
  }, [])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const form = e.currentTarget
    const get = (name: string) => (form.elements.namedItem(name) as HTMLInputElement | HTMLSelectElement).value

    const data = {
      tournament_id: tournamentId,
      round: get('round') || null,
      team_a_id: get('team_a_id') || null,
      team_b_id: get('team_b_id') || null,
      score_a: get('score_a') ? parseInt(get('score_a')) : null,
      score_b: get('score_b') ? parseInt(get('score_b')) : null,
      mvp_player_id: get('mvp_player_id') || null,
      notes: get('notes') || null,
      played_at: get('played_at') || null,
    }

    const supabase = createClient()
    const { error: err } = await supabase.from('matches').insert(data)

    if (err) {
      setError(err.message)
      setLoading(false)
      return
    }

    router.push(`/tournaments/${tournamentId}`)
    router.refresh()
  }

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">試合を追加</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 rounded-xl bg-slate-800/40 border border-slate-700/50 p-6">
        <Field label="ラウンド">
          <input name="round" placeholder="準決勝・決勝など" className={inputCls} />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="チームA">
            <select name="team_a_id" className={inputCls}>
              <option value="">選択してください</option>
              {teams.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </Field>
          <Field label="チームB">
            <select name="team_b_id" className={inputCls}>
              <option value="">選択してください</option>
              {teams.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
            </select>
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label="スコアA">
            <input name="score_a" type="number" min="0" placeholder="0" className={inputCls} />
          </Field>
          <Field label="スコアB">
            <input name="score_b" type="number" min="0" placeholder="0" className={inputCls} />
          </Field>
        </div>

        <Field label="MVP">
          <select name="mvp_player_id" className={inputCls}>
            <option value="">なし</option>
            {players.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </Field>

        <Field label="試合日時">
          <input name="played_at" type="datetime-local" className={inputCls} />
        </Field>

        <Field label="備考">
          <textarea name="notes" rows={2} className={inputCls} />
        </Field>

        {error && <p className="text-red-400 text-sm">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={loading}
            className="rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-sm font-medium px-6 py-2.5 transition-colors">
            {loading ? '登録中...' : '登録する'}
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
