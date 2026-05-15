'use client'

import { motion } from 'framer-motion'
import { FadeInSection } from './UI'

const characters = [
  { name: 'Simoun', alias: 'Crisóstomo Ibarra', role: 'The Tragic Avenger', desc: 'Once an idealistic reformer, Simoun returns as a wealthy jeweler consumed by vengeance. His transformation represents the corruption of noble ideals by oppression — the broken hero who becomes the monster he sought to destroy.', symbol: '💍', traits: ['Vengeful', 'Manipulative', 'Tragic', 'Brilliant'], color: 'from-red-900/40' },
  { name: 'Basilio', alias: 'The Medical Student', role: 'The Voice of Reason', desc: 'Now a medical student, Basilio carries the scars of his tragic past. He represents the educated Filipino caught between two paths: Simoun\'s violent revolution and the quieter fight for reform through education and healing.', symbol: '🩺', traits: ['Resilient', 'Compassionate', 'Educated', 'Tormented'], color: 'from-blue-900/40' },
  { name: 'Isagani', alias: 'The Poet', role: 'The Romantic Idealist', desc: 'A passionate poet and lover, Isagani embodies the fiery idealism of the Filipino youth. He loves deeply, fights for what is right, and ultimately chooses mercy over destruction — the novel\'s most selfless moment.', symbol: '📝', traits: ['Passionate', 'Idealistic', 'Selfless', 'Romantic'], color: 'from-emerald-900/40' },
  { name: 'Padre Florentino', alias: 'The Retired Priest', role: 'The Moral Compass', desc: 'A Filipino priest who represents the conscience of the novel. He rejects violence as a path to freedom, arguing that true liberty must be won through education, moral integrity, and spiritual strength.', symbol: '⛪', traits: ['Wise', 'Compassionate', 'Principled', 'Peaceful'], color: 'from-purple-900/40' },
  { name: 'Juli', alias: 'Juliana de Dios', role: 'The Innocent Sacrifice', desc: 'Basilio\'s devoted fiancée, Juli represents the innocent Filipino people crushed by the colonial system. Her tragic fall from a convent window is the novel\'s most devastating indictment of Spanish rule.', symbol: '🌺', traits: ['Devoted', 'Innocent', 'Courageous', 'Tragic'], color: 'from-rose-900/40' },
]

export default function Characters() {
  return (
    <section id="characters" className="relative py-20 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-academic via-dark-accent/30 to-dark-academic" />
      <div className="section-container relative">
        <FadeInSection>
          <div className="text-center mb-16">
            <span className="text-gold-accent font-mono text-sm tracking-[0.3em] uppercase">The Players</span>
            <h2 className="section-title">Characters of the Tragedy</h2>
            <p className="section-subtitle mx-auto">Each character in El Filibusterismo represents a facet of the Filipino soul under colonial darkness.</p>
          </div>
        </FadeInSection>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {characters.map((char, i) => (
            <FadeInSection key={char.name} delay={i * 0.15}>
              <motion.div whileHover={{ y: -10 }} className={`glass-card p-6 md:p-8 bg-gradient-to-b ${char.color} to-dark-academic h-full flex flex-col`}>
                <div className="text-4xl mb-4">{char.symbol}</div>
                <h3 className="font-serif text-2xl font-bold text-parchment mb-1">{char.name}</h3>
                {char.alias && <p className="text-gold-accent/60 text-sm font-mono mb-1">{char.alias}</p>}
                <p className="text-gold-accent text-sm uppercase tracking-wider mb-4">{char.role}</p>
                <p className="text-parchment/70 leading-relaxed flex-grow mb-4 text-sm md:text-base">{char.desc}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {char.traits.map((trait) => (
                    <span key={trait} className="px-3 py-1 text-xs font-mono border border-gold-accent/20 text-gold-accent/80 rounded-full">{trait}</span>
                  ))}
                </div>
              </motion.div>
            </FadeInSection>
          ))}
        </div>
      </div>
    </section>
  )
}
