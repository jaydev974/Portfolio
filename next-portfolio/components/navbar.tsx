'use client'

import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { navigation } from '@/lib/data'
import { ThemeToggle } from './theme-toggle'

export function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 16); window.addEventListener('scroll', onScroll); return () => window.removeEventListener('scroll', onScroll) }, [])
  return <header className={`sticky top-0 z-50 border-b transition-colors ${scrolled ? 'border-line bg-paper/90 backdrop-blur-md' : 'border-transparent bg-transparent'}`}><nav className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6" aria-label="Primary navigation"><a className="font-[family-name:var(--font-geist)] text-xl font-bold tracking-[-0.08em] text-text" href="#top">JK.</a><div className={`${open ? 'absolute left-0 right-0 top-20 flex border-b border-line bg-paper px-6 py-6' : 'hidden'} flex-col gap-5 sm:static sm:flex sm:flex-row sm:border-0 sm:bg-transparent sm:p-0`}>{navigation.map((item) => <a key={item.href} className="text-sm text-muted transition-colors hover:text-accent" href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}</div><div className="flex items-center gap-4"><ThemeToggle /><button className="text-text sm:hidden" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button></div></nav></header>
}
