'use client'

import { ChapterCard, QuoteBlock } from './UI'

const chapters = [
  { number: 1, title: "Simoun's Return", description: 'After thirteen years abroad, the wealthy jeweler Simoun arrives in Manila aboard the steamer Tabo. Beneath his glittering exterior lies a heart consumed by vengeance. Simoun is actually Crisóstomo Ibarra — presumed dead, transformed by suffering, and driven by a singular mission: to dismantle the colonial system from within.', icon: '⚓' },
  { number: 2, title: 'The Rot Beneath the Gold', description: 'Rizal paints a devastating portrait of Philippine society under Spanish rule: corrupt friars who exploit faith for power, indifferent officials who trade justice for gold, and an educated class caught between collaboration and resistance. Every institution is exposed as irredeemably corrupt.', icon: '🏚️' },
  { number: 3, title: 'The Conspiracy Unfolds', description: 'Simoun weaves an intricate plot for revolution. He manipulates the wealthy, corrupts the powerful, and arms the desperate. His plan: to trigger a bloody uprising during a wedding celebration that will destroy the entire colonial apparatus. Basilio discovers Simoun\'s true identity and tries to steer him toward a more righteous path.', icon: '🗡️' },
  { number: 4, title: 'The Tragedy of Juli', description: 'Juli (Juliana de Dios), the devoted fiancée of Basilio, embodies the suffering of the Filipino people. Forced into servitude to raise money for Basilio\'s freedom, she faces the cruel advances of the friar Camorra. Her tragic end — a desperate leap from a convent window — represents the ultimate cost of colonial oppression.', icon: '💔' },
  { number: 5, title: 'The Plan Crumbles', description: "Simoun's revolution unravels when his plot is betrayed. The wedding celebration becomes a massacre of innocents. Isagani, the idealistic poet, heroically saves his beloved Paulita by destroying the bomb — choosing love over destruction even as his heart is broken.", icon: '💥' },
  { number: 6, title: 'The Lighthouse of Freedom', description: 'In the novel\'s climactic moral discourse, Padre Florentino confronts the dying Simoun. He rejects violence as a means of liberation, arguing that true freedom cannot be built on hatred. The novel ends with a call for moral regeneration — a freedom born of education, virtue, and inner strength.', icon: '🕊️' },
]

const quotes = [
  { quote: 'There is no tyranny more terrible than that which is exercised in the shadow of the law, under the pretext of justice.', author: 'José Rizal, El Filibusterismo' },
  { quote: "The seed of freedom cannot grow in soil watered with blood and tears alone. It must be nourished by reason and virtue.", author: 'Padre Florentino (symbolic)' },
]

export default function StoryChapters() {
  return (
    <section id="story" className="relative py-20 md:py-32">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-accent via-dark-academic to-dark-accent opacity-70" />
      <div className="section-container relative">
        <div className="text-center mb-16">
          <span className="text-gold-accent font-mono text-sm tracking-[0.3em] uppercase">The Narrative</span>
          <h2 className="section-title">The Story Unfolds</h2>
          <p className="section-subtitle mx-auto">A journey through the shadows of colonial Philippines — where every character carries a piece of the nation&apos;s soul.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {chapters.map((chapter, i) => <ChapterCard key={chapter.number} {...chapter} delay={i * 0.1} />)}
        </div>
        <div className="space-y-6 max-w-4xl mx-auto">
          {quotes.map((q, i) => <QuoteBlock key={i} {...q} />)}
        </div>
      </div>
    </section>
  )
}
