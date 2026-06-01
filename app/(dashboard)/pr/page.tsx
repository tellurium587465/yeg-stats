import { createClient } from '@/lib/supabase/server'
import { SnsChart } from '@/components/charts/sns-chart'
import Link from 'next/link'
import { formatNumber } from '@/lib/utils'
import type { PrMetric, Event } from '@/lib/supabase/types'

export default async function PrPage() {
  const supabase = await createClient()

  const { data: mRaw } = await supabase.from('pr_metrics').select('*').order('recorded_at', { ascending: true })
  const metrics = mRaw as PrMetric[] | null

  const { data: eRaw } = await supabase.from('events').select('*').order('event_date', { ascending: true })
  const events = eRaw as Event[] | null

  const latestByPlatform = (['twitter', 'instagram', 'tiktok'] as const).map((platform) => {
    const latest = metrics
      ?.filter((m) => m.platform === platform)
      .sort((a, b) => b.recorded_at.localeCompare(a.recorded_at))[0]
    return { platform, followers: latest?.followers, impressions: latest?.impressions }
  })

  const platformLabels: Record<string, string> = {
    twitter: 'Twitter/X',
    instagram: 'Instagram',
    tiktok: 'TikTok',
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">SNS指標</h1>
          <p className="text-slate-400 text-sm mt-1">週次SNSデータ・イベント相関分析</p>
        </div>
        <div className="flex gap-2">
          <Link href="/pr/events/new"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-700 hover:border-slate-500 text-slate-300 text-sm font-medium px-4 py-2 transition-colors">
            + イベント追加
          </Link>
          <Link href="/pr/new"
            className="inline-flex items-center gap-2 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-medium px-4 py-2 transition-colors">
            + 指標を記録
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {latestByPlatform.map(({ platform, followers, impressions }) => (
          <div key={platform} className="rounded-xl bg-slate-800/40 border border-slate-700/50 p-5">
            <p className="text-sm text-slate-400 mb-3">{platformLabels[platform]}</p>
            <div className="text-2xl font-bold text-white">{followers != null ? formatNumber(followers) : '—'}</div>
            <div className="text-xs text-slate-500 mt-0.5">フォロワー</div>
            {impressions != null && (
              <div className="mt-2 text-sm text-slate-300">{formatNumber(impressions)} <span className="text-xs text-slate-500">imp</span></div>
            )}
          </div>
        ))}
      </div>

      <div className="rounded-xl bg-slate-800/40 border border-slate-700/50 p-5">
        <h2 className="font-semibold text-white mb-4">Twitter/X フォロワー推移 × イベント</h2>
        <SnsChart metrics={metrics ?? []} events={events ?? []} />
      </div>

      <div className="rounded-xl bg-slate-800/40 border border-slate-700/50 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-800">
          <h2 className="font-semibold text-white">記録履歴</h2>
        </div>
        {!metrics || metrics.length === 0 ? (
          <div className="p-8 text-center text-slate-500 text-sm">データがありません</div>
        ) : (
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-slate-800/60">
                <th className="text-left px-5 py-3 text-slate-400 font-medium">記録日</th>
                <th className="text-left px-5 py-3 text-slate-400 font-medium">プラットフォーム</th>
                <th className="text-right px-5 py-3 text-slate-400 font-medium">フォロワー</th>
                <th className="text-right px-5 py-3 text-slate-400 font-medium">インプレッション</th>
                <th className="text-right px-5 py-3 text-slate-400 font-medium">エンゲージメント</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {[...metrics].reverse().map((m) => (
                <tr key={m.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="px-5 py-3 text-slate-300">{m.recorded_at}</td>
                  <td className="px-5 py-3">
                    <span className="inline-flex rounded-full bg-slate-900/60 border border-slate-700 px-2.5 py-0.5 text-xs text-slate-300">
                      {platformLabels[m.platform]}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right text-white font-medium">{formatNumber(m.followers)}</td>
                  <td className="px-5 py-3 text-right text-slate-300">{formatNumber(m.impressions)}</td>
                  <td className="px-5 py-3 text-right text-slate-300">{formatNumber(m.engagements)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}
