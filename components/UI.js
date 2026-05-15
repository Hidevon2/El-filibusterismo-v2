'use client'

import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export function Typewriter({ texts, className = '', speed = 80, deleteSpeed = 40, pauseDuration = 2000 }) {
  const [displayText, setDisplayText] = useState('')
  const [textIndex, setTextIndex] = useState(0)
  const [charIndex, setCharIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const currentText = texts[textIndex]
    let timeout
    if (!isDeleting && charIndex < currentText.length) {
      timeout = setTimeout(() => { setDisplayText(currentText.slice(0, charIndex + 1)); setCharIndex(charIndex + 1) }, speed)
    } else if (!isDeleting && charIndex === currentText.length) {
      timeout = setTimeout(() => setIsDeleting(true), pauseDuration)
    } else if (isDeleting && charIndex > 0) {
      timeout = setTimeout(() => { setDisplayText(currentText.slice(0, charIndex - 1)); setCharIndex(charIndex - 1) }, deleteSpeed)
    } else if (isDeleting && charIndex === 0) {
      setIsDeleting(false)
      setTextIndex((textIndex + 1) % texts.length)
    }
    return () => clearTimeout(timeout)
  }, [charIndex, isDeleting, textIndex, texts, speed, deleteSpeed, pauseDuration])

  return (
    <span className={className}>
      {displayText}
      <span className="inline-block w-0.5 h-[1em] bg-gold-accent ml-1 animate-blink align-middle" />
    </span>
  )
}

export function FadeInSection({ children, className = '', delay = 0, direction = 'up' }) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setIsVisible(true); observer.unobserve(entry.target) } },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const variants = { up: { y: 60 }, down: { y: -60 }, left: { x: -60 }, right: { x: 60 }, none: { x: 0, y: 0 } }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, ...variants[direction] }}
      animate={isVisible ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: 'easeOut' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

export function ParticleBackground({ count = 30 }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="particle" style={{
          left: `${Math.random() * 100}%`,
          animationDuration: `${15 + Math.random() * 25}s`,
          animationDelay: `${Math.random() * 15}s`,
          width: `${2 + Math.random() * 4}px`,
          height: `${2 + Math.random() * 4}px`,
          opacity: 0.3 + Math.random() * 0.5,
        }} />
      ))}
    </div>
  )
}

export function ScrollIndicator() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2, duration: 1 }}
      className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
    >
      <span className="text-parchment/50 text-xs tracking-widest uppercase font-mono">Scroll</span>
      <svg className="w-6 h-6 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="rgba(245, 230, 200, 0.5)" strokeWidth="2">
        <path d="M12 5v14M5 12l7 7 7-7" />
      </svg>
    </motion.div>
  )
}

export function QuoteBlock({ quote, author, className = '' }) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} className={`relative p-8 border-l-4 border-gold-accent glass-card ${className}`}>
      <svg className="absolute top-4 left-4 w-8 h-8 text-gold-accent/20" fill="currentColor" viewBox="0 0 24 24">
        <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
      </svg>
      <p className="font-serif text-xl md:text-2xl italic text-parchment/90 pl-8 leading-relaxed">{quote}</p>
      {author && <p className="text-gold-accent mt-4 pl-8 font-medium">— {author}</p>}
    </motion.div>
  )
}

export function ChapterCard({ number, title, description, icon, delay = 0 }) {
  return (
    <FadeInSection delay={delay}>
      <motion.div whileHover={{ y: -8, scale: 1.02 }} className="glass-card p-8 h-full group cursor-pointer">
        <div className="flex items-start gap-4">
          <div className="text-3xl">{icon}</div>
          <div className="flex-1">
            <span className="text-gold-accent/60 font-mono text-sm">Chapter {String(number).padStart(2, '0')}</span>
            <h3 className="font-serif text-2xl font-bold text-parchment mt-1 mb-3 group-hover:text-gold-accent transition-colors">{title}</h3>
            <p className="text-parchment/70 leading-relaxed">{description}</p>
          </div>
        </div>
      </motion.div>
    </FadeInSection>
  )
}

export function StatCard({ value, label, icon }) {
  return (
    <motion.div whileHover={{ scale: 1.05, rotateY: 5 }} className="glass-card p-6 text-center group">
      <div className="text-3xl mb-2">{icon}</div>
      <div className="font-serif text-3xl md:text-4xl font-bold gold-gradient mb-1">{value}</div>
      <div className="text-parchment/60 text-sm uppercase tracking-wider">{label}</div>
    </motion.div>
  )
}
