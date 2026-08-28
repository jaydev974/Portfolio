'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

type MotionProps = { children: ReactNode; className?: string; delay?: number }

export function Reveal({ children, className, delay = 0 }: MotionProps) {
  const reduceMotion = useReducedMotion()
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 22 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.35, delay, ease: 'easeOut' }}>{children}</motion.div>
}

export function StaggerItem({ children, className, delay = 0 }: MotionProps) {
  const reduceMotion = useReducedMotion()
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 14 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.25, delay, ease: 'easeOut' }}>{children}</motion.div>
}

export function MotionCard({ children, className, delay = 0 }: MotionProps) {
  const reduceMotion = useReducedMotion()
  return <motion.div className={className} initial={reduceMotion ? false : { opacity: 0, y: 18 }} whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.35, delay, ease: 'easeOut' }} whileHover={reduceMotion ? undefined : { y: -5, boxShadow: '0 18px 40px rgb(0 0 0 / 0.2)' }}>{children}</motion.div>
}
