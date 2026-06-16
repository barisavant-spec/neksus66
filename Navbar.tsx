'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { NAV_LINKS, SITE } from '@/lib/constants'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  /* Detect scroll */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Lock body scroll when mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <>
      {/* ── Desktop nav ── */}
      <motion.nav
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
        className={[
          'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
          scrolled
            ? 'bg-[#07090E]/88 backdrop-blur-2xl border-b border-white/[0.06] py-3'
            : 'py-5',
        ].join(' ')}
        aria-label="Ana navigasyon"
      >
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="font-display font-extrabold text-xl tracking-tight text-[#EFF2F7]"
            style={{ fontFamily: 'var(--font-outfit)' }}
          >
            Neksus<span style={{ color: '#1A8CFF' }}>.</span>
          </Link>

          {/* Desktop links */}
          <ul className="hidden md:flex items-center gap-7 list-none">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-[13px] font-medium transition-colors duration-200"
                  style={{ color: 'rgba(239,242,247,0.58)' }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#EFF2F7')}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(239,242,247,0.58)')}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <a href="#iletisim" className="btn-ghost" style={{ padding: '9px 20px', fontSize: '13px' }}>
              İletişim
            </a>
            <a href="#iletisim" className="btn-primary" style={{ padding: '9px 20px', fontSize: '13px' }}>
              Teklif Al
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden p-1 text-[#EFF2F7]"
            onClick={() => setMenuOpen(true)}
            aria-label="Menüyü aç"
          >
            <Menu size={22} />
          </button>
        </div>
      </motion.nav>

      {/* ── Mobile menu overlay ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-nav"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[200] flex flex-col items-center justify-center gap-9"
            style={{ background: 'rgba(7,9,14,0.97)', backdropFilter: 'blur(18px)' }}
            aria-modal="true"
            role="dialog"
            aria-label="Mobil navigasyon"
          >
            {/* Close button */}
            <button
              className="absolute top-5 right-6 p-1 text-[#EFF2F7]"
              onClick={close}
              aria-label="Menüyü kapat"
            >
              <X size={24} />
            </button>

            {/* Links */}
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="text-[22px] font-extrabold text-[#EFF2F7] transition-colors duration-200"
                style={{ fontFamily: 'var(--font-outfit)' }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#1A8CFF')}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = '#EFF2F7')}
                onClick={close}
              >
                {link.label}
              </motion.a>
            ))}

            <motion.a
              href="#iletisim"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: NAV_LINKS.length * 0.07 }}
              className="btn-primary mt-2"
              onClick={close}
            >
              Teklif Al →
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
