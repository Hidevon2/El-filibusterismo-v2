'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'biography', label: 'Rizal' },
  { id: 'story', label: 'The Story' },
  { id: 'characters', label: 'Characters' },
  { id: 'themes', label: 'Themes' },
  { id: 'impact', label: 'Impact' },
  { id: 'conclusion', label: 'Legacy' },
]

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('hero')
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      const sections = navItems.map((item) => document.getElementById(item.id))
      const scrollPos = window.scrollY + 200
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i]
        if (section && section.offsetTop <= scrollPos) {
          setActiveSection(navItems[i].id)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setIsOpen(false)
  }

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-dark-academic/90 backdrop-blur-lg border-b border-gold-accent/10' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <button onClick={() => scrollTo('hero')} className="font-serif text-gold-accent text-lg md:text-xl font-bold tracking-wide">
            El Fili
          </button>
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className={`relative px-3 py-2 text-sm font-medium transition-colors duration-300 ${
                  activeSection === item.id ? 'text-gold-accent' : 'text-parchment/60 hover:text-parchment'
                }`}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div layoutId="navIndicator" className="absolute bottom-0 left-3 right-3 h-0.5 bg-gold-accent" transition={{ type: 'spring', stiffness: 300, damping: 30 }} />
                )}
              </button>
            ))}
          </div>
          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-1.5" aria-label="Toggle navigation">
            <motion.span animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }} className="w-6 h-0.5 bg-gold-accent block" />
            <motion.span animate={isOpen ? { opacity: 0 } : { opacity: 1 }} className="w-6 h-0.5 bg-gold-accent block" />
            <motion.span animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }} className="w-6 h-0.5 bg-gold-accent block" />
          </button>
        </div>
      </div>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="md:hidden overflow-hidden bg-dark-academic/95 backdrop-blur-lg border-b border-gold-accent/10"
      >
        <div className="px-4 py-4 space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`block w-full text-left px-4 py-3 rounded-lg transition-colors ${
                activeSection === item.id ? 'text-gold-accent bg-gold-accent/10' : 'text-parchment/60 hover:text-parchment hover:bg-gold-accent/5'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </motion.div>
    </motion.nav>
  )
}
