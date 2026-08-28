import { Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { siteData } from '@/lib/data'
import { SectionHeading } from './section-heading'
import { Reveal } from './motion'

export function Contact() {
  return <section id="contact" className="bg-ink text-text"><Reveal><div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-section md:grid-cols-12"><SectionHeading eyebrow="Have a good question?" title="Let&apos;s make" accent="something matter." /><div className="col-span-full flex flex-col justify-between gap-10 md:col-span-5 md:col-start-8"><p className="max-w-sm text-sm leading-7 text-muted">Whether you&apos;re looking for a curious collaborator, a data-minded engineer, or just want to say hello, my inbox is open.</p><div className="space-y-4 text-sm text-muted"><a className="flex items-center gap-3 hover:text-accent" href={`mailto:${siteData.email}`}><Mail size={17} />{siteData.email}</a><span className="flex items-center gap-3"><MapPin size={17} />{siteData.location}</span><div className="flex gap-5 pt-3"><a href={siteData.github} aria-label="GitHub"><Github size={19} /></a><a href={siteData.linkedin} aria-label="LinkedIn"><Linkedin size={19} /></a></div></div></div></div></Reveal></section>
}
