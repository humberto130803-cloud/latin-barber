import { motion } from 'framer-motion'
import { FaStar, FaGoogle } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

function StarRow({ count = 5 }) {
  return (
    <div className="flex gap-1">
      {[...Array(count)].map((_, i) => (
        <FaStar key={i} className="text-[#C9A84C]" size={14} />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="resenas" className="py-24 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 40% at 80% 50%, rgba(201,168,76,0.06) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A84C] text-sm font-semibold tracking-widest uppercase">Lo que dicen</span>
          <h2 className="font-heading text-5xl sm:text-7xl tracking-widest mt-3 text-white">
            RESEÑAS <span className="text-gradient-gold">REALES</span>
          </h2>

          {/* Rating summary */}
          <div className="flex items-center justify-center gap-4 mt-6">
            <span className="font-heading text-6xl text-[#C9A84C]">4.7</span>
            <div className="text-left">
              <StarRow count={5} />
              <p className="text-[#A0A0A0] text-sm mt-1 flex items-center gap-2">
                <FaGoogle size={14} />
                Calificación en Google
              </p>
            </div>
          </div>
        </motion.div>

        {/* Reviews grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {siteConfig.reviews.map((review, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass glass-hover rounded-2xl p-8 flex flex-col gap-4 relative overflow-hidden"
            >
              {/* Decorative quote mark */}
              <div
                className="absolute -top-2 -left-1 font-heading text-[120px] leading-none pointer-events-none select-none"
                style={{ color: 'rgba(201,168,76,0.08)' }}
              >
                "
              </div>

              <StarRow count={review.rating} />

              <p className="text-[#F0F0F0] leading-relaxed text-sm relative z-10">"{review.text}"</p>

              <div className="mt-auto pt-4 border-t border-[rgba(201,168,76,0.1)]">
                <p className="font-semibold text-white">{review.name}</p>
                {review.badge && (
                  <p className="text-[#A0A0A0] text-xs mt-0.5">{review.badge}</p>
                )}
                <div className="flex items-center gap-1 mt-1">
                  <FaGoogle className="text-[#A0A0A0]" size={12} />
                  <span className="text-[#A0A0A0] text-xs">Reseña verificada en Google</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-12"
        >
          <p className="text-[#A0A0A0] text-sm">¿Ya nos visitaste? Déjanos tu reseña en Google.</p>
        </motion.div>
      </div>
    </section>
  )
}
