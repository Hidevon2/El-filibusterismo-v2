'use client'

import { motion } from 'framer-motion'
import { FadeInSection, StatCard } from './UI'

const impacts = [
  { value: '1896', label: 'Philippine Revolution', icon: '⚔️', desc: 'Only five years after publication, the Philippine Revolution erupted. The novel\'s themes of resistance and national consciousness directly fueled the revolutionary spirit.' },
  { value: 'Andrés Bonifacio', label: 'The Revolutionary Leader', icon: '📜', desc: 'Bonifacio, founder of the Katipunan, distributed copies of El Filibusterismo and Noli Me Tangere to his revolutionaries as ideological ammunition for independence.' },
  { value: '1898', label: 'Philippine Independence', icon: '🇵🇭', desc: 'The Philippine Declaration of Independence on June 12, 1898, fulfilled the vision Rizal articulated — a free Filipino nation.' },
  { value: 'Martyrdom', label: "Rizal's Execution", icon: '🕊️', desc: "Rizal's execution on December 30, 1896, made him a martyr. His death galvanized the Filipino people to continue the fight for freedom." },
]

export default function HistoricalImpact() {
  return (
    <section id="impact" className="relative py-20 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-academic via-dark-accent/40 to-dark-academic" />
      <div className="section-container relative">
        <FadeInSection>
          <div className="text-center mb-16">
            <span className="text-gold-accent font-mono text-sm tracking-[0.3em] uppercase">Legacy</span>
            <h2 className="section-title">Historical Impact</h2>
            <p className="section-subtitle mx-auto">El Filibusterismo was not just a novel — it was a spark that helped ignite a nation&apos;s fight for freedom.</p>
          </div>
        </FadeInSection>
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {impacts.map((fact, i) => (
            <FadeInSection key={fact.label} delay={i * 0.1}>
              <motion.div whileHover={{ y: -5 }} className="glass-card p-8 h-full">
                <div className="flex items-start gap-4">
                  <div className="text-3xl flex-shrink-0">{fact.icon}</div>
                  <div>
                    <div className="font-serif text-2xl font-bold gold-gradient mb-1">{fact.value}</div>
                    <p className="text-gold-accent/60 text-sm uppercase tracking-wider mb-3">{fact.label}</p>
                    <p className="text-parchment/70 leading-relaxed">{fact.desc}</p>
                  </div>
                </div>
              </motion.div>
            </FadeInSection>
          ))}
        </div>
        <FadeInSection>
          <div className="glass-card p-8 md:p-12 text-center">
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-parchment mb-6">The Novel That Changed History</h3>
            <p className="text-parchment/70 text-base md:text-lg leading-relaxed max-w-4xl mx-auto mb-8">
              The Spanish authorities banned both of Rizal&apos;s novels, but the ban only increased their popularity. Copies were smuggled into the Philippines hidden in luggage, inside rolled-up canvases, and beneath false bottoms of boxes. Filipinos devoured them in secret, passing them from hand to hand. The novels became the underground Bible of the revolution — a testament to the power of the written word against the might of an empire.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatCard value="Banned" label="By Spanish Authorities" icon="🚫" />
              <StatCard value="Smuggled" label="Across Borders" icon="📦" />
              <StatCard value="Translated" label="Into Multiple Languages" icon="🌐" />
              <StatCard value="Immortal" label="In Filipino Hearts" icon="❤️" />
            </div>
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}
