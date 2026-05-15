import './globals.css'

export const metadata = {
  title: 'El Filibusterismo: The Revolution of a Broken Hero',
  description: 'An immersive storytelling experience about Jose Rizal\'s novel "El Filibusterismo" - a tale of revolution, revenge, and redemption.',
  keywords: 'Jose Rizal, El Filibusterismo, Philippine Revolution, Filipino History',
  openGraph: { title: 'El Filibusterismo: The Revolution of a Broken Hero', description: 'Explore the revolutionary novel through an immersive web experience.', type: 'website', locale: 'en_PH' },
}
export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased overflow-x-hidden">{children}</body>
    </html>
  )
}
