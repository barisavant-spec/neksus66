'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { PROCESS_STEPS } from '@/lib/constants'

export default function Process() {
  const headRef = useRef<HTMLDivElement>(null)
  const headInView = useInView(headRef, { once: true, margin: '-60px' })

  return (
    <section
      id="surec"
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
          className="text-center mb-16"
        >
          <span className="sec-label">Proje Süreci</span>
          <h2
            className="font-display font-extrabold tracking-tight leading-[1.1] mb-4"
            style={{
              fontFamily: 'var(--font-outfit)',
              fontSize: 'clamp(28px, 4vw, 46px)',
              color: '#EFF2F7',
            }}
          >
            Başlangıçtan Lansmanı<br />
            <span style={{ color: '#1A8CFF' }}>6 Adımda</span>
          </h2>
          <p
            className="max-w-md mx-auto"
            style={{
              fontSize: '16px',
              color: 'rgba(239,242,247,0.55)',
              fontWeight: 300,
              lineHeight: 1.8,
            }}
          >
            Net adımlar, şeffaf iletişim ve ölçülebilir çıktılar.
          </p>
        </motion.div>

        {/* Steps grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '16px',
          }}
        >
          {PROCESS_STEPS.map((step, i) => {
            const ref = useRef<HTMLDivElement>(null)
            const inView = useInView(ref, { once: true, margin: '-50px' })
            const isFirst = i === 0

            return (
              <motion.div
                key={step.num}
                ref={ref}
                initial={{ opacity: 0, y: 22 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: [0.4, 0, 0.2, 1] }}
                className="group relative overflow-hidden p-8 rounded-2xl transition-all duration-300"
                style={{
                  background: '#161B24',
                  border: `1px solid ${isFirst ? 'rgba(26,140,255,0.3)' : 'rgba(255,255,255,0.07)'}`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(26,140,255,0.3)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = isFirst
                    ? 'rgba(26,140,255,0.3)'
                    : 'rgba(255,255,255,0.07)'
                }}
              >
                {/* Watermark number */}
                <div
                  className="absolute top-4 right-5 font-display font-extrabold select-none pointer-events-none"
                  style={{
                    fontFamily: 'var(--font-outfit)',
                    fontSize: '64px',
                    lineHeight: 1,
                    color: 'rgba(26,140,255,0.07)',
                  }}
                >
                  {step.num}
                </div>

                {/* Step circle */}
                <div
                  className="flex items-center justify-center font-display font-bold text-sm mb-5"
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    fontFamily: 'var(--font-outfit)',
                    fontSize: '13px',
                    ...(isFirst
                      ? {
                          background: '#1A8CFF',
                          color: '#fff',
                          boxShadow: '0 0 22px rgba(26,140,255,0.45)',
                        }
                      : {
                          background: '#1C2130',
                          border: '1px solid rgba(255,255,255,0.1)',
                          color: 'rgba(239,242,247,0.4)',
                        }),
                  }}
                >
                  {step.num}
                </div>

                <h3
                  className="font-display font-bold mb-3"
                  style={{ fontFamily: 'var(--font-outfit)', fontSize: '16px', color: '#EFF2F7' }}
                >
                  {step.title}
                </h3>
                <p style={{ fontSize: '13px', color: 'rgba(239,242,247,0.55)', lineHeight: 1.75 }}>
                  {step.desc}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
