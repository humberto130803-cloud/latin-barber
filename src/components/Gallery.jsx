import { motion } from 'framer-motion'
import { FaInstagram } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Gallery() {
  return (
    <section id="galeria" className="py-24 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A84C] text-sm font-semibold tracking-widest uppercase">Nuestro trabajo</span>
          <h2 className="font-heading text-5xl sm:text-7xl tracking-widest mt-3 text-white">
            LA <span className="text-gradient-gold">GALERÍA</span>
          </h2>
          <p className="text-[#A0A0A0] text-lg mt-4 max-w-xl mx-auto">
            Resultados reales, clientes reales — la evidencia de que la calidad habla por sí sola.
          </p>
        </motion.div>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {siteConfig.gallery.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className={`relative overflow-hidden rounded-2xl group cursor-pointer ${
                i === 0 ? 'md:col-span-2 aspect-[16/9]' : 'aspect-square'
              }`}
            >
              <img
                src={item.src}
                alt={item.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Caption */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-medium">{item.alt}</p>
              </div>

              {/* Corner shine effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(135deg, rgba(201,168,76,0.15) 0%, transparent 50%)',
                }}
              />
            </motion.div>
          ))}
        </div>

        {/* Instagram CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-[#A0A0A0] mb-4">¿Quieres ver más? Síguenos en Instagram para contenido diario.</p>
          <a
            href={siteConfig.business.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 glass glass-hover px-8 py-4 rounded-full text-white font-semibold tracking-wide transition-all duration-300 hover:border-[#C9A84C]"
          >
            <FaInstagram size={20} className="text-[#C9A84C]" />
            {siteConfig.business.instagramHandle}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
