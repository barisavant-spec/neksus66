'use client'

import { useState, useRef, type FormEvent } from 'react'
import { motion, useInView } from 'framer-motion'
import Link from 'next/link'
import { SITE, SERVICE_OPTIONS } from '@/lib/constants'

/* ─── Info row (phone/email/address) ─── */
function InfoRow({
  icon,
  label,
  value,
  href,
}: {
  icon: string
  label: string
  value: string
  href?: string
}) {
  const inner = (
    <div className="flex gap-4 items-start p-4 rounded-xl transition-all duration-200"
      style={{
        background: '#161B24',
        border: '1px solid rgba(255,255,255,0.07)',
      }}
    >
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 16,
          background: 'rgba(26,140,255,0.07)',
          border: '1px solid rgba(26,140,255,0.15)',
        }}
      >
        {icon}
      </div>
      <div>
        <div style={{ fontSize: '10px', color: 'rgba(239,242,247,0.3)', letterSpacing: '0.07em', textTransform: 'uppercase', marginBottom: 3 }}>
          {label}
        </div>
        <div style={{ fontSize: '13px', color: '#EFF2F7', fontWeight: 500, lineHeight: 1.5 }}>
          {value}
        </div>
      </div>
    </div>
  )

  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className="block"
        style={{ textDecoration: 'none' }}
        onMouseEnter={(e) => {
          const box = e.currentTarget.firstElementChild as HTMLElement
          if (box) box.style.borderColor = 'rgba(26,140,255,0.3)'
        }}
        onMouseLeave={(e) => {
          const box = e.currentTarget.firstElementChild as HTMLElement
          if (box) box.style.borderColor = 'rgba(255,255,255,0.07)'
        }}
      >
        {inner}
      </a>
    )
  }
  return <div>{inner}</div>
}

