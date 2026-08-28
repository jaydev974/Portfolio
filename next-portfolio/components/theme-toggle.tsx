'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return <span className="h-9 w-9" aria-hidden="true" />
  const isDark = resolvedTheme === 'dark'
  return <button className="rounded-pill border border-line p-2 text-muted transition hover:border-accent hover:text-accent" type="button" onClick={() => setTheme(isDark ? 'light' : 'dark')} aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}>{isDark ? <Sun size={16} /> : <Moon size={16} />}</button>
}