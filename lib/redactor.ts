export type PatternType =
  | 'EMAIL'
  | 'PHONE'
  | 'IPV4'
  | 'IPV6'
  | 'CREDIT_CARD'
  | 'SSN'
  | 'AWS_ACCESS_KEY'
  | 'AWS_SECRET_KEY'
  | 'API_KEY'
  | 'URL_WITH_CREDS'
  | 'PRIVATE_KEY'
  | 'JWT'
  | 'DB_CONNECTION'
  | 'SLACK_TOKEN'
  | 'GITHUB_TOKEN'
  | 'STRIPE_KEY'

export interface DetectionResult {
  type: PatternType
  value: string
  start: number
  end: number
}

export interface RedactionStats {
  [key: string]: number
}

export interface RedactionResult {
  redacted: string
  stats: RedactionStats
  matches: DetectionResult[]
}

// Luhn algorithm for credit card validation
function luhn(num: string): boolean {
  const digits = num.replace(/\D/g, '')
  let sum = 0
  let alt = false
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = parseInt(digits[i], 10)
    if (alt) {
      n *= 2
      if (n > 9) n -= 9
    }
    sum += n
    alt = !alt
  }
  return sum % 10 === 0
}

interface PatternDef {
  type: PatternType
  pattern: RegExp
  validate?: (match: string) => boolean
}

