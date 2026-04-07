'use client'

import { useState, useCallback, useRef } from 'react'
import { redact, SAMPLE_TEXT, type RedactionResult, type PatternType } from '@/lib/redactor'

const TYPE_LABELS: Record<PatternType, string> = {
  EMAIL: 'Email',
  PHONE: 'Phone',
  IPV4: 'IPv4',
  IPV6: 'IPv6',
  CREDIT_CARD: 'Credit Card',
  SSN: 'SSN',
  AWS_ACCESS_KEY: 'AWS Key',
  AWS_SECRET_KEY: 'AWS Secret',
  API_KEY: 'API Key',
  URL_WITH_CREDS: 'URL w/ Creds',
  PRIVATE_KEY: 'Private Key',
  JWT: 'JWT Token',
  DB_CONNECTION: 'DB String',
  SLACK_TOKEN: 'Slack Token',
  GITHUB_TOKEN: 'GitHub Token',
  STRIPE_KEY: 'Stripe Key',
}

const TYPE_COLORS: Record<PatternType, string> = {
  EMAIL: '#60a5fa',
  PHONE: '#a78bfa',
  IPV4: '#fb923c',
  IPV6: '#f97316',
  CREDIT_CARD: '#f43f5e',
  SSN: '#fb7185',
  AWS_ACCESS_KEY: '#facc15',
  AWS_SECRET_KEY: '#eab308',
  API_KEY: '#34d399',
  URL_WITH_CREDS: '#f87171',
  PRIVATE_KEY: '#c084fc',
  JWT: '#38bdf8',
  DB_CONNECTION: '#e879f9',
  SLACK_TOKEN: '#818cf8',
  GITHUB_TOKEN: '#94a3b8',
  STRIPE_KEY: '#22c55e',
}

function buildHighlightedOutput(text: string, result: RedactionResult): React.ReactNode[] {
  const nodes: React.ReactNode[] = []
  let pos = 0
  for (const match of result.matches) {
    if (match.start > pos) {
      nodes.push(text.slice(pos, match.start))
    }
    const color = TYPE_COLORS[match.type]
    nodes.push(
      <span
        key={`${match.type}-${match.start}`}
        style={{
          background: `${color}22`,
          color: color,
          border: `1px solid ${color}55`,
          borderRadius: '3px',
          padding: '0 3px',
          fontSize: '0.85em',
          fontWeight: 600,
          whiteSpace: 'nowrap',
          cursor: 'default',
        }}
        title={`Original: ${match.value}`}
      >
        [{match.type}]
      </span>
    )
    pos = match.end
  }
  if (pos < text.length) {
    nodes.push(text.slice(pos))
  }
  return nodes
}

