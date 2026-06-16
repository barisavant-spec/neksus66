'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { WHY_US } from '@/lib/constants'

export default function WhyUs() {
  const headRef = useRef<HTMLDivElement>(null)
  const headInView = useInView(headRef, { once: true, margin: '-60px' })

  return (
    <section
      id="neden-biz"
      className="relative py-28"
      style={{ background: '#07090E' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 20 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-14"
        >
          <span className="sec-label">Neden Neksus Dijital?</span>
          <h2
            className="font-display font-extrabold tracking-tight leading-[1.1] mb-4"
            style={{
              fontFamily: 'var(--font-outfit)',
              fontSize: 'clamp(28px, 4vw, 46px)',
              color: '#EFF2F7',
            }}
          >
            Yüzlerce Ajans Var.<br />
            <span style={{ color: '#1A8CFF' }}>Biz Neden Farklıyız?</span>
          </h2>
          <p
            className="max-w-lg"
            style={{
              fontSize: '16px',
              color: 'rgba(239,242,247,0.55)',
              fontWeight: 300,
              lineHeight: 1.8,
            }}
          >
            Teknolojiyi araç olarak kullanan, sonuçları ölçen ve şeffaf
            iletişimle çalışan bir ekibiz.
          </p>
        </motion.div>

        {/* Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '16px',
          }}
        >
          {WHY_US.map((item, i) => {
            const cardRef = useRef<HTMLDivElement>(null)
            const cardInView = useInView(cardRef, { once: true, margin: '-50px' })

            return (
              <motion.div
                key={item.title}
                ref={cardRef}
                initial={{ opacity: 0, y: 22 }}
                animate={cardInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: [0.4, 0, 0.2, 1] }}
                className="group flex gap-5 items-start p-7 rounded-2xl transition-all duration-300"
                style={{
                  background: '#161B24',
                  border: '1px solid rgba(255,255,255,0.07)',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget
                  el.style.borderColor = 'rgba(26,140,255,0.3)'
                  el.style.transform = 'translateX(4px)'
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget
                  el.style.borderColor = 'rgba(255,255,255,0.07)'
                  el.style.transform = 'translateX(0)'
                }}
              >
                {/* Icon */}
                <div
                  className="flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: 12,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 20,
                    background: 'rgba(26,140,255,0.07)',
                    border: '1px solid rgba(26,140,255,0.18)',
                  }}
                >
                  {item.icon}
                </div>

                <div>
                  <h3
                    className="font-display font-bold mb-2"
                    style={{
                      fontFamily: 'var(--font-outfit)',
                      fontSize: '15px',
                      color: '#EFF2F7',
                    }}
                  >
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '13px', color: 'rgba(239,242,247,0.55)', lineHeight: 1.75 }}>
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
