import Link from 'next/link'

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#0f1117] px-4">
      <div className="text-center max-w-2xl">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-violet-900/30 border border-violet-700/40 px-4 py-1.5 text-sm text-violet-300">
          横須賀・神奈川ローカルeスポーツ
        </div>
        <h1 className="text-5xl font-bold tracking-tight text-white mb-4">
          Ye<span className="text-violet-400">G</span> Stats
        </h1>
        <p className="text-slate-400 text-lg mb-10 leading-relaxed">
          大会戦績の管理・分析からSNS広報効果の可視化まで、<br />
          ローカルeスポーツコミュニティを支えるプラットフォーム
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/dashboard"
            className="inline-flex items-center justify-center rounded-lg bg-violet-600 hover:bg-violet-500 text-white font-semibold px-8 py-3 transition-colors"
          >
            ダッシュボードへ
          </Link>
          <Link
            href="/tournaments"
            className="inline-flex items-center justify-center rounded-lg border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white font-semibold px-8 py-3 transition-colors"
          >
            大会一覧を見る
          </Link>
        </div>

        <div className="mt-20 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { icon: '🏆', title: '大会・試合管理', desc: 'VALORANT、Apex Legends など複数ゲームの大会・試合結果を記録' },
            { icon: '📊', title: '戦績ダッシュボード', desc: '勝率推移・プレイヤーランキングをグラフで可視化' },
            { icon: '📣', title: 'SNS効果分析', desc: 'イベントとSNS指標の相関を可視化しPR効果を測定' },
          ].map((f) => (
            <div key={f.title} className="rounded-xl bg-slate-800/50 border border-slate-700/50 p-5">
              <div className="text-2xl mb-2">{f.icon}</div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-slate-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
