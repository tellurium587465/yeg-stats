import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const GAME_TITLES = [
  'VALORANT',
  'Apex Legends',
  'Splatoon 3',
  'Street Fighter 6',
  'League of Legends',
  'その他',
]

export const REGIONS = [
  '横須賀市内',
  '神奈川県',
  '関東',
  'その他',
]

export const PLATFORMS = [
  { value: 'twitter', label: 'Twitter/X' },
  { value: 'instagram', label: 'Instagram' },
  { value: 'tiktok', label: 'TikTok' },
] as const

export function formatDate(date: string | null) {
  if (!date) return '—'
  return new Date(date).toLocaleDateString('ja-JP', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function formatNumber(n: number) {
  return n.toLocaleString('ja-JP')
}
