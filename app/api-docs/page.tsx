export const metadata = {
  title: 'API Documentation — Scrub',
  description: 'REST API documentation for the Scrub text redaction service.',
}

function CodeBlock({ code, lang = 'bash' }: { code: string; lang?: string }) {
  return (
    <pre
      style={{
        background: 'var(--background)',
        border: '1px solid var(--border)',
        borderRadius: '8px',
        padding: '20px',
        fontSize: '13px',
        lineHeight: 1.6,
        overflowX: 'auto',
        fontFamily:
          "'JetBrains Mono', 'Fira Code', 'Cascadia Code', ui-monospace, monospace",
        color: 'var(--foreground)',
        margin: '12px 0',
      }}
    >
      <code>{code}</code>
    </pre>
  )
}

function Section({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <section style={{ marginBottom: '56px' }}>
      <h2
        style={{
          fontSize: '20px',
          fontWeight: 700,
          letterSpacing: '-0.02em',
          marginBottom: '20px',
          paddingBottom: '12px',
          borderBottom: '1px solid var(--border)',
          color: 'var(--foreground)',
        }}
      >
        {title}
      </h2>
      {children}
    </section>
  )
}

function Param({
  name,
  type,
  required,
  desc,
}: {
  name: string
  type: string
  required?: boolean
  desc: string
}) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: '180px 1fr',
        gap: '16px',
        padding: '12px 0',
        borderBottom: '1px solid var(--border)',
        alignItems: 'start',
      }}
    >
      <div>
        <code
          style={{
            background: 'var(--surface-2)',
            color: 'var(--green)',
            padding: '2px 6px',
            borderRadius: '4px',
            fontSize: '13px',
            fontFamily:
              "'JetBrains Mono', 'Fira Code', ui-monospace, monospace",
          }}
        >
          {name}
        </code>
        <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
          <span
            style={{
              fontSize: '11px',
              color: 'var(--muted)',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '4px',
              padding: '1px 5px',
            }}
          >
            {type}
          </span>
          {required && (
            <span
              style={{
                fontSize: '11px',
                color: '#f87171',
                background: 'rgba(248,113,113,0.1)',
                border: '1px solid rgba(248,113,113,0.3)',
                borderRadius: '4px',
                padding: '1px 5px',
              }}
            >
              required
            </span>
          )}
        </div>
      </div>
      <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6, margin: 0 }}>
        {desc}
      </p>
    </div>
  )
}

const PATTERNS_TABLE = [
  ['EMAIL', 'Email addresses'],
  ['PHONE', 'US and international phone numbers'],
  ['IPV4', 'IPv4 addresses'],
  ['IPV6', 'IPv6 addresses'],
  ['CREDIT_CARD', 'Credit card numbers (Luhn validated)'],
  ['SSN', 'US Social Security Numbers (XXX-XX-XXXX)'],
  ['AWS_ACCESS_KEY', 'AWS access key IDs (AKIA...)'],
  ['AWS_SECRET_KEY', 'AWS secret access keys'],
  ['API_KEY', 'Generic API keys, bearer tokens'],
  ['URL_WITH_CREDS', 'URLs containing user:password credentials'],
  ['PRIVATE_KEY', 'PEM-encoded private keys'],
  ['JWT', 'JSON Web Tokens (eyJ...)'],
  ['DB_CONNECTION', 'Database connection strings'],
  ['SLACK_TOKEN', 'Slack bot/user tokens (xoxb-, xoxp-)'],
  ['GITHUB_TOKEN', 'GitHub personal access tokens (ghp_, gho_, ghs_)'],
  ['STRIPE_KEY', 'Stripe API keys (sk_live_, pk_live_)'],
]

