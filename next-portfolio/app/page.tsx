import { About } from '@/components/about'
import { Certificates } from '@/components/certificates'
import { Contact } from '@/components/contact'
import { Hero } from '@/components/hero'
import { Journey } from '@/components/journey'
import { Navbar } from '@/components/navbar'
import { Projects } from '@/components/projects'
import { Resume } from '@/components/resume'
import { Skills } from '@/components/skills'
import { siteData } from '@/lib/data'

export default function HomePage() {
  return <main><Navbar /><Hero /><About /><Skills /><Projects /><Journey /><Certificates /><Resume /><Contact /><footer className="mx-auto flex max-w-6xl justify-between px-6 py-6 text-xs text-muted"><span>© 2026 {siteData.name}</span><a className="hover:text-accent" href="#top">Back to top ↑</a></footer></main>
}
