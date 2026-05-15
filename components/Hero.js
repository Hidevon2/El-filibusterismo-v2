'use client'

import { motion } from 'framer-motion'
import { Typewriter, ParticleBackground, ScrollIndicator } from './UI'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-academic via-dark-academic/70 to-dark-academic z-10" />
        <div className="absolute inset-0 opacity-20">
          <div className="w-full h-full bg-cover bg-center bg-fixed"
            style={{ backgroundImage: `url('data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#1a1a2e"/><g fill="none" stroke="#C9A84C" stroke-width="0.5" opacity="0.3"><rect x="50" y="100" width="120" height="80"/><rect x="180" y="80" width="100" height="100"/><rect x="300" y="120" width="140" height="60"/><rect x="460" y="90" width="110" height="90"/><rect x="600" y="110" width="130" height="70"/><rect x="80" y="220" width="90" height="110"/><rect x="200" y="240" width="160" height="80"/><rect x="400" y="210" width="120" height="120"/><rect x="550" y="250" width="100" height="90"/><rect x="100" y="370" width="200" height="60"/><rect x="350" y="350" width="150" height="70"/><rect x="550" y="380" width="120" height="50"/><rect x="50" y="470" width="300" height="40"/><rect x="400" y="460" width="200" height="50"/><rect x="630" y="440" width="100" height="70"/></g><g fill="none" stroke="#C9A84C" stroke-width="0.5" opacity="0.2"><line x1="100" y1="0" x2="100" y2="600"/><line x1="300" y1="0" x2="300" y2="600"/><line x1="500" y1="0" x2="500" y2="600"/><line x1="700" y1="0" x2="700" y2="600"/></g></svg>`)}}')` }}
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark-academic via-transparent to-dark-academic/50 z-20" />
        <ParticleBackground count={40} />
      </div>

      <div className="relative z-30 text-center px-4 max-w-5xl mx-auto">
        <motion.div initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }} className="mb-4 md:mb-6">
          <span className="inline-block px-4 py-2 border border-gold-accent/30 rounded-full text-gold-accent text-xs md:text-sm tracking-[0.3em] uppercase font-mono bg-dark-academic/50 backdrop-blur-sm">
            A Novel by José Rizal • 1891
          </span>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
          className="font-serif text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6"
        >
          <span className="gold-gradient">El Filibusterismo</span>
        </motion.h1>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.8 }} className="h-16 md:h-20 flex items-center justify-center">
          <span className="font-serif text-xl md:text-3xl lg:text-4xl text-parchment/80 italic">
            &ldquo;
            <Typewriter texts={['The Revolution of a Broken Hero', 'Revenge is a Dish Best Served Cold', 'From Reform to Revolution', 'The Darkness Before the Dawn']} speed={60} pauseDuration={2500} className="text-parchment" />
            &rdquo;
          </span>
        </motion.div>

        <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 1.5 }}
          className="text-parchment/60 max-w-2xl mx-auto mt-8 text-base md:text-lg leading-relaxed"
        >
          A dark and powerful narrative of a nation&apos;s awakening — where hope dies, revenge is born, and a revolution ignites the Filipino soul.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 2 }}
          className="mt-10 md:mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 bg-gold-accent text-dark-academic font-semibold rounded-xl hover:bg-gold-accent/90 transition-all duration-300 text-sm md:text-base uppercase tracking-wider"
          >
            Explore the Story
          </motion.button>
          <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('biography')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 border border-gold-accent/50 text-gold-accent font-semibold rounded-xl hover:bg-gold-accent/10 transition-all duration-300 text-sm md:text-base uppercase tracking-wider"
          >
            About Rizal
          </motion.button>
        </motion.div>
      </div>
      <ScrollIndicator />
    </section>
  )
}
