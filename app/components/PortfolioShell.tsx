'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/experience', label: 'Experience' },
  { href: '/skills', label: 'Skills' },
  { href: '/achievements', label: 'Achievements' },
  { href: '/contact', label: 'Contact' },
]

function isActivePath(href: string, pathname: string) {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export default function PortfolioShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="page-shell">
      <div className="background-grid" aria-hidden="true" />
      <span className="orb orb-one" aria-hidden="true" />
      <span className="orb orb-two" aria-hidden="true" />
      <span className="orb orb-three" aria-hidden="true" />

      <header className="topbar">
        <div className="container nav-wrap">
          <Link href="/" className="brand" aria-label="Rajendra Kumar home">
            <span className="brand-mark">RK</span>
            <span className="brand-copy">
              <span className="eyebrow">Portfolio</span>
              <strong>Rajendra Kumar</strong>
            </span>
          </Link>

          <nav className="main-nav" aria-label="Main navigation">
            {navItems.map((item) => {
              const active = isActivePath(item.href, pathname)

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={active ? 'nav-link active' : 'nav-link'}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <Link href="/contact" className="nav-cta">
            Let&apos;s Talk
          </Link>
        </div>
      </header>

      <main className="page-content">{children}</main>

      <footer className="site-footer">
        <div className="container footer-wrap">
          <p>© {new Date().getFullYear()} Rajendra Kumar — Developer • Editor • Creator</p>
          <div className="footer-links">
            <Link href="/projects">Projects</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}
