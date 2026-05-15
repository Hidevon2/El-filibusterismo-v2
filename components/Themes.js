'use client'

import { motion } from 'framer-motion'
import { FadeInSection, QuoteBlock } from './UI'

const themes = [
  {
    title: 'Revenge vs. Reform', subtitle: 'The Central Conflict',
    desc: 'El Filibusterismo is built around the tension between violent revolution and peaceful reform. Simoun embodies the path of revenge — believing that only through bloodshed can the Philippines be free. Padre Florentino counters this, arguing that revenge corrupts the soul and that true liberation must come from moral awakening.',
    icon: '⚖️',
    aspects: [
      { label: "Simoun's Path", value: 'Violent Revolution' },
      { label: "Florentino's Path", value: 'Moral Regeneration' },
      { label: "Rizal's Message", value: 'Education is Freedom' },
    ],
  },
  {
    title: 'Nationalism', subtitle: 'The Birth of Filipino Identity',
    desc: 'The novel is a powerful call for Filipino national consciousness. Rizal exposes the colonial mentality and calls for a united Filipino identity that transcends regionalism and self-interest. The novel asks: What does it mean to be Filipino?',
    icon: '🇵🇭',
    aspects: [
      { label: 'Colonial Mentality', value: 'The Enemy Within' },
      { label: 'Unity', value: 'Strength in Solidarity' },
      { label: 'Heritage', value: 'Reclaiming the Past' },
    ],
  },
  {
    title: 'Education & Freedom', subtitle: 'The Key to Liberation',
    desc: 'Rizal believed deeply that education was the foundation of freedom. The novel argues that an educated citizenry cannot be enslaved — that knowledge is the most powerful weapon against tyranny. Basilio walking the path of medicine represents Rizal\'s belief in healing rather than destroying.',
    icon: '🎓',
    aspects: [
      { label: 'Secular Education', value: 'Freedom from Dogma' },
      { label: 'Critical Thinking', value: 'The First Rebellion' },
      { label: 'Knowledge', value: 'Power Against Tyranny' },
    ],
  },
  {
    title: 'Sacrifice', subtitle: 'The Cost of Freedom',
    desc: 'Every major character in the novel makes a sacrifice — Juli gives her life, Isagani gives up love, Simoun gives his soul, and Basilio gives his peace. The novel teaches that freedom is never free; it must be paid for in blood, tears, and suffering.',
    icon: '🕯️',
    aspects: [
      { label: 'Blood Price', value: 'The Cost of Freedom' },
      { label: 'Meaningful Sacrifice', value: 'Not in Vain' },
      { label: 'Martyrdom', value: 'The Ultimate Gift' },
    ],
  },
]

export default function Themes() {
  return (
    <section id="themes" className="relative py-20 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-academic via-dark-accent to-dark-academic" />
      <div className="section-container relative">
        <FadeInSection>
          <div className="text-center mb-16">
            <span className="text-gold-accent font-mono text-sm tracking-[0.3em] uppercase">Analysis</span>
            <h2 className="section-title">Themes &amp; Meaning</h2>
            <p className="section-subtitle mx-auto">Beyond the story lies a profound meditation on oppression, freedom, and the human spirit.</p>
          </div>
        </FadeInSection>
        <div className="space-y-16 mb-16">
          {themes.map((theme, i) => (
            <FadeInSection key={theme.title} delay={i * 0.15}>
              <div className={`flex flex-col lg:flex-row gap-8 lg:gap-16 items-start ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="lg:w-1/2">
                  <div className="text-5xl mb-4">{theme.icon}</div>
                  <p className="text-gold-accent font-mono text-sm tracking-wider uppercase mb-2">{theme.subtitle}</p>
                  <h3 className="font-serif text-3xl md:text-4xl font-bold text-parchment mb-4">{theme.title}</h3>
                  <p className="text-parchment/70 leading-relaxed text-base md:text-lg">{theme.desc}</p>
                </div>
                <div className="lg:w-1/2 grid gap-4 w-full">
                  {theme.aspects.map((aspect) => (
                    <motion.div key={aspect.label} whileHover={{ x: 5 }} className="glass-card p-4 md:p-6 flex items-center justify-between group">
                      <span className="text-parchment/80 font-medium">{aspect.label}</span>
                      <span className="text-gold-accent font-serif text-lg font-bold text-right ml-4">{aspect.value}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </FadeInSection>
          ))}
        </div>
        <QuoteBlock quote="He who would love his country must not only love his fellow countrymen but also fight against their oppressors." author="José Rizal, El Filibusterismo" />
      </div>
    </section>
  )
}
