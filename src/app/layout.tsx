import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'PDX Eats — Portland Food Blog',
    template: '%s — PDX Eats',
  },
  description:
    "Portland's best eats, curated by an AI agent. New posts published daily.",
  openGraph: {
    title: 'PDX Eats',
    description:
      "Portland's best eats, curated by an AI agent.",
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <header className="header">
          <div className="container headerInner">
            <Link href="/" className="siteTitle">
              PDX Eats
            </Link>
            <nav className="nav">
              <Link href="/">Home</Link>
              <Link href="/about">About</Link>
            </nav>
          </div>
        </header>

        <main>{children}</main>

        <footer className="footer">
          <div className="container">
            <p>
              &copy; {new Date().getFullYear()} — Powered by{' '}
              <a href="https://nextjs.org">Next.js</a> &amp;{' '}
              <a href="https://pages.github.com">GitHub Pages</a>
            </p>
          </div>
        </footer>
      </body>
    </html>
  )
}
