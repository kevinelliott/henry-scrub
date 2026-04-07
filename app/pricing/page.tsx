import Link from 'next/link'

export const metadata = {
  title: 'Pricing — Scrub',
  description: 'Simple, transparent pricing for Scrub text redactor.',
}

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    tagline: 'Perfect for individuals',
    cta: 'Start redacting',
    ctaHref: '/',
    highlight: false,
    features: [
      'Unlimited pastes (client-side)',
      '16 built-in detection patterns',
      'Real-time redaction',
      'Copy redacted output',
      'Color-coded highlights',
      'No account required',
    ],
    missing: ['Custom rules', 'Bulk file upload', 'API access', 'Team sharing'],
  },
  {
    name: 'Pro',
    price: '$7',
    period: 'per month',
    tagline: 'For power users & small teams',
    cta: 'Start free trial',
    ctaHref: '#',
    highlight: true,
    features: [
      'Everything in Free',
      'Custom regex rules',
      'Bulk file upload (CSV, JSON, logs)',
      'Full REST API access',
      '10,000 API requests/month',
      'Custom redaction labels',
      'Export audit log',
      'Priority support',
    ],
    missing: ['SSO / SAML', 'Dedicated infrastructure', 'SLA'],
  },
  {
    name: 'Enterprise',
    price: '$29',
    period: 'per month',
    tagline: 'For teams with compliance needs',
    cta: 'Contact sales',
    ctaHref: 'mailto:hello@scrub.dev',
    highlight: false,
    features: [
      'Everything in Pro',
      'Unlimited API requests',
      'SSO / SAML login',
      'Dedicated infrastructure',
      'Team management & roles',
      'Advanced pattern library',
      'Compliance mode (PCI, HIPAA, SOC2)',
      '99.9% uptime SLA',
      'Dedicated Slack channel',
    ],
    missing: [],
  },
]

export default function PricingPage() {
  return (
    <main>
      {/* Hero */}
      <section
        style={{
          padding: '64px 24px 48px',
          textAlign: 'center',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <h1
            style={{
              fontSize: 'clamp(28px, 4vw, 44px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              marginBottom: '16px',
            }}
          >
            Simple, transparent pricing
          </h1>
          <p style={{ fontSize: '18px', color: 'var(--muted)', lineHeight: 1.6 }}>
            The core redactor is free forever. Upgrade for API access, custom rules,
            and team features.
          </p>
        </div>
      </section>

      {/* Plans */}
      <section
        style={{
          maxWidth: '1100px',
          margin: '0 auto',
          padding: '56px 24px 80px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px',
            alignItems: 'start',
          }}
        >
          {plans.map((plan) => (
            <div
              key={plan.name}
              style={{
                background: plan.highlight ? 'var(--surface-2)' : 'var(--surface)',
                border: plan.highlight
                  ? '2px solid rgba(34,197,94,0.5)'
                  : '1px solid var(--border)',
                borderRadius: '16px',
                padding: '32px',
                position: 'relative',
              }}
            >
              {plan.highlight && (
                <div
                  style={{
                    position: 'absolute',
                    top: '-13px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: 'var(--green)',
                    color: '#000',
                    fontSize: '11px',
                    fontWeight: 700,
                    padding: '4px 16px',
                    borderRadius: '20px',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Most popular
                </div>
              )}

              <div style={{ marginBottom: '24px' }}>
                <p
                  style={{
                    fontSize: '13px',
                    fontWeight: 600,
                    color: plan.highlight ? 'var(--green)' : 'var(--muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '8px',
                  }}
                >
                  {plan.name}
                </p>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                  <span
                    style={{
                      fontSize: '44px',
                      fontWeight: 800,
                      letterSpacing: '-0.03em',
                    }}
                  >
                    {plan.price}
                  </span>
                  <span style={{ fontSize: '14px', color: 'var(--muted)' }}>
                    {plan.period}
                  </span>
                </div>
                <p style={{ fontSize: '14px', color: 'var(--muted)', marginTop: '8px' }}>
                  {plan.tagline}
                </p>
              </div>

              <Link
                href={plan.ctaHref}
                style={{
                  display: 'block',
                  textAlign: 'center',
                  padding: '12px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  fontWeight: 600,
                  textDecoration: 'none',
                  marginBottom: '28px',
                  background: plan.highlight ? 'var(--green)' : 'transparent',
                  color: plan.highlight ? '#000' : 'var(--green)',
                  border: plan.highlight
                    ? 'none'
                    : '1px solid rgba(34,197,94,0.4)',
                  transition: 'opacity 0.15s',
                }}
              >
                {plan.cta}
              </Link>

              <div>
                <p
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--muted)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    marginBottom: '12px',
                  }}
                >
                  Includes
                </p>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        padding: '6px 0',
                        fontSize: '14px',
                        color: 'var(--foreground)',
                        borderBottom: '1px solid var(--border)',
                      }}
                    >
                      <span style={{ color: 'var(--green)', flexShrink: 0, marginTop: '1px' }}>✓</span>
                      {f}
                    </li>
                  ))}
                  {plan.missing.map((f) => (
                    <li
                      key={f}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '8px',
                        padding: '6px 0',
                        fontSize: '14px',
                        color: 'var(--muted)',
                        borderBottom: '1px solid var(--border)',
                        textDecoration: 'line-through',
                        opacity: 0.5,
                      }}
                    >
                      <span style={{ flexShrink: 0, marginTop: '1px' }}>–</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div style={{ marginTop: '72px', maxWidth: '680px', margin: '72px auto 0' }}>
          <h2
            style={{
              fontSize: '24px',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              marginBottom: '32px',
              textAlign: 'center',
            }}
          >
            Frequently asked questions
          </h2>
          {[
            {
              q: 'Is the free tier really free forever?',
              a: 'Yes. The core paste-and-redact tool runs entirely in your browser and costs us nothing to serve. It will always be free.',
            },
            {
              q: 'Does Scrub send my data anywhere?',
              a: "Never. All pattern matching happens in your browser using JavaScript. Nothing is transmitted to our servers — we don't even have logs of what you redacted.",
            },
            {
              q: 'What does the API access in Pro look like?',
              a: 'You get a REST endpoint: POST /v1/redact with your text. Returns JSON with the redacted string and a stats object. Full docs on the API Docs page.',
            },
            {
              q: 'Can I add my own patterns?',
              a: "Pro and Enterprise users can add custom regex rules with named groups. Enterprise users get access to our extended pattern library including industry-specific PII types.",
            },
            {
              q: 'Do you offer annual billing?',
              a: 'Yes — annual billing saves 20%. Contact us at hello@scrub.dev to set it up.',
            },
          ].map((item) => (
            <div
              key={item.q}
              style={{
                padding: '20px 0',
                borderBottom: '1px solid var(--border)',
              }}
            >
              <h3
                style={{
                  fontSize: '15px',
                  fontWeight: 600,
                  marginBottom: '8px',
                  color: 'var(--foreground)',
                }}
              >
                {item.q}
              </h3>
              <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6 }}>
                {item.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
