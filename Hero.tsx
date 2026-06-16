'use client'

import { motion } from 'framer-motion'

/* Reusable fade-up variant */
function fadeUp(delay = 0) {
  return {
    initial:    { opacity: 0, y: 28 },
    animate:    { opacity: 1, y: 0 },
    transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] as number[], delay },
  }
}

const STATS = [
  { num: '200', suffix: '+', label: 'Proje Teslimi'      },
  { num: '5',   suffix: '+', label: 'Yıl Deneyim'        },
  { num: '98',  suffix: '%', label: 'Müşteri Memnuniyeti'},
]

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ paddingTop: '88px' }}
    >
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 72% 55% at 50% -5%, rgba(26,140,255,0.13) 0%, transparent 70%),' +
            'radial-gradient(ellipse 36% 36% at 80% 68%, rgba(26,140,255,0.06) 0%, transparent 60%)',
        }}
      />

      {/* Grid overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none bg-grid mask-radial"
      />

      {/* Content */}
      <div className="max-w-6xl mx-auto px-6 relative z-10 w-full py-20">
        <div className="max-w-[720px]">

          {/* Live badge */}
          <motion.div {...fadeUp(0)} className="mb-7">
            <span
              className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase"
              style={{ color: '#1A8CFF', fontFamily: 'var(--font-outfit)' }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-blink"
                style={{ background: '#1A8CFF', boxShadow: '0 0 8px #1A8CFF' }}
              />
              Premium Dijital Ajans
            </span>
          </motion.div>

          {/* H1 */}
          <motion.h1
            {...fadeUp(0.1)}
            className="font-display font-extrabold leading-[1.06] tracking-[-0.035em] mb-5"
            style={{
              fontFamily: 'var(--font-outfit)',
              fontSize: 'clamp(38px, 6.5vw, 80px)',
            }}
          >
            Dijital Geleceği<br />
            <span className="text-gradient">Birlikte İnşa</span><br />
            Edelim
          </motion.h1>

          {/* Subheading */}
          <motion.p
            {...fadeUp(0.2)}
            className="mb-10 max-w-[540px]"
            style={{
              fontSize: '17px',
              color: 'rgba(239,242,247,0.6)',
              fontWeight: 300,
              lineHeight: 1.8,
            }}
          >
            Yazılım, web tasarım, mobil uygulama ve dijital pazarlama
            çözümleriyle işletmenizi bir adım öne taşıyoruz.
          </motion.p>

          {/* CTA buttons */}
          <motion.div {...fadeUp(0.3)} className="flex gap-3 flex-wrap mb-14">
            <a
              href="#iletisim"
              className="btn-primary"
              style={{ padding: '14px 30px', fontSize: '14px' }}
            >
              Teklif Al
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
            <a
              href="#iletisim"
              className="btn-ghost"
              style={{ padding: '14px 28px', fontSize: '14px' }}
            >
              Bize Ulaşın
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            {...fadeUp(0.4)}
            className="flex gap-10 flex-wrap"
          >
            {STATS.map((s) => (
              <div key={s.label}>
                <div
                  className="font-display font-extrabold leading-none mb-1"
                  style={{ fontFamily: 'var(--font-outfit)', fontSize: '34px', color: '#EFF2F7' }}
                >
                  {s.num}
                  <span style={{ color: '#1A8CFF' }}>{s.suffix}</span>
                </div>
                <div style={{ fontSize: '11px', color: 'rgba(239,242,247,0.32)', letterSpacing: '0.05em' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
