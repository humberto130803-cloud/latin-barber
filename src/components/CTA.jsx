import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function CTA() {
  return (
    <section className="py-24 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Mesh gradient background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,168,76,0.12) 0%, rgba(255,59,59,0.05) 50%, transparent 70%), #0A0A0A',
        }}
      />

      {/* Animated light sweep */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{ opacity: [0, 0.3, 0] }}
        transition={{ duration: 4, repeat: Infinity, repeatDelay: 3 }}
        style={{
          background: 'linear-gradient(135deg, transparent 0%, rgba(201,168,76,0.1) 50%, transparent 100%)',
        }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {/* Barber emoji row */}
          <div className="text-4xl mb-6 flex justify-center gap-4">
            <span>💈</span>
            <span>✂️</span>
            <span>💈</span>
          </div>

          <h2 className="font-heading text-[clamp(2.5rem,8vw,6rem)] leading-none tracking-widest text-white mb-4">
            TU SILLA<br />
            <span className="text-gradient-gold neon-gold">TE ESPERA</span>
          </h2>

          <p className="text-[#A0A0A0] text-xl max-w-xl mx-auto mb-10 leading-relaxed">
            No esperes más para lucir como te mereces. Agenda tu cita ahora y vive la experiencia de la barbería más latina de Panamá.
          </p>

          <motion.a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 bg-[#C9A84C] text-black font-bold px-10 py-5 rounded-full text-xl hover:bg-[#E5C97A] transition-colors tracking-wide"
            style={{ boxShadow: '0 0 40px rgba(201,168,76,0.35), 0 8px 30px rgba(0,0,0,0.4)' }}
          >
            <FaWhatsapp size={24} />
            Agenda por WhatsApp
          </motion.a>

          <p className="text-[#A0A0A0] text-sm mt-6">
            También nos encuentras en{' '}
            <a
              href={siteConfig.business.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A84C] hover:text-[#E5C97A] transition-colors"
            >
              {siteConfig.business.instagramHandle}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
