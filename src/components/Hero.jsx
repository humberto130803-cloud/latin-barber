import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { FaWhatsapp, FaInstagram, FaStar } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Hero() {
  const poleRef = useRef(null)

  return (
    <section
      className="relative min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden isolate"
      style={{ WebkitTransform: 'translateZ(0)' }}
    >
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/post_2.jpg"
          alt="Latín Barber"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-[#0A0A0A]" />
        {/* Mesh gradient overlay */}
        <div className="absolute inset-0 mesh-bg opacity-60" />
      </div>

      {/* Animated barber pole lines */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-0 left-0 right-0 h-px barber-pole-line opacity-40"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear', repeatDelay: 2 }}
        />
        <motion.div
          className="absolute top-1/3 left-0 right-0 h-px barber-pole-line opacity-20"
          animate={{ x: ['100%', '-100%'] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'linear', delay: 1, repeatDelay: 1 }}
        />
        <motion.div
          className="absolute bottom-1/4 left-0 right-0 h-px barber-pole-line opacity-30"
          animate={{ x: ['-100%', '100%'] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: 'linear', delay: 0.5, repeatDelay: 2.5 }}
        />
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#C9A84C]"
            style={{
              left: `${15 + i * 14}%`,
              top: `${20 + (i % 3) * 20}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              delay: i * 0.4,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto">
        {/* Rating badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8"
        >
          <div className="flex text-[#C9A84C]">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} size={12} />
            ))}
          </div>
          <span className="text-sm text-[#F0F0F0] font-medium">4.7 en Google · El Cangrejo, Panamá</span>
        </motion.div>

        {/* Script name */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-[#C9A84C] text-2xl sm:text-3xl mb-2"
          style={{ fontFamily: "'Dancing Script', cursive" }}
        >
          Latín Barber
        </motion.p>

        {/* Main title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="font-heading text-[clamp(3rem,12vw,8rem)] leading-none tracking-widest mb-4"
        >
          <span className="block text-white">LA BARBERÍA</span>
          <span className="block text-gradient-gold neon-gold">MÁS LATINA</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-[#A0A0A0] text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Corte, barba, spa y más — experiencia premium de cuidado masculino<br className="hidden sm:block" />
          en el corazón de El Cangrejo, Ciudad de Panamá.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 bg-[#C9A84C] text-black font-bold px-8 py-4 rounded-full text-lg hover:bg-[#E5C97A] transition-all duration-300 neon-red shadow-lg tracking-wide"
            style={{ boxShadow: '0 0 25px rgba(201,168,76,0.4), 0 4px 20px rgba(0,0,0,0.3)' }}
          >
            <FaWhatsapp size={20} />
            Agenda tu Cita
          </a>
          <a
            href={siteConfig.business.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 glass px-8 py-4 rounded-full text-lg text-white hover:border-[#C9A84C] transition-all duration-300 tracking-wide glass-hover"
          >
            <FaInstagram size={20} />
            Ver Instagram
          </a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <span className="text-[#A0A0A0] text-xs tracking-widest uppercase">Descubre más</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-[#C9A84C] to-transparent"
          />
        </motion.div>
      </div>
    </section>
  )
}