export default function RedactorTool() {
  const [input, setInput] = useState('')
  const [result, setResult] = useState<RedactionResult | null>(null)
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleChange = useCallback((text: string) => {
    setInput(text)
    if (!text.trim()) {
      setResult(null)
      return
    }
    if (timeoutRef.current) clearTimeout(timeoutRef.current)
    timeoutRef.current = setTimeout(() => {
      setResult(redact(text))
    }, 80)
  }, [])

  const loadSample = () => {
    handleChange(SAMPLE_TEXT)
  }

  const handleCopy = async () => {
    if (!result) return
    await navigator.clipboard.writeText(result.redacted)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const totalFound = result ? Object.values(result.stats).reduce((a, b) => a + b, 0) : 0
  const statsEntries = result ? Object.entries(result.stats) : []

  return (
    <div>
      {/* Stats bar */}
      {result && totalFound > 0 && (
        <div
          style={{
            background: 'var(--surface)',
            border: '1px solid var(--border)',
            borderRadius: '10px',
            padding: '12px 16px',
            marginBottom: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              fontSize: '13px',
              color: 'var(--green)',
              fontWeight: 600,
              marginRight: '4px',
            }}
          >
            {totalFound} item{totalFound !== 1 ? 's' : ''} redacted
          </span>
          {statsEntries.map(([type, count]) => {
            const t = type as PatternType
            const color = TYPE_COLORS[t] || '#22c55e'
            return (
              <span
                key={type}
                style={{
                  background: `${color}18`,
                  color: color,
                  border: `1px solid ${color}44`,
                  borderRadius: '20px',
                  padding: '2px 10px',
                  fontSize: '12px',
                  fontWeight: 500,
                }}
              >
                {count} {TYPE_LABELS[t] || type}
              </span>
            )
          })}
        </div>
      )}

      {/* Editor area */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '16px',
        }}
      >
        {/* Input */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Input
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              {input && (
                <button
                  onClick={() => handleChange('')}
                  style={{
                    fontSize: '12px',
                    color: 'var(--muted)',
                    background: 'none',
                    border: '1px solid var(--border)',
                    borderRadius: '5px',
                    padding: '3px 10px',
                    cursor: 'pointer',
                  }}
                >
                  Clear
                </button>
              )}
              <button
                onClick={loadSample}
                style={{
                  fontSize: '12px',
                  color: 'var(--green)',
                  background: 'var(--green-glow)',
                  border: '1px solid rgba(34,197,94,0.3)',
                  borderRadius: '5px',
                  padding: '3px 10px',
                  cursor: 'pointer',
                  fontWeight: 500,
                }}
              >
                Load sample
              </button>
            </div>
          </div>
          <textarea
            value={input}
            onChange={(e) => handleChange(e.target.value)}
            placeholder="Paste logs, configs, support tickets, or any text containing sensitive data..."
            style={{
              width: '100%',
              height: '420px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              padding: '16px',
              color: 'var(--foreground)',
              fontSize: '13px',
              lineHeight: '1.6',
              outline: 'none',
              transition: 'border-color 0.15s',
            }}
            onFocus={(e) => {
              e.target.style.borderColor = 'rgba(34,197,94,0.5)'
            }}
            onBlur={(e) => {
              e.target.style.borderColor = 'var(--border)'
            }}
          />
        </div>

        {/* Output */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <span
              style={{
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--muted)',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              Redacted output
            </span>
            {result && totalFound > 0 && (
              <button
                onClick={handleCopy}
                style={{
                  fontSize: '12px',
                  color: copied ? '#000' : 'var(--green)',
                  background: copied ? 'var(--green)' : 'var(--green-glow)',
                  border: '1px solid rgba(34,197,94,0.3)',
                  borderRadius: '5px',
                  padding: '3px 10px',
                  cursor: 'pointer',
                  fontWeight: 500,
                  transition: 'all 0.15s',
                }}
              >
                {copied ? 'Copied!' : 'Copy redacted'}
              </button>
            )}
          </div>
          <div
            style={{
              width: '100%',
              height: '420px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: '10px',
              padding: '16px',
              fontSize: '13px',
              lineHeight: '1.6',
              overflowY: 'auto',
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-all',
              fontFamily:
                "'JetBrains Mono', 'Fira Code', 'Cascadia Code', ui-monospace, monospace",
            }}
          >
            {!input && (
              <span style={{ color: 'var(--muted)', fontSize: '13px' }}>
                Redacted output will appear here...
              </span>
            )}
            {input && result && buildHighlightedOutput(input, result)}
            {input && !result && (
              <span style={{ color: 'var(--muted)' }}>{input}</span>
            )}
          </div>
        </div>
      </div>

      {/* Pattern legend */}
      <div
        style={{
          marginTop: '24px',
          padding: '16px',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: '10px',
        }}
      >
        <p
          style={{
            fontSize: '11px',
            fontWeight: 600,
            color: 'var(--muted)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '12px',
          }}
        >
          Detected patterns
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
          {(Object.entries(TYPE_LABELS) as [PatternType, string][]).map(([type, label]) => {
            const color = TYPE_COLORS[type]
            const count = result?.stats[type] || 0
            return (
              <span
                key={type}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                  padding: '3px 10px',
                  borderRadius: '20px',
                  fontSize: '12px',
                  background: count > 0 ? `${color}18` : 'var(--surface-2)',
                  border: `1px solid ${count > 0 ? `${color}44` : 'var(--border)'}`,
                  color: count > 0 ? color : 'var(--muted)',
                  fontWeight: count > 0 ? 600 : 400,
                  transition: 'all 0.2s',
                }}
              >
                {count > 0 && (
                  <span
                    style={{
                      width: '6px',
                      height: '6px',
                      borderRadius: '50%',
                      background: color,
                      display: 'inline-block',
                      flexShrink: 0,
                    }}
                  />
                )}
                {label}
                {count > 0 && ` (${count})`}
              </span>
            )
          })}
        </div>
      </div>
    </div>
  )
}
