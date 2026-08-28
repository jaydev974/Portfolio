import { skills } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { Reveal, StaggerItem } from './motion'

export function Skills() {
  return <section id="skills" className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-section md:grid-cols-12"><Reveal className="col-span-full"><SectionHeading eyebrow="Tools of the trade" title="A practical" accent="toolkit." intro="Learning the fundamentals, then choosing the right tool for the job." /></Reveal><div className="col-span-full grid grid-cols-2 border-l border-t border-line sm:grid-cols-3 md:grid-cols-4">{skills.map((skill, index) => <StaggerItem className="border-b border-r border-line bg-surface p-card" delay={index * 0.04} key={skill.name}><p className="text-base font-semibold text-text">{skill.name}</p><p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-muted">{skill.group}</p></StaggerItem>)}</div></section>
}
