'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import Link from 'next/link'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const supabase = createClient()
    const { error: err } = await supabase.auth.signInWithPassword({ email, password })

    if (err) {
      setError('メールアドレスまたはパスワードが正しくありません')
      setLoading(false)
      return
    }

    router.push('/dashboard')
    router.refresh()
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f1117] px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <Link href="/" className="text-2xl font-bold text-white">
            Ye<span className="text-violet-400">G</span> Stats
          </Link>
          <p className="text-slate-400 text-sm mt-2">管理者ログイン</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4 rounded-xl bg-slate-800/40 border border-slate-700/50 p-6">
          <div>
            <label className="block text-sm text-slate-300 mb-1.5">メールアドレス</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="admin@example.com"
              className="w-full rounded-lg bg-slate-900/60 border border-slate-700 text-slate-200 placeholder:text-slate-600 px-3 py-2.5 text-sm focus:outline-none focus:border-violet-600 transition-colors"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-300 mb-1.5">パスワード</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              className="w-full rounded-lg bg-slate-900/60 border border-slate-700 text-slate-200 placeholder:text-slate-600 px-3 py-2.5 text-sm focus:outline-none focus:border-violet-600 transition-colors"
            />
          </div>

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-violet-600 hover:bg-violet-500 disabled:opacity-50 text-white text-sm font-semibold py-2.5 transition-colors"
          >
            {loading ? 'ログイン中...' : 'ログイン'}
          </button>
        </form>

        <p className="text-center mt-4 text-xs text-slate-600">
          Supabase プロジェクトの管理者アカウントでログインしてください
        </p>
      </div>
    </div>
  )
}
