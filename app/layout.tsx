import type { Metadata } from 'next'
import PortfolioShell from './components/PortfolioShell'
import './globals.css'

export const metadata: Metadata = {
  title: 'Rajendra Kumar | Portfolio',
  description:
    'Portfolio of Rajendra Kumar, a full-stack developer, creator, and editor building premium digital experiences.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <PortfolioShell>{children}</PortfolioShell>
      </body>
    </html>
  )
}
