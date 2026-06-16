'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { SERVICES } from '@/lib/constants'

/* Single service card */
function ServiceCard({
  svc,
  index,
}: {
  svc: (typeof SERVICES)[number]
  index: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: (index % 4) * 0.09, ease: [0.4, 0, 0.2, 1] }}
      className="group relative overflow-hidden p-8 transition-all duration-300"
      style={{
        background: '#161B24',
        borderRadius: 0,        /* grid handles rounding */
      }}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle at 0% 0%, rgba(26,140,255,0.07), transparent 65%)',
        }}
      />

      {/* Icon */}
      <div
        className="w-12 h-12 rounded-[13px] flex items-center justify-center text-[22px] mb-5 flex-shrink-0 transition-all duration-300 group-hover:scale-110"
        style={{
          background: 'rgba(26,140,255,0.07)',
          border: '1px solid rgba(26,140,255,0.18)',
        }}
      >
        {svc.icon}
      </div>

      {/* Text */}
      <h3
        className="font-display font-bold text-[15px] mb-3"
        style={{ fontFamily: 'var(--font-outfit)', color: '#EFF2F7' }}
      >
        {svc.title}
      </h3>
      <p style={{ fontSize: '13px', color: 'rgba(239,242,247,0.55)', lineHeight: 1.75 }}>
        {svc.desc}
      </p>

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mt-4">
        {svc.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontSize: '10px',
              fontWeight: 600,
              letterSpacing: '0.08em',
              padding: '3px 10px',
              borderRadius: '100px',
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.07)',
              color: 'rgba(239,242,247,0.35)',
            }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function Services() {
  const headRef = useRef<HTMLDivElement>(null)
  const headInView = useInView(headRef, { once: true, margin: '-60px' })

  return (
    <section
      id="hizmetler"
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
          <span className="sec-label">Hizmetlerimiz</span>
          <h2
            className="font-display font-extrabold tracking-tight leading-[1.1] mb-4"
            style={{
              fontFamily: 'var(--font-outfit)',
              fontSize: 'clamp(28px, 4vw, 46px)',
              color: '#EFF2F7',
            }}
          >
            Her İhtiyacınız İçin<br />
            <span style={{ color: '#1A8CFF' }}>Tek Adres</span>
          </h2>
          <p
            className="max-w-xl"
            style={{
              fontSize: '16px',
              color: 'rgba(239,242,247,0.55)',
              fontWeight: 300,
              lineHeight: 1.8,
            }}
          >
            Strateji, tasarım, geliştirme ve reklam — hepsini tek çatı altında,
            eksiksiz yönetiyoruz.
          </p>
        </motion.div>

        {/* Grid — gap 1px acts as border between cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1px',
            background: 'rgba(255,255,255,0.07)',
            border: '1px solid rgba(255,255,255,0.07)',
            borderRadius: '20px',
            overflow: 'hidden',
          }}
        >
          {SERVICES.map((svc, i) => (
            <ServiceCard key={svc.title} svc={svc} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
