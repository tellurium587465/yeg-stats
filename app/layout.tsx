import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'YeG Stats | 横須賀eスポーツ戦績プラットフォーム',
  description: '横須賀・神奈川ローカルeスポーツの戦績とPR効果を可視化するプラットフォーム',
  openGraph: {
    title: 'YeG Stats',
    description: '横須賀・神奈川ローカルeスポーツ戦績＆PR分析プラットフォーム',
    locale: 'ja_JP',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" className="h-full">
      <body className="min-h-full flex flex-col bg-[#0f1117] text-slate-200 antialiased">
        {children}
      </body>
    </html>
  )
}
