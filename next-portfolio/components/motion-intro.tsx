'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export function MotionIntro() {
  const reduceMotion = useReducedMotion()
  return (
    <motion.div initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={reduceMotion ? undefined : { opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
      <p className="mb-6 font-mono text-xs uppercase tracking-[0.18em] text-muted">Available for opportunities</p>
      <h1 className="font-[family-name:var(--font-geist)] text-display font-semibold text-text">
        Building with data.
        <br />
        <span className="text-muted">Thinking in systems.</span>
      </h1>
      <p className="mt-8 max-w-xl text-body text-muted">I&apos;m Jaydev Kale, a data science student and software engineer in the making.</p>
      <a className="btn-primary mt-8" href="#work">View selected work <ArrowUpRight size={16} /></a>
    </motion.div>
  )
}
