import Link from 'next/link'
import { SITE } from '@/lib/constants'

const services = [
  'Web Tasarım',
  'Özel Yazılım Geliştirme',
  'Mobil Uygulama',
  'Dijital Reklam Yönetimi',
  'SEO Optimizasyonu',
  'Sosyal Medya Yönetimi',
  'Telekomünikasyon',
  'Dijital Danışmanlık',
]

const legal = [
  { label: 'KVKK Aydınlatma Metni', href: '/kvkk'      },
  { label: 'Gizlilik Politikası',    href: '/gizlilik'  },
  { label: 'Çerez Politikası',       href: '/cerez'     },
  { label: 'İletişim',               href: '#iletisim'  },
]

export default function Footer() {
  return (
    <footer
      style={{
        background: '#07090E',
        borderTop: '1px solid rgba(255,255,255,0.06)',
        padding: '64px 0 28px',
      }}
    >
      <div className="max-w-6xl mx-auto px-6">

        {/* ── Top grid ── */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 48,
            marginBottom: 56,
          }}
        >
          {/* Brand col */}
          <div style={{ maxWidth: 280 }}>
            <Link
              href="/"
              style={{
                display: 'inline-block',
                fontFamily: 'var(--font-outfit)',
                fontSize: 20,
                fontWeight: 800,
                color: '#EFF2F7',
                textDecoration: 'none',
                letterSpacing: '-0.02em',
                marginBottom: 12,
              }}
            >
              Neksus<span style={{ color: '#1A8CFF' }}>.</span>Dijital
            </Link>
            <p
              style={{
                fontSize: 13,
                color: 'rgba(239,242,247,0.38)',
                lineHeight: 1.75,
                marginBottom: 18,
              }}
            >
              {SITE.tagline}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {[
                { v: SITE.address.line1 },
                { v: SITE.address.line2 },
              ].map((a) => (
                <span key={a.v} style={{ fontSize: 12, color: 'rgba(239,242,247,0.32)' }}>
                  {a.v}
                </span>
              ))}
              <a
                href={`mailto:${SITE.email}`}
                style={{ fontSize: 12, color: '#1A8CFF', textDecoration: 'none', marginTop: 4 }}
              >
                {SITE.email}
              </a>
              <a
                href={SITE.phoneHref}
                style={{ fontSize: 12, color: 'rgba(239,242,247,0.38)', textDecoration: 'none' }}
              >
                {SITE.phone}
              </a>
            </div>
          </div>

          {/* Services col */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-outfit)',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#EFF2F7',
                marginBottom: 18,
              }}
            >
              Hizmetler
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 11 }}>
              {services.map((s) => (
                <li key={s}>
                  <a
                    href="#hizmetler"
                    style={{ fontSize: 13, color: 'rgba(239,242,247,0.38)', textDecoration: 'none' }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#EFF2F7')}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(239,242,247,0.38)')}
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal col */}
          <div>
            <div
              style={{
                fontFamily: 'var(--font-outfit)',
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                color: '#EFF2F7',
                marginBottom: 18,
              }}
            >
              Yasal
            </div>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 11 }}>
              {legal.map((l) => (
                <li key={l.label}>
                  <Link
                    href={l.href}
                    style={{ fontSize: 13, color: 'rgba(239,242,247,0.38)', textDecoration: 'none' }}
                    onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#EFF2F7')}
                    onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(239,242,247,0.38)')}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ── Bottom bar ── */}
        <div
          style={{
            paddingTop: 24,
            borderTop: '1px solid rgba(255,255,255,0.06)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 14,
          }}
        >
          <p style={{ fontSize: 12, color: 'rgba(239,242,247,0.28)' }}>
            © {SITE.year}{' '}
            <a href={SITE.url} style={{ color: '#1A8CFF', textDecoration: 'none' }}>
              {SITE.name}
            </a>
            . Tüm hakları saklıdır.
          </p>

          <div style={{ display: 'flex', gap: 20 }}>
            {legal.slice(0, 3).map((l) => (
              <Link
                key={l.href}
                href={l.href}
                style={{ fontSize: 12, color: 'rgba(239,242,247,0.28)', textDecoration: 'none' }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#EFF2F7')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(239,242,247,0.28)')}
              >
                {l.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
