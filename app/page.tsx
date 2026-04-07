import RedactorTool from '@/components/RedactorTool'

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section
        style={{
          borderBottom: '1px solid var(--border)',
          padding: '64px 24px 48px',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '720px', margin: '0 auto' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'var(--green-glow)',
              border: '1px solid rgba(34,197,94,0.3)',
              borderRadius: '20px',
              padding: '4px 14px',
              fontSize: '12px',
              fontWeight: 600,
              color: 'var(--green)',
              marginBottom: '24px',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                background: 'var(--green)',
                display: 'inline-block',
              }}
              className="animate-pulse-green"
            />
            100% client-side — nothing leaves your browser
          </div>

          <h1
            style={{
              fontSize: 'clamp(32px, 5vw, 52px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              lineHeight: 1.1,
              marginBottom: '16px',
              color: 'var(--foreground)',
            }}
          >
            Redact sensitive data
            <br />
            <span style={{ color: 'var(--green)' }}>instantly.</span>
          </h1>

          <p
            style={{
              fontSize: '18px',
              color: 'var(--muted)',
              lineHeight: 1.6,
              maxWidth: '520px',
              margin: '0 auto',
            }}
          >
            Paste logs, configs, support tickets, or any text. Scrub detects and
            redacts emails, API keys, credit cards, tokens, and more in real time.
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '24px',
              marginTop: '32px',
              flexWrap: 'wrap',
            }}
          >
            {[
              '16 pattern types',
              'No server. No tracking.',
              'Open source',
              'Free forever',
            ].map((item) => (
              <span
                key={item}
                style={{
                  fontSize: '13px',
                  color: 'var(--muted)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <span style={{ color: 'var(--green)' }}>✓</span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Redactor tool */}
      <section
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '40px 24px 80px',
        }}
      >
        <RedactorTool />
      </section>

      {/* Features */}
      <section
        style={{
          borderTop: '1px solid var(--border)',
          background: 'var(--surface)',
          padding: '64px 24px',
        }}
      >
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
          <h2
            style={{
              fontSize: '28px',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              textAlign: 'center',
              marginBottom: '48px',
            }}
          >
            Built for developers, ops teams & security engineers
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '20px',
            }}
          >
            {[
              {
                title: 'Real-time detection',
                desc: 'Redaction happens as you type. No submit button, no waiting. Powered by a hand-tuned regex engine with Luhn validation for credit cards.',
                icon: '⚡',
              },
              {
                title: 'Privacy by design',
                desc: 'Zero network requests. All processing runs in your browser. Your sensitive data never touches a server — ever.',
                icon: '🔒',
              },
              {
                title: '16 pattern types',
                desc: 'Covers AWS keys, JWTs, API tokens, SSNs, credit cards, IPs, database connection strings, GitHub/Slack/Stripe tokens, and more.',
                icon: '🎯',
              },
              {
                title: 'Color-coded output',
                desc: 'Each detected type gets its own color. Hover over a redacted tag to see the original value for verification.',
                icon: '🎨',
              },
              {
                title: 'Share safely',
                desc: 'Copy the redacted output with one click. Safe to paste into Slack, Jira, or your bug tracker.',
                icon: '📋',
              },
              {
                title: 'API access (Pro)',
                desc: 'Integrate Scrub into your CI pipeline, log processor, or data pipeline. Full REST API with bulk processing support.',
                icon: '🔌',
              },
            ].map((f) => (
              <div
                key={f.title}
                style={{
                  background: 'var(--background)',
                  border: '1px solid var(--border)',
                  borderRadius: '12px',
                  padding: '24px',
                }}
              >
                <div style={{ fontSize: '24px', marginBottom: '12px' }}>{f.icon}</div>
                <h3
                  style={{
                    fontSize: '16px',
                    fontWeight: 600,
                    marginBottom: '8px',
                    color: 'var(--foreground)',
                  }}
                >
                  {f.title}
                </h3>
                <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6 }}>
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
