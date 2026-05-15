'use client'

import Hero from '../components/Hero'
import Biography from '../components/Biography'
import StoryChapters from '../components/StoryChapters'
import Characters from '../components/Characters'
import Themes from '../components/Themes'
import HistoricalImpact from '../components/HistoricalImpact'
import Conclusion from '../components/Conclusion'
import Navigation from '../components/Navigation'
import MusicToggle from '../components/MusicToggle'

export default function Home() {
  return (
    <main className="relative min-h-screen bg-dark-academic overflow-hidden">
      <Navigation />
      <Hero />
      <Biography />
      <StoryChapters />
      <Characters />
      <Themes />
      <HistoricalImpact />
      <Conclusion />
      <MusicToggle />
    </main>
  )
}