/* ─── Custom checkbox ─── */
function Checkbox({
  checked,
  onChange,
}: {
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label
      className="flex items-start gap-3 cursor-pointer"
      style={{ marginTop: 2 }}
    >
      <div style={{ position: 'relative', flexShrink: 0, marginTop: 2 }}>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          style={{ position: 'absolute', opacity: 0, width: 0, height: 0 }}
        />
        <div
          style={{
            width: 16,
            height: 16,
            borderRadius: 4,
            border: `1px solid ${checked ? '#1A8CFF' : 'rgba(255,255,255,0.2)'}`,
            background: checked ? '#1A8CFF' : 'transparent',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.2s',
          }}
        >
          {checked && (
            <svg width="9" height="9" viewBox="0 0 12 12" fill="none">
              <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
        </div>
      </div>
      <span style={{ fontSize: '12px', color: 'rgba(239,242,247,0.45)', lineHeight: 1.65 }}>
        <Link href="/kvkk" style={{ color: '#1A8CFF', textDecoration: 'none' }}>
          KVKK Aydınlatma Metni
        </Link>
        &apos;ni okudum ve kişisel verilerimin belirtilen amaçlarla işlenmesini kabul ediyorum.
      </span>
    </label>
  )
}

/* ─── Main component ─── */
export default function Contact() {
  const headRef = useRef<HTMLDivElement>(null)
  const headInView = useInView(headRef, { once: true, margin: '-60px' })

  const [sent,    setSent]    = useState(false)
  const [loading, setLoading] = useState(false)
  const [kvkk,    setKvkk]    = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!kvkk) return
    setLoading(true)
    setTimeout(() => { setLoading(false); setSent(true) }, 1100)
  }

  /* Shared label style */
  const labelStyle: React.CSSProperties = {
    fontSize: '11px',
    fontWeight: 600,
    letterSpacing: '0.07em',
    textTransform: 'uppercase',
    color: 'rgba(239,242,247,0.3)',
    marginBottom: 7,
    display: 'block',
  }

  return (
    <section
      id="iletisim"
      className="relative py-28"
      style={{ background: '#0F1218' }}
    >
      <div className="glow-line top-0" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="sec-label">İletişim</span>
          <h2
            className="font-display font-extrabold tracking-tight leading-[1.1] mb-4"
            style={{
              fontFamily: 'var(--font-outfit)',
              fontSize: 'clamp(28px, 4vw, 46px)',
              color: '#EFF2F7',
            }}
          >
            Büyümeye Hazır mısınız?<br />
            <span style={{ color: '#1A8CFF' }}>Konuşalım.</span>
          </h2>
        </motion.div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 64,
            alignItems: 'start',
          }}
        >
          {/* ── Left: info ── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={headInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p style={{ fontSize: '15px', color: 'rgba(239,242,247,0.55)', lineHeight: 1.8, marginBottom: 28 }}>
              İşletmenizin dijital büyüme fırsatlarını birlikte değerlendirelim.
              Formu doldurun, en kısa sürede size ulaşalım.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <InfoRow icon="💬" label="WhatsApp" value={SITE.phone} href={SITE.whatsapp} />
              <InfoRow icon="📞" label="Telefon"  value={SITE.phone} href={SITE.phoneHref} />
              <InfoRow icon="✉️" label="E-posta"  value={SITE.email} href={`mailto:${SITE.email}`} />
              <InfoRow
                icon="📍"
                label="Adres"
                value={`${SITE.address.line1}\n${SITE.address.line2}`}
              />
            </div>
          </motion.div>

          {/* ── Right: form ── */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={headInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              background: '#161B24',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 20,
              padding: 40,
            }}
          >
            {!sent ? (
              <>
                <h3
                  className="font-display font-bold mb-6"
                  style={{ fontFamily: 'var(--font-outfit)', fontSize: '17px', color: '#EFF2F7' }}
                >
                  Teklif Talebi Oluşturun
                </h3>

                <form onSubmit={handleSubmit} noValidate>
                  {/* Row 1 */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                    <div>
                      <label style={labelStyle}>Ad Soyad *</label>
                      <input type="text" placeholder="Ahmet Yılmaz" required className="nd-input" />
                    </div>
                    <div>
                      <label style={labelStyle}>Firma Adı</label>
                      <input type="text" placeholder="Şirketiniz" className="nd-input" />
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
                    <div>
                      <label style={labelStyle}>Telefon *</label>
                      <input type="tel" placeholder="0555 000 00 00" required className="nd-input" />
                    </div>
                    <div>
                      <label style={labelStyle}>E-posta *</label>
                      <input type="email" placeholder="info@firma.com" required className="nd-input" />
                    </div>
                  </div>

                  {/* Service select */}
                  <div style={{ marginBottom: 12 }}>
                    <label style={labelStyle}>İlgilendiğiniz Hizmet</label>
                    <select className="nd-input" style={{ color: 'rgba(239,242,247,0.55)' }}>
                      <option value="">Seçiniz...</option>
                      {SERVICE_OPTIONS.map((o) => (
                        <option key={o} value={o} style={{ background: '#161B24', color: '#EFF2F7' }}>
                          {o}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Message */}
                  <div style={{ marginBottom: 16 }}>
                    <label style={labelStyle}>Mesaj</label>
                    <textarea
                      rows={4}
                      placeholder="Projeniz hakkında kısaca bilgi verin..."
                      className="nd-input"
                      style={{ resize: 'vertical', minHeight: 100 }}
                    />
                  </div>

                  {/* KVKK */}
                  <div style={{ marginBottom: 18 }}>
                    <Checkbox checked={kvkk} onChange={setKvkk} />
                  </div>

                  <button
                    type="submit"
                    disabled={!kvkk || loading}
                    className="btn-primary w-full justify-center"
                    style={{ padding: '14px', fontSize: '14px', borderRadius: 12 }}
                  >
                    {loading ? 'Gönderiliyor...' : 'Teklif Talep Et — Ücretsiz'}
                    {!loading && (
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    )}
                  </button>
                </form>
              </>
            ) : (
              /* Success state */
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
                <h3
                  className="font-display font-bold mb-3"
                  style={{ fontFamily: 'var(--font-outfit)', fontSize: '20px', color: '#EFF2F7' }}
                >
                  Talebiniz Alındı!
                </h3>
                <p style={{ fontSize: '14px', color: 'rgba(239,242,247,0.55)' }}>
                  En geç 24 saat içinde sizi arayacağız.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
