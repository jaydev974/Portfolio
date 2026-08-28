import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMail, FiMapPin, FiMenu, FiMoon, FiSun, FiX } from 'react-icons/fi'
import { credentials, projects, skills } from './data'

const reveal = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.55 } } }

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [light, setLight] = useState(false)
  const [filter, setFilter] = useState('All')
  const filters = ['All', 'Data analytics', 'Machine learning', 'Software engineering', 'Applied AI']
  const visibleProjects = filter === 'All' ? projects : projects.filter((project) => project.type === filter)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className={light ? 'app light' : 'app'}>
      <div className="grain" aria-hidden="true" />
      <header className="nav-wrap">
        <nav className="nav shell" aria-label="Primary navigation">
          <a className="wordmark" href="#top" onClick={closeMenu}>JK<span>.</span></a>
          <div className={menuOpen ? 'nav-links open' : 'nav-links'}>
            {['About', 'Work', 'Credentials', 'Contact'].map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
          </div>
          <div className="nav-actions">
            <button className="icon-button" onClick={() => setLight(!light)} aria-label={light ? 'Use dark mode' : 'Use light mode'}>{light ? <FiMoon /> : <FiSun />}</button>
            <a className="nav-cta" href="#contact">Let&apos;s talk <FiArrowUpRight /></a>
            <button className="icon-button menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <FiX /> : <FiMenu />}</button>
          </div>
        </nav>
      </header>

      <main id="top">
        <section className="hero shell">
          <div className="hero-copy">
            <motion.p className="eyebrow" initial="hidden" animate="visible" variants={reveal}><span className="pulse" /> Available for opportunities</motion.p>
            <motion.h1 initial="hidden" animate="visible" variants={reveal} transition={{ delay: 0.08 }}>Building with data.<br /><em>Thinking in systems.</em></motion.h1>
            <motion.p className="hero-text" initial="hidden" animate="visible" variants={reveal} transition={{ delay: 0.16 }}>I&apos;m Jaydev Kale, a data science student and software engineer in the making. I turn messy questions into useful products, clear dashboards, and better decisions.</motion.p>
            <motion.div className="hero-actions" initial="hidden" animate="visible" variants={reveal} transition={{ delay: 0.24 }}><a className="button primary" href="#work">See my work <FiArrowUpRight /></a><a className="button secondary" href="/Jaydev_Kale_DataScience_Resume.pdf" download><FiDownload /> Resume</a></motion.div>
            <div className="social-row"><a href="https://github.com" aria-label="GitHub"><FiGithub /></a><a href="https://linkedin.com" aria-label="LinkedIn"><FiLinkedin /></a><a href="mailto:jaydevkale@example.com" aria-label="Email"><FiMail /></a><span className="location"><FiMapPin /> Pune, India</span></div>
          </div>
          <div className="hero-art" aria-label="Abstract portrait placeholder">
            <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="portrait"><span>JK</span></div>
            <div className="art-label label-top">DATA / 01</div><div className="art-label label-bottom">CURIOUS BY DEFAULT</div>
          </div>
        </section>

        <section className="signal-band"><div className="shell signal-grid"><div><strong>01</strong><span>Data curious</span></div><div><strong>02</strong><span>Product minded</span></div><div><strong>03</strong><span>Always learning</span></div></div></section>

        <section className="section shell" id="about"><div className="section-heading"><p className="eyebrow">A little context</p><h2>Ideas are only useful<br /><em>when they move.</em></h2></div><div className="about-grid"><p className="large-copy">My work lives at the intersection of analytical thinking and human-centered software. I enjoy learning how a system behaves, finding the signal inside the noise, then building something that makes the answer easier to act on.</p><div className="about-notes"><div><span>Currently</span><strong>B.Sc. Computer Science<br />& Data Science</strong></div><div><span>Interested in</span><strong>Machine learning<br />Data products<br />Full-stack systems</strong></div></div></div></section>

        <section className="section work-section shell" id="work"><div className="section-heading row-heading"><div><p className="eyebrow">Selected work</p><h2>Things I&apos;ve<br /><em>made useful.</em></h2></div><p className="section-intro">A few projects where code, data, and a little stubborn curiosity met.</p></div><div className="filter-row">{filters.map((item) => <button className={filter === item ? 'filter active' : 'filter'} key={item} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="project-grid">{visibleProjects.map((project, index) => <motion.article className={`project-card ${project.color}`} key={project.title} layout initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }}><div className="project-top"><span>{project.number}</span><span>{project.type}</span></div><div className="project-mark"><span>{project.number}</span><FiArrowUpRight /></div><h3>{project.title}</h3><p>{project.description}</p><div className="tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></motion.article>)}</div></section>

        <section className="section credentials-section" id="credentials"><div className="shell"><div className="section-heading"><p className="eyebrow">Proof of practice</p><h2>Learning in<br /><em>public.</em></h2></div><div className="credential-list">{credentials.map(([issuer, title, file], index) => <a className="credential" href={`/certificates/${file}`} target="_blank" rel="noreferrer" key={issuer}><span>0{index + 1}</span><strong>{issuer}</strong><p>{title}</p><FiArrowUpRight /></a>)}</div></div></section>

        <section className="section contact-section shell" id="contact"><div className="contact-copy"><p className="eyebrow">Have a good question?</p><h2>Let&apos;s make<br /><em>something matter.</em></h2><p>Whether you&apos;re looking for a curious collaborator, a data-minded engineer, or just want to say hello, my inbox is open.</p><a className="email-link" href="mailto:jaydevkale@example.com">jaydevkale@example.com <FiArrowUpRight /></a></div><form className="contact-form" onSubmit={(event) => { event.preventDefault(); window.location.href = 'mailto:jaydevkale@example.com?subject=Portfolio inquiry' }}><label>Name<input required name="name" placeholder="Your name" /></label><label>Email<input required type="email" name="email" placeholder="you@company.com" /></label><label>Message<textarea required name="message" rows="4" placeholder="Tell me a little about it..." /></label><button className="button primary" type="submit">Send message <FiArrowUpRight /></button></form></section>
      </main>
      <footer className="footer shell"><span>© 2026 Jaydev Kale</span><span>Designed & built with intent.</span><a href="#top">Back to top ↑</a></footer>
    </div>
  )
}

export default App
