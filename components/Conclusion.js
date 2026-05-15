'use client'

import { motion } from 'framer-motion'
import { FadeInSection } from './UI'

export default function Conclusion() {
  return (
    <section id="conclusion" className="relative min-h-screen flex items-center justify-center py-20">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-b from-dark-academic via-dark-accent to-dark-academic" />
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full bg-repeat" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23C9A84C' fill-opacity='0.1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }} />
        </div>
      </div>
      <div className="section-container relative z-10 text-center">
        <FadeInSection>
          <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="text-6xl md:text-8xl mb-8">🇵🇭</motion.div>
        </FadeInSection>
        <FadeInSection delay={0.2}>
          <h2 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-parchment mb-8 leading-tight">
            The Revolution<br /><span className="gold-gradient">Continues Within Us</span>
          </h2>
        </FadeInSection>
        <FadeInSection delay={0.4}>
          <p className="text-parchment/70 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-12">
            El Filibusterismo is not merely a story about the past — it is a mirror held up to the present. The oppression Rizal fought against takes different forms today: ignorance, apathy, corruption, and the forgetting of history. The revolution he wrote about is not over. It lives on in every Filipino who chooses knowledge over ignorance, courage over comfort, and country over self.
          </p>
        </FadeInSection>
        <FadeInSection delay={0.6}>
          <div className="max-w-2xl mx-auto mb-12">
            <div className="border-t border-gold-accent/20 pt-8">
              <p className="font-serif text-xl md:text-2xl italic text-parchment/80 leading-relaxed mb-6">
                &ldquo;The glory of saving a country is not in dying for it, but in living for it — in working for its redemption through reason, justice, and love.&rdquo;
              </p>
              <p className="text-gold-accent font-medium">— Inspired by José Rizal</p>
            </div>
          </div>
        </FadeInSection>
        <FadeInSection delay={0.8}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              href="https://joserizal.com/works/el-filibusterismo-analysis/"
              target="_blank" rel="noopener noreferrer"
              className="px-8 py-4 bg-gold-accent text-dark-academic font-semibold rounded-xl hover:bg-gold-accent/90 transition-all duration-300 text-sm md:text-base uppercase tracking-wider"
            >
              Read Full Analysis
            </motion.a>
            <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="px-8 py-4 border border-gold-accent/50 text-gold-accent font-semibold rounded-xl hover:bg-gold-accent/10 transition-all duration-300 text-sm md:text-base uppercase tracking-wider"
            >
              Return to Beginning
            </motion.button>
          </div>
        </FadeInSection>
        <FadeInSection delay={1}>
          <div className="mt-16 pt-8 border-t border-gold-accent/10">
            <p className="text-parchment/40 text-sm font-mono tracking-wider">&quot;Ang hindi magmahal sa kanyang wika ay higit pa sa hayop at malansang isda.&quot;</p>
            <p className="text-parchment/30 text-xs mt-2">— José Rizal | El Filibusterismo &amp; Noli Me Tangere</p>
            <p className="text-parchment/20 text-xs mt-6">Created with ❤️ for the Filipino spirit | {new Date().getFullYear()}</p>
          </div>
        </FadeInSection>
      </div>
    </section>
  )
}
