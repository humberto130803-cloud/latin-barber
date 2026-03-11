import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaInstagram, FaWhatsapp, FaBars, FaTimes } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const navLinks = [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Equipo', href: '#equipo' },
  { label: 'Galería', href: '#galeria' },
  { label: 'Reseñas', href: '#resenas' },
  { label: 'Ubicación', href: '#ubicacion' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const handleNav = (href) => {
    setOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3 glass border-b border-[rgba(201,168,76,0.15)]' : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#C9A84C] flex items-center justify-center bg-[#1a1a1a]">
              <img src="/logo.jpg" alt="Latín Barber" className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; e.target.parentNode.innerHTML = '<span style="font-family:Bebas Neue;color:#C9A84C;font-size:14px;font-weight:bold">LB</span>' }} />
            </div>
            <span className="font-heading text-xl tracking-widest text-white hidden sm:block">
              LATÍN <span className="text-[#C9A84C]">BARBER</span>
            </span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="text-sm tracking-widest text-[#A0A0A0] hover:text-[#C9A84C] transition-colors duration-200 font-medium uppercase"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Social + CTA */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href={siteConfig.business.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A0A0A0] hover:text-[#C9A84C] transition-colors"
            >
              <FaInstagram size={18} />
            </a>
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#C9A84C] text-black text-sm font-semibold px-4 py-2 rounded-full hover:bg-[#E5C97A] transition-colors tracking-wide"
            >
              <FaWhatsapp size={14} />
              Agendar
            </a>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-[#C9A84C] p-2"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <FaTimes size={22} /> : <FaBars size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-0 left-0 right-0 bottom-0 z-40 glass flex flex-col items-center justify-center gap-8"
          >
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="font-heading text-4xl tracking-widest text-white hover:text-[#C9A84C] transition-colors"
              >
                {link.label.toUpperCase()}
              </button>
            ))}
            <a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#C9A84C] text-black font-semibold px-8 py-3 rounded-full mt-4 text-lg"
              onClick={() => setOpen(false)}
            >
              <FaWhatsapp size={20} />
              Agendar Cita
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
