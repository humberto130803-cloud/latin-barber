import { motion } from 'framer-motion'
import { siteConfig } from '../siteConfig'

export default function Services() {
  const featured = siteConfig.services.filter((s) => s.featured)
  const rest = siteConfig.services.filter((s) => !s.featured)

  return (
    <section id="servicios" className="py-24 relative">
      {/* Background glow */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(201,168,76,0.06) 0%, transparent 70%)' }}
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
          <span className="text-[#C9A84C] text-sm font-semibold tracking-widest uppercase">Lo que ofrecemos</span>
          <h2 className="font-heading text-5xl sm:text-7xl tracking-widest mt-3 text-white">
            NUESTROS <span className="text-gradient-gold">SERVICIOS</span>
          </h2>
          <p className="text-[#A0A0A0] text-lg mt-4 max-w-xl mx-auto">
            Cuidado masculino completo bajo un mismo techo — porque los detalles definen al hombre.
          </p>
        </motion.div>

        {/* Featured services - large cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {featured.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass glass-hover rounded-2xl p-8 relative overflow-hidden group cursor-default transition-all duration-300"
            >
              {/* Corner accent */}
              <div
                className="absolute top-0 right-0 w-20 h-20 opacity-20 group-hover:opacity-30 transition-opacity"
                style={{ background: 'radial-gradient(circle at top right, #C9A84C, transparent 70%)' }}
              />

              <div className="text-4xl mb-4">{service.icon}</div>
              <h3 className="font-heading text-2xl tracking-widest text-white mb-2">{service.name}</h3>
              <p className="text-[#A0A0A0] leading-relaxed text-sm">{service.description}</p>

              {/* Bottom gradient line */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />
            </motion.div>
          ))}
        </div>

        {/* Rest of services - smaller grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {rest.map((service, i) => (
            <motion.div
              key={service.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass glass-hover rounded-xl p-5 flex items-start gap-4 group cursor-default transition-all duration-300"
            >
              <div className="text-2xl flex-shrink-0">{service.icon}</div>
              <div>
                <h3 className="font-semibold text-white mb-1">{service.name}</h3>
                <p className="text-[#A0A0A0] text-xs leading-relaxed">{service.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Services image */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 rounded-2xl overflow-hidden relative"
          style={{ maxHeight: '300px' }}
        >
          <img
            src="/post_3.jpg"
            alt="Servicios de Latín Barber"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A]/80 via-transparent to-[#0A0A0A]/80" />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="font-heading text-4xl sm:text-5xl text-white tracking-widest text-center opacity-90">
              VIVE LA EXPERIENCIA
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
