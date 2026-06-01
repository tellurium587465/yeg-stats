'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/dashboard', label: 'ダッシュボード', icon: '📊' },
  { href: '/tournaments', label: '大会管理', icon: '🏆' },
  { href: '/players', label: 'プレイヤー', icon: '👤' },
  { href: '/teams', label: 'チーム', icon: '🎮' },
  { href: '/pr', label: 'SNS指標', icon: '📣' },
  { href: '/pr/kpi', label: 'KPIトラッカー', icon: '🎯' },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-56 shrink-0 bg-[#161b22] border-r border-slate-800 min-h-screen flex flex-col">
      <div className="p-5 border-b border-slate-800">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl font-bold text-white">
            Ye<span className="text-violet-400">G</span> Stats
          </span>
        </Link>
        <p className="text-xs text-slate-500 mt-0.5">横須賀eスポーツ</p>
      </div>

      <nav className="flex-1 p-3 space-y-1">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
              pathname === item.href || pathname.startsWith(item.href + '/')
                ? 'bg-violet-900/40 text-violet-300 font-medium'
                : 'text-slate-400 hover:text-white hover:bg-slate-800'
            )}
          >
            <span>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <Link
          href="/login"
          className="flex items-center gap-2 text-xs text-slate-500 hover:text-slate-300 transition-colors"
        >
          🔑 ログイン / 管理者
        </Link>
      </div>
    </aside>
  )
}