const PATTERNS: PatternDef[] = [
  // Private keys (multiline) — must come before generic API key patterns
  {
    type: 'PRIVATE_KEY',
    pattern: /-----BEGIN (?:RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----[\s\S]*?-----END (?:RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----/g,
  },
  // JWT tokens
  {
    type: 'JWT',
    pattern: /eyJ[A-Za-z0-9_-]{10,}\.eyJ[A-Za-z0-9_-]{10,}\.[A-Za-z0-9_-]{10,}/g,
  },
  // Database connection strings
  {
    type: 'DB_CONNECTION',
    pattern: /(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|redis|amqp|mssql):\/\/[^\s"']+/gi,
  },
  // URLs with credentials
  {
    type: 'URL_WITH_CREDS',
    pattern: /https?:\/\/[^:@\s"']+:[^@\s"']+@[^\s"']+/gi,
  },
  // AWS access keys
  {
    type: 'AWS_ACCESS_KEY',
    pattern: /\bAKIA[0-9A-Z]{16}\b/g,
  },
  // AWS secret keys
  {
    type: 'AWS_SECRET_KEY',
    pattern: /(?:aws_secret_access_key|aws_secret_key|secret_access_key)\s*[=:]\s*["']?([A-Za-z0-9/+]{40})["']?/gi,
  },
  // Slack tokens
  {
    type: 'SLACK_TOKEN',
    pattern: /xox[bporas]-[0-9A-Za-z-]{10,}/g,
  },
  // GitHub tokens
  {
    type: 'GITHUB_TOKEN',
    pattern: /gh[pos]_[A-Za-z0-9]{36,}/g,
  },
  // Stripe keys
  {
    type: 'STRIPE_KEY',
    pattern: /(?:sk|pk)_(?:live|test)_[A-Za-z0-9\-]{20,}/g,
  },
  // Generic API keys: sk-*, bearer tokens, api_key= patterns
  {
    type: 'API_KEY',
    pattern: /(?:api[_-]?key|apikey|api[_-]?secret|access[_-]?token|auth[_-]?token|bearer)\s*[=:]\s*["']?([A-Za-z0-9_\-./+]{16,})["']?/gi,
  },
  {
    type: 'API_KEY',
    pattern: /\bsk-[A-Za-z0-9]{32,}\b/g,
  },
  // Credit card numbers (with Luhn validation)
  {
    type: 'CREDIT_CARD',
    pattern: /\b(?:4[0-9]{12}(?:[0-9]{3})?|5[1-5][0-9]{14}|3[47][0-9]{13}|6(?:011|5[0-9]{2})[0-9]{12}|(?:4[0-9]{3}|5[0-9]{3}|3[47][0-9]{2}|6011|65[0-9]{2})[- ]?[0-9]{4}[- ]?[0-9]{4}[- ]?[0-9]{4})\b/g,
    validate: (m) => luhn(m),
  },
  // SSN
  {
    type: 'SSN',
    pattern: /\b(?!000|666|9\d{2})\d{3}[-]\d{2}[-]\d{4}\b/g,
  },
  // IPv6
  {
    type: 'IPV6',
    pattern: /\b(?:[0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}\b|\b(?:[0-9a-fA-F]{1,4}:){1,7}:\b|\b:(?::[0-9a-fA-F]{1,4}){1,7}\b|\b::(?:[fF]{4}(?::0{1,4})?:)?(?:25[0-5]|2[0-4]\d|[01]?\d\d?)(?:\.(?:25[0-5]|2[0-4]\d|[01]?\d\d?)){3}\b/g,
  },
  // IPv4
  {
    type: 'IPV4',
    pattern: /\b(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\b/g,
  },
  // Email
  {
    type: 'EMAIL',
    pattern: /\b[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}\b/g,
  },
  // Phone numbers (US + international)
  {
    type: 'PHONE',
    pattern: /(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}(?!\d)/g,
  },
]

export function redact(text: string): RedactionResult {
  if (!text) return { redacted: '', stats: {}, matches: [] }

  const allMatches: DetectionResult[] = []

  for (const def of PATTERNS) {
    const re = new RegExp(def.pattern.source, def.pattern.flags)
    let m: RegExpExecArray | null
    while ((m = re.exec(text)) !== null) {
      const value = m[0]
      if (def.validate && !def.validate(value)) continue
      allMatches.push({
        type: def.type,
        value,
        start: m.index,
        end: m.index + value.length,
      })
    }
  }

  // Sort by start position, then by match length (longer wins) for overlap resolution
  allMatches.sort((a, b) => a.start - b.start || b.end - b.start - (a.end - a.start))

  // Remove overlapping matches (keep earliest/longest)
  const filtered: DetectionResult[] = []
  let cursor = 0
  for (const match of allMatches) {
    if (match.start >= cursor) {
      filtered.push(match)
      cursor = match.end
    }
  }

  // Build redacted string
  let redacted = ''
  let pos = 0
  for (const match of filtered) {
    redacted += text.slice(pos, match.start)
    redacted += `[${match.type}]`
    pos = match.end
  }
  redacted += text.slice(pos)

  // Build stats
  const stats: RedactionStats = {}
  for (const match of filtered) {
    stats[match.type] = (stats[match.type] || 0) + 1
  }

  return { redacted, stats, matches: filtered }
}

export const SAMPLE_TEXT = `# Production Server Config - DO NOT SHARE
# Exported: 2024-01-15T09:32:11Z

[database]
host = db.internal.example.com
port = 5432
connection = postgres://admin:s3cr3tP@ssw0rd!@db.prod.example.com:5432/appdb
replica = postgres://readonly:R3adOnly99!@replica.prod.example.com:5432/appdb

[aws]
aws_access_key_id = AKIAIOSFODNN7EXAMPLE
aws_secret_access_key = wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY
region = us-east-1

[api_keys]
stripe_secret = sk_live_DEMO-FAKE-NOT-REAL-SCRUB-EXAMPLE
stripe_public = pk_live_DEMO-FAKE-NOT-REAL-SCRUB-EXAMPLE
openai_api_key = sk-proj-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
github_token = ghp_DEMO-FAKE-NOT-REAL-SCRUB-EXAMPLE12345
slack_bot_token = xoxb-DEMO-FAKE-NOT-REAL-SCRUB-EXAMPLE-TOKEN

[users]
admin_email = alice@example.com
support_email = support+ops@company.co.uk
billing_contact = billing@acme.org

[networking]
primary_ip = 192.168.1.100
secondary_ip = 10.0.0.254
public_ip = 203.0.113.42
ipv6_addr = 2001:0db8:85a3:0000:0000:8a2e:0370:7334

[payment]
test_card = 4532015112830366
amex_card = 378282246310005
card_holder_phone = +1 (555) 867-5309
billing_ssn = 078-05-1120

[auth]
jwt_token = eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c
api_bearer = api_key=Bearer eyJhbGciOiJSUzI1NiJ9.payload.signature

[private_key]
-----BEGIN RSA PRIVATE KEY-----
MIIEpAIBAAKCAQEA0Z3VS5JJcds3xHn/ygWep4nA3c8E
...truncated...
-----END RSA PRIVATE KEY-----

# Contact: devops@example.com | Phone: 415-555-0123
# Emergency: +44 20 7946 0958
`
