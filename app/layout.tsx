import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Fitness Habit Streak Visualizer',
  description: 'Visualize workout streaks and habit patterns beautifully'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="765a4c98-b2b7-4cf4-af33-936b720196fb"></script>
      </head>
      <body>{children}</body>
    </html>
  )
}
