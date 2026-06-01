'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const sampleData = [
  { month: '1月', winRate: 60 },
  { month: '2月', winRate: 55 },
  { month: '3月', winRate: 70 },
  { month: '4月', winRate: 65 },
  { month: '5月', winRate: 75 },
  { month: '6月', winRate: 80 },
]

export function WinRateChart() {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <LineChart data={sampleData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
        <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} />
        <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} domain={[0, 100]} unit="%" />
        <Tooltip
          contentStyle={{ background: '#1e293b', border: '1px solid #334155', borderRadius: 8 }}
          labelStyle={{ color: '#e2e8f0' }}
          formatter={(v) => [`${v}%`, '勝率']}
        />
        <Line type="monotone" dataKey="winRate" stroke="#7c3aed" strokeWidth={2} dot={{ fill: '#7c3aed' }} />
      </LineChart>
    </ResponsiveContainer>
  )
}
