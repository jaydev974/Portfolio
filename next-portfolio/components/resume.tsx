import { ArrowDown } from 'lucide-react'
import { siteData } from '@/lib/data'
import { Reveal } from './motion'

export function Resume() {
  return <section id="resume" className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-6 py-20 md:grid-cols-12"><Reveal className="col-span-full grid grid-cols-1 items-center gap-8 md:grid-cols-12"><div className="col-span-full md:col-span-8"><p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">Want the short version?</p><h2 className="mt-4 font-[family-name:var(--font-geist)] text-4xl font-semibold tracking-[-0.07em] text-text md:text-5xl">Take a closer look at my experience.</h2></div><a className="btn-secondary col-span-full w-fit md:col-span-4 md:justify-self-end" href={siteData.resume} download>Download resume <ArrowDown size={16} /></a></Reveal></section>
}
