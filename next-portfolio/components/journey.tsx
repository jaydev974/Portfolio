import { timeline } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { Reveal, StaggerItem } from './motion'

export function Journey() {
  return <section id="journey" className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-section md:grid-cols-12"><Reveal className="col-span-full"><SectionHeading eyebrow="Experience & education" title="The road so far." /></Reveal><div className="col-span-full md:col-span-9 md:col-start-4">{timeline.map((item, index) => <StaggerItem delay={index * 0.08} key={item.title}><article className="grid grid-cols-1 gap-3 border-t border-line py-7 sm:grid-cols-[140px_1fr]"><time className="font-mono text-xs uppercase text-muted">{item.date}</time><div><h3 className="text-xl font-semibold tracking-[-0.03em] text-text">{item.title}</h3><p className="mt-1 text-sm text-muted">{item.organization}</p><p className="mt-4 max-w-xl text-sm leading-6 text-muted">{item.description}</p></div></article></StaggerItem>)}</div></section>
}
