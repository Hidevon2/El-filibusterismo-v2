'use client'

import { motion } from 'framer-motion'
import { FadeInSection } from './UI'

const timeline = [
  { year: '1861', title: 'Birth of a Visionary', desc: 'José Protasio Rizal Mercado y Alonso Realonda is born in Calamba, Laguna on June 19, the seventh child of Francisco Rizal Mercado and Teodora Alonso.', icon: '👶' },
  { year: '1882', title: 'The Education Begins', desc: 'Rizal leaves for Spain to study medicine and philosophy at the Universidad Central de Madrid, also studying in Paris and Heidelberg.', icon: '📚' },
  { year: '1887', title: 'Noli Me Tangere', desc: 'Rizal publishes his first novel "Noli Me Tangere" (Touch Me Not) in Berlin, exposing the corruption of the Spanish colonial church and government.', icon: '📖' },
  { year: '1888', title: 'Exile and Travel', desc: 'Rizal travels through Japan, America, and Europe, continuing his advocacy for Filipino rights and annotating Morga\'s historical work.', icon: '🌏' },
  { year: '1891', title: 'El Filibusterismo', desc: 'Rizal publishes his darker second novel "El Filibusterismo" (The Reign of Greed) in Ghent, Belgium, exploring revolution and revenge.', icon: '⚔️' },
  { year: '1892', title: 'La Liga Filipina', desc: 'Rizal returns and founds La Liga Filipina, a civic organization for peaceful reform. He is arrested days later and exiled to Dapitan.', icon: '🏛️' },
  { year: '1896', title: 'The Final Stand', desc: 'Rizal is executed by Spanish firing squad at Bagumbayan (Luneta Park) on December 30, becoming a martyr for Philippine freedom.', icon: '💫' },
]

const achievements = [
  { value: '2', label: 'Revolutionary Novels', icon: '📕' },
  { value: '7', label: 'Languages Spoken', icon: '🗣️' },
  { value: '35', label: 'Years of Life', icon: '⏳' },
  { value: '10+', label: 'Fields of Expertise', icon: '🎯' },
  { value: '1896', label: 'Year of Martyrdom', icon: '🕊️' },
  { value: '1', label: 'National Hero', icon: '🇵🇭' },
]

export default function Biography() {
  return (
    <section id="biography" className="relative py-20 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-academic via-dark-accent to-dark-academic opacity-50" />
      <div className="section-container relative">
        <FadeInSection>
          <div className="text-center mb-16 md:mb-24">
            <span className="text-gold-accent font-mono text-sm tracking-[0.3em] uppercase">The Man Behind the Novel</span>
            <h2 className="section-title mt-4">José Rizal</h2>
            <p className="section-subtitle mx-auto">A genius, a writer, a doctor, an artist, and ultimately a martyr — Rizal sacrificed his life to awaken a nation.</p>
          </div>
        </FadeInSection>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-20">
          {achievements.map((item, i) => (
            <FadeInSection key={item.label} delay={i * 0.1}>
              <motion.div whileHover={{ y: -5 }} className="glass-card p-4 md:p-6 text-center group">
                <div className="text-2xl md:text-3xl mb-2">{item.icon}</div>
                <div className="font-serif text-2xl md:text-3xl font-bold gold-gradient">{item.value}</div>
                <div className="text-parchment/50 text-xs uppercase tracking-wider mt-1">{item.label}</div>
              </motion.div>
            </FadeInSection>
          ))}
        </div>

        <div className="relative">
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-0.5 h-full bg-gold-accent/30" />
          <div className="space-y-12 md:space-y-16">
            {timeline.map((event, i) => (
              <FadeInSection key={event.year} delay={i * 0.15}>
                <div className={`relative flex flex-col md:flex-row items-start gap-6 md:gap-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="hidden md:block w-1/2" />
                  <div className="hidden md:block absolute left-1/2 top-8 transform -translate-x-1/2">
                    <div className="w-4 h-4 bg-gold-accent rounded-full border-4 border-dark-academic z-10 relative">
                      <div className="absolute inset-0 animate-ping bg-gold-accent/30 rounded-full" />
                    </div>
                  </div>
                  <div className={`md:w-1/2 ${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                    <motion.div whileHover={{ scale: 1.02 }} className="glass-card p-6 md:p-8 inline-block w-full">
                      <div className="flex items-center gap-3 mb-3"><span className="text-2xl">{event.icon}</span><span className="font-mono text-gold-accent text-sm">{event.year}</span></div>
                      <h3 className={`font-serif text-xl md:text-2xl font-bold text-parchment mb-2 ${i % 2 === 0 ? 'md:text-right' : ''}`}>{event.title}</h3>
                      <p className={`text-parchment/70 leading-relaxed text-sm md:text-base ${i % 2 === 0 ? 'md:text-right' : ''}`}>{event.desc}</p>
                    </motion.div>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
