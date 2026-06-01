'use client'

import {
  ComposedChart,
  Line,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts'
import type { PrMetric, Event } from '@/lib/supabase/types'

interface SnsChartProps {
  metrics: PrMetric[]
  events: Event[]
}

export function SnsChart({ metrics, events }: SnsChartProps) {
  const twitterData = metrics
    .filter((m) => m.platform === 'twitter')
    .map((m) => ({
      date: m.recorded_at,
      フォロワー: m.followers,
      インプレッション: m.impressions,
    }))
    .sort((a, b) => a.date.localeCompare(b.date))

  const eventDates = events.map((e) => e.event_date)

  return (
    <ResponsiveContainer width="100%" height={280}>
      <ComposedChart data={twitterData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis dataKey="date" tick={{ fill: '#94a3b8', fontSize: 11 }} />
        <YAxis yAxisId="left" tick={{ fill: '#94a3b8', fontSize: 11 }} />
        <YAxis yAxisId="right" orientation="right" tick={{ fill: '#94a3b8', fontSize: 11 }} />
        <Tooltip
          contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
          labelStyle={{ color: '#e2e8f0' }}
        />
        <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
        <Bar yAxisId="left" dataKey="インプレッション" fill="#7c3aed" opacity={0.6} />
        <Line yAxisId="right" type="monotone" dataKey="フォロワー" stroke="#22d3ee" strokeWidth={2} />
        {eventDates.map((date) => (
          <ReferenceLine key={date} yAxisId="left" x={date} stroke="#f59e0b" strokeDasharray="4 4" label={{ value: 'イベント', fill: '#f59e0b', fontSize: 10 }} />
        ))}
      </ComposedChart>
    </ResponsiveContainer>
  )
}
