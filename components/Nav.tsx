'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Nav() {
  const pathname = usePathname()

  const links = [
    { href: '/', label: 'Redactor' },
    { href: '/pricing', label: 'Pricing' },
    { href: '/api-docs', label: 'API Docs' },
  ]

  return (
    <nav
      style={{
        background: 'var(--surface)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 24px',
          height: '56px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        {/* Logo */}
        <Link
          href="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            textDecoration: 'none',
          }}
        >
          <span
            style={{
              width: '28px',
              height: '28px',
              background: 'var(--green)',
              borderRadius: '6px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '14px',
              fontWeight: 800,
              color: '#000',
            }}
          >
            S
          </span>
          <span
            style={{
              fontWeight: 700,
              fontSize: '18px',
              color: 'var(--foreground)',
              letterSpacing: '-0.02em',
            }}
          >
            scrub
          </span>
        </Link>

        {/* Links */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          {links.map((link) => {
            const active = pathname === link.href
            return (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  padding: '6px 14px',
                  borderRadius: '6px',
                  fontSize: '14px',
                  fontWeight: 500,
                  textDecoration: 'none',
                  color: active ? 'var(--green)' : 'var(--muted)',
                  background: active ? 'var(--green-glow)' : 'transparent',
                  transition: 'all 0.15s',
                }}
              >
                {link.label}
              </Link>
            )
          })}

          <a
            href="https://github.com/kevinelliott/henry-scrub"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              marginLeft: '8px',
              padding: '6px 14px',
              borderRadius: '6px',
              fontSize: '14px',
              fontWeight: 500,
              textDecoration: 'none',
              color: 'var(--muted)',
              border: '1px solid var(--border)',
              transition: 'all 0.15s',
            }}
          >
            GitHub
          </a>
        </div>
      </div>
    </nav>
  )
}
