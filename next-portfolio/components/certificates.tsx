import { ArrowUpRight } from 'lucide-react'
import { certificates } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { MotionCard, Reveal } from './motion'

export function Certificates() {
  return <section id="certificates" className="border-y border-line bg-surface"><div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-section md:grid-cols-12"><Reveal className="col-span-full"><SectionHeading eyebrow="Proof of practice" title="Learning in" accent="public." /></Reveal><div className="col-span-full border-t border-line">{certificates.map((certificate, index) => <MotionCard className="border-b border-line" delay={index * 0.05} key={certificate.issuer}><a className="grid grid-cols-[40px_1fr_auto] items-center gap-4 py-5 sm:grid-cols-[60px_1fr_1fr_auto]" href={certificate.file} target="_blank" rel="noreferrer"><span className="font-mono text-xs text-muted">0{index + 1}</span><strong className="text-text">{certificate.issuer}</strong><span className="hidden text-sm text-muted sm:block">{certificate.title}</span><ArrowUpRight className="text-accent" size={18} /></a></MotionCard>)}</div></div></section>
}