export default function ApiDocsPage() {
  return (
    <main>
      {/* Header */}
      <section
        style={{
          padding: '56px 24px 40px',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              background: 'rgba(251,191,36,0.1)',
              border: '1px solid rgba(251,191,36,0.3)',
              borderRadius: '20px',
              padding: '4px 14px',
              fontSize: '12px',
              fontWeight: 600,
              color: '#fbbf24',
              marginBottom: '20px',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
            }}
          >
            Pro & Enterprise
          </div>
          <h1
            style={{
              fontSize: 'clamp(28px, 4vw, 40px)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              marginBottom: '12px',
            }}
          >
            Scrub API Reference
          </h1>
          <p style={{ fontSize: '16px', color: 'var(--muted)', lineHeight: 1.6, maxWidth: '560px' }}>
            Integrate Scrub into your pipelines, CI workflows, or data processing
            jobs. All endpoints accept and return JSON.
          </p>
          <div style={{ display: 'flex', gap: '12px', marginTop: '20px', flexWrap: 'wrap' }}>
            <span
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '6px',
                padding: '4px 12px',
                fontSize: '13px',
                fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                color: 'var(--green)',
              }}
            >
              Base URL: https://api.scrub.dev/v1
            </span>
            <span
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: '6px',
                padding: '4px 12px',
                fontSize: '13px',
                color: 'var(--muted)',
              }}
            >
              Version: v1
            </span>
          </div>
        </div>
      </section>

      {/* Docs content */}
      <div
        style={{
          maxWidth: '900px',
          margin: '0 auto',
          padding: '48px 24px 80px',
          display: 'grid',
          gridTemplateColumns: '200px 1fr',
          gap: '48px',
          alignItems: 'start',
        }}
      >
        {/* Sidebar nav */}
        <aside
          style={{
            position: 'sticky',
            top: '80px',
          }}
        >
          <nav>
            <p
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: 'var(--muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                marginBottom: '12px',
              }}
            >
              Contents
            </p>
            {[
              { href: '#authentication', label: 'Authentication' },
              { href: '#redact', label: 'POST /redact' },
              { href: '#redact-file', label: 'POST /redact/file' },
              { href: '#patterns', label: 'GET /patterns' },
              { href: '#pattern-types', label: 'Pattern Types' },
              { href: '#errors', label: 'Errors' },
              { href: '#rate-limits', label: 'Rate Limits' },
              { href: '#sdks', label: 'SDKs & Examples' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                style={{
                  display: 'block',
                  fontSize: '13px',
                  color: 'var(--muted)',
                  textDecoration: 'none',
                  padding: '5px 0',
                  borderLeft: '2px solid var(--border)',
                  paddingLeft: '12px',
                  transition: 'all 0.15s',
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </aside>

        {/* Main content */}
        <div>
          <Section title="Authentication">
            <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '16px' }}>
              All API requests require a Bearer token in the{' '}
              <code
                style={{
                  background: 'var(--surface-2)',
                  color: 'var(--green)',
                  padding: '1px 5px',
                  borderRadius: '4px',
                  fontFamily: 'monospace',
                  fontSize: '13px',
                }}
              >
                Authorization
              </code>{' '}
              header. You can generate API keys from your dashboard.
            </p>
            <CodeBlock
              code={`curl https://api.scrub.dev/v1/redact \\
  -H "Authorization: Bearer sk-scrub-your-api-key-here" \\
  -H "Content-Type: application/json" \\
  -d '{"text": "Contact alice@example.com at 555-867-5309"}'`}
            />
          </Section>

          <Section title="POST /redact">
            <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '16px' }}>
              Redact sensitive data from a text string. Returns the redacted text and
              a stats object summarizing what was found.
            </p>

            <h3
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--foreground)',
                marginTop: '24px',
                marginBottom: '8px',
              }}
            >
              Request body
            </h3>
            <Param name="text" type="string" required desc="The text to redact. Maximum 1MB." />
            <Param
              name="patterns"
              type="string[]"
              desc="Optional list of pattern types to enable. Defaults to all patterns. Use GET /patterns for valid values."
            />
            <Param
              name="custom_rules"
              type="object[]"
              desc="Array of {name, pattern, flags} objects for custom regex rules (Pro/Enterprise only)."
            />
            <Param
              name="label_format"
              type="string"
              desc="Label format string. Default: '[TYPE]'. Use '[REDACTED]' to hide type info, or '[REDACTED-TYPE]' for explicit labeling."
            />

            <h3
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--foreground)',
                marginTop: '24px',
                marginBottom: '8px',
              }}
            >
              Example request
            </h3>
            <CodeBlock
              code={`curl -X POST https://api.scrub.dev/v1/redact \\
  -H "Authorization: Bearer sk-scrub-your-api-key-here" \\
  -H "Content-Type: application/json" \\
  -d '{
    "text": "Deploy to 10.0.0.1, notify alice@corp.com. Key: AKIAIOSFODNN7EXAMPLE",
    "patterns": ["EMAIL", "IPV4", "AWS_ACCESS_KEY"]
  }'`}
            />

            <h3
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: 'var(--foreground)',
                marginTop: '24px',
                marginBottom: '8px',
              }}
            >
              Example response
            </h3>
            <CodeBlock
              code={`{
  "redacted": "Deploy to [IPV4], notify [EMAIL]. Key: [AWS_ACCESS_KEY]",
  "stats": {
    "EMAIL": 1,
    "IPV4": 1,
    "AWS_ACCESS_KEY": 1
  },
  "matches": [
    { "type": "IPV4",           "value": "10.0.0.1",             "start": 10, "end": 17 },
    { "type": "EMAIL",          "value": "alice@corp.com",        "start": 27, "end": 41 },
    { "type": "AWS_ACCESS_KEY", "value": "AKIAIOSFODNN7EXAMPLE", "start": 49, "end": 69 }
  ],
  "meta": {
    "chars_in": 70,
    "chars_out": 51,
    "processing_ms": 2
  }
}`}
            />
          </Section>

          <Section title="POST /redact/file">
            <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '16px' }}>
              Upload a file for bulk redaction. Supports plain text, CSV, JSON, and
              log files up to 50MB (Enterprise: 500MB).
            </p>
            <CodeBlock
              code={`curl -X POST https://api.scrub.dev/v1/redact/file \\
  -H "Authorization: Bearer sk-scrub-your-api-key-here" \\
  -F "file=@app.log" \\
  -F "patterns=EMAIL,IPV4,AWS_ACCESS_KEY"`}
            />
            <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6, marginTop: '12px' }}>
              Returns{' '}
              <code style={{ fontFamily: 'monospace', color: 'var(--green)' }}>
                Content-Type: text/plain
              </code>{' '}
              with the redacted file content, plus{' '}
              <code style={{ fontFamily: 'monospace', color: 'var(--green)' }}>
                X-Scrub-Stats
              </code>{' '}
              header containing JSON stats.
            </p>
          </Section>

          <Section title="GET /patterns">
            <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.7, marginBottom: '16px' }}>
              Returns the list of built-in pattern types with descriptions.
            </p>
            <CodeBlock
              code={`curl https://api.scrub.dev/v1/patterns \\
  -H "Authorization: Bearer sk-scrub-your-api-key-here"`}
            />
            <CodeBlock
              code={`{
  "patterns": [
    { "type": "EMAIL",          "description": "Email addresses" },
    { "type": "PHONE",          "description": "US and international phone numbers" },
    { "type": "AWS_ACCESS_KEY", "description": "AWS access key IDs (AKIA...)" },
    ...
  ]
}`}
            />
          </Section>

          <Section title="Pattern Types">
            <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6, marginBottom: '16px' }}>
              All built-in pattern types supported by Scrub:
            </p>
            <table
              style={{
                width: '100%',
                borderCollapse: 'collapse',
                fontSize: '13px',
              }}
            >
              <thead>
                <tr>
                  <th
                    style={{
                      textAlign: 'left',
                      padding: '8px 12px',
                      background: 'var(--surface)',
                      borderBottom: '1px solid var(--border)',
                      color: 'var(--muted)',
                      fontWeight: 600,
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                    }}
                  >
                    Type
                  </th>
                  <th
                    style={{
                      textAlign: 'left',
                      padding: '8px 12px',
                      background: 'var(--surface)',
                      borderBottom: '1px solid var(--border)',
                      color: 'var(--muted)',
                      fontWeight: 600,
                      fontSize: '11px',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                    }}
                  >
                    Description
                  </th>
                </tr>
              </thead>
              <tbody>
                {PATTERNS_TABLE.map(([type, desc], i) => (
                  <tr
                    key={type}
                    style={{
                      background: i % 2 === 0 ? 'transparent' : 'var(--surface)',
                    }}
                  >
                    <td
                      style={{
                        padding: '10px 12px',
                        borderBottom: '1px solid var(--border)',
                      }}
                    >
                      <code
                        style={{
                          color: 'var(--green)',
                          fontFamily: "'JetBrains Mono', ui-monospace, monospace",
                          fontSize: '12px',
                        }}
                      >
                        {type}
                      </code>
                    </td>
                    <td
                      style={{
                        padding: '10px 12px',
                        borderBottom: '1px solid var(--border)',
                        color: 'var(--muted)',
                      }}
                    >
                      {desc}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Section>

          <Section title="Errors">
            <p style={{ fontSize: '14px', color: 'var(--muted)', lineHeight: 1.6, marginBottom: '16px' }}>
              The API uses standard HTTP status codes. Errors return JSON with a{' '}
              <code style={{ fontFamily: 'monospace', color: 'var(--green)' }}>code</code> and{' '}
              <code style={{ fontFamily: 'monospace', color: 'var(--green)' }}>message</code>.
            </p>
            <CodeBlock
              code={`// 400 Bad Request
{ "code": "INVALID_PATTERN", "message": "Unknown pattern type: FOO" }

// 401 Unauthorized
{ "code": "INVALID_API_KEY", "message": "API key is invalid or expired" }

// 413 Payload Too Large
{ "code": "TEXT_TOO_LARGE", "message": "Text exceeds 1MB limit" }

// 429 Too Many Requests
{ "code": "RATE_LIMITED", "message": "Rate limit exceeded. Retry after 60s" }

// 500 Internal Server Error
{ "code": "INTERNAL_ERROR", "message": "An unexpected error occurred" }`}
            />
          </Section>

          <Section title="Rate Limits">
            <table
              style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}
            >
              <thead>
                <tr>
                  {['Plan', 'Requests/min', 'Requests/month', 'Max text size'].map(
                    (h) => (
                      <th
                        key={h}
                        style={{
                          textAlign: 'left',
                          padding: '10px 12px',
                          background: 'var(--surface)',
                          borderBottom: '1px solid var(--border)',
                          fontSize: '12px',
                          color: 'var(--muted)',
                          fontWeight: 600,
                          textTransform: 'uppercase',
                          letterSpacing: '0.06em',
                        }}
                      >
                        {h}
                      </th>
                    )
                  )}
                </tr>
              </thead>
              <tbody>
                {[
                  ['Pro', '60', '10,000', '1 MB'],
                  ['Enterprise', '600', 'Unlimited', '50 MB'],
                ].map(([plan, rpm, rpm2, size], i) => (
                  <tr key={plan} style={{ background: i % 2 === 0 ? 'transparent' : 'var(--surface)' }}>
                    {[plan, rpm, rpm2, size].map((cell, j) => (
                      <td
                        key={j}
                        style={{
                          padding: '10px 12px',
                          borderBottom: '1px solid var(--border)',
                          color: j === 0 ? 'var(--foreground)' : 'var(--muted)',
                          fontWeight: j === 0 ? 600 : 400,
                        }}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p style={{ fontSize: '13px', color: 'var(--muted)', marginTop: '12px' }}>
              Rate limit status is returned in{' '}
              <code style={{ fontFamily: 'monospace', color: 'var(--green)' }}>
                X-RateLimit-Remaining
              </code>{' '}
              and{' '}
              <code style={{ fontFamily: 'monospace', color: 'var(--green)' }}>
                X-RateLimit-Reset
              </code>{' '}
              headers on every response.
            </p>
          </Section>

          <Section title="SDKs & Examples">
            <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '8px' }}>
              Node.js
            </h3>
            <CodeBlock
              code={`import { ScrubClient } from '@scrub/node'

const client = new ScrubClient({ apiKey: process.env.SCRUB_API_KEY })

const result = await client.redact({
  text: logOutput,
  patterns: ['EMAIL', 'AWS_ACCESS_KEY', 'JWT'],
})

console.log(result.redacted)
console.log(result.stats) // { EMAIL: 2, AWS_ACCESS_KEY: 1 }`}
            />

            <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '8px', marginTop: '24px' }}>
              Python
            </h3>
            <CodeBlock
              code={`from scrub import ScrubClient

client = ScrubClient(api_key=os.environ["SCRUB_API_KEY"])

result = client.redact(
    text=log_output,
    patterns=["EMAIL", "AWS_ACCESS_KEY", "JWT"],
)

print(result.redacted)
print(result.stats)  # {'EMAIL': 2, 'AWS_ACCESS_KEY': 1}`}
            />

            <h3 style={{ fontSize: '15px', fontWeight: 600, marginBottom: '8px', marginTop: '24px' }}>
              GitHub Actions
            </h3>
            <CodeBlock
              code={`- name: Scrub logs before upload
  run: |
    curl -X POST https://api.scrub.dev/v1/redact/file \\
      -H "Authorization: Bearer \${{ secrets.SCRUB_API_KEY }}" \\
      -F "file=@build.log" \\
      > build-redacted.log

- name: Upload artifact
  uses: actions/upload-artifact@v4
  with:
    name: build-log
    path: build-redacted.log`}
            />
          </Section>
        </div>
      </div>
    </main>
  )
}
