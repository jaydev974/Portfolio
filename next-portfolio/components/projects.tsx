 'use client'

import { ArrowUpRight } from 'lucide-react'
import { useState } from 'react'
import { projects } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { MotionCard, Reveal } from './motion'

export function Projects() {
  const [category, setCategory] = useState('All')
  const categories = ['All', ...Array.from(new Set(projects.map((project) => project.category)))]
  const visibleProjects = category === 'All' ? projects : projects.filter((project) => project.category === category)
  return <section id="projects" className="bg-ink text-text"><div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 py-section md:grid-cols-12"><Reveal className="col-span-full"><SectionHeading eyebrow="Selected work" title="Things I&apos;ve" accent="made useful." intro="A few projects where code, data, and curiosity met." /></Reveal><div className="col-span-full flex flex-wrap gap-2">{categories.map((item) => <button className={`rounded-pill border px-3 py-2 text-xs transition ${category === item ? 'border-accent bg-accent text-ink' : 'border-line text-muted hover:border-accent hover:text-accent'}`} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div><div className="col-span-full grid grid-cols-1 gap-px bg-line md:grid-cols-3">{visibleProjects.map((project, index) => <MotionCard className="group flex min-h-[360px] flex-col justify-between bg-ink p-card transition-colors hover:bg-elevated" delay={index * 0.07} key={project.title}><div className="flex justify-between font-mono text-[10px] uppercase text-muted"><span>0{index + 1}</span><span>{project.category}</span></div><div><div className="mb-5 flex h-12 w-12 items-center justify-center rounded-pill border border-line transition-transform group-hover:rotate-45"><ArrowUpRight size={20} /></div><h3 className="max-w-xs font-[family-name:var(--font-geist)] text-2xl font-semibold tracking-[-0.05em]">{project.title}</h3><p className="mt-4 text-sm leading-6 text-muted">{project.description}</p></div><div className="flex items-end justify-between gap-3"><div className="flex flex-wrap gap-2">{project.tags.map((tag) => <span className="rounded-control border border-line px-2 py-1 font-mono text-[10px] text-muted" key={tag}>{tag}</span>)}</div><a href={project.github} target="_blank" rel="noreferrer" aria-label={`Open ${project.title} on GitHub`}><ArrowUpRight size={17} /></a></div></MotionCard>)}</div></div></section>
}
