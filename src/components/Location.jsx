import { motion } from 'framer-motion'
import { FaWhatsapp, FaInstagram, FaMapMarkerAlt, FaPhone, FaClock } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Location() {
  return (
    <section id="ubicacion" className="py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A84C] text-sm font-semibold tracking-widest uppercase">Encuéntranos</span>
          <h2 className="font-heading text-5xl sm:text-7xl tracking-widest mt-3 text-white">
            NUESTRA <span className="text-gradient-gold">UBICACIÓN</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl overflow-hidden border border-[rgba(201,168,76,0.2)] relative"
            style={{ height: '450px' }}
          >
            {/* Fallback map image since embed may not work without API key */}
            <div className="w-full h-full relative">
              <img
                src="/post_11.jpg"
                alt="Ubicación de Latín Barber"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#0A0A0A]/60 flex items-center justify-center">
                <div className="text-center">
                  <FaMapMarkerAlt className="text-[#C9A84C] mx-auto mb-3" size={48} />
                  <p className="font-heading text-2xl text-white tracking-widest">LATÍN BARBER</p>
                  <p className="text-[#A0A0A0] mt-2">Av. Eusebio A. Morales</p>
                  <p className="text-[#A0A0A0]">El Cangrejo, Panamá</p>
                  <a
                    href="https://maps.google.com/?q=Avenida+Eusebio+A.+Morales+El+Cangrejo+Panama"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-4 bg-[#C9A84C] text-black font-semibold px-6 py-2 rounded-full text-sm hover:bg-[#E5C97A] transition-colors"
                  >
                    Abrir en Google Maps
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-6"
          >
            {/* Address */}
            <div className="glass rounded-2xl p-6 flex gap-4">
              <FaMapMarkerAlt className="text-[#C9A84C] flex-shrink-0 mt-1" size={20} />
              <div>
                <p className="font-semibold text-white mb-1">Dirección</p>
                <p className="text-[#A0A0A0]">{siteConfig.business.address}</p>
                <p className="text-[#A0A0A0] text-sm mt-1">
                  * Cerca de la Estación El Carmen del Metro de Panamá
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="glass rounded-2xl p-6 flex gap-4">
              <FaPhone className="text-[#C9A84C] flex-shrink-0 mt-1" size={20} />
              <div>
                <p className="font-semibold text-white mb-1">Teléfono / WhatsApp</p>
                <a
                  href={`tel:+507${siteConfig.business.phone.replace('-', '')}`}
                  className="text-[#C9A84C] hover:text-[#E5C97A] transition-colors font-semibold"
                >
                  {siteConfig.business.phone}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div className="glass rounded-2xl p-6">
              <div className="flex gap-4 mb-4">
                <FaClock className="text-[#C9A84C] flex-shrink-0 mt-1" size={20} />
                <p className="font-semibold text-white">Horario</p>
              </div>
              <div className="space-y-2 pl-9">
                {siteConfig.hours.map((h, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span className="text-[#A0A0A0]">{h.day}</span>
                    <span className={h.hours === 'Por confirmar' ? 'text-[#A0A0A0] italic' : 'text-white'}>
                      {h.hours}
                    </span>
                  </div>
                ))}
                <p className="text-[#A0A0A0] text-xs mt-3 italic">
                  * Horario completo por confirmar con el negocio.
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={siteConfig.business.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-3 bg-[#25D366] text-white font-bold py-4 rounded-2xl hover:bg-[#1fba56] transition-colors text-lg"
              >
                <FaWhatsapp size={22} />
                WhatsApp
              </a>
              <a
                href={siteConfig.business.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-3 glass glass-hover py-4 rounded-2xl text-white font-bold text-lg transition-all duration-300"
              >
                <FaInstagram size={22} className="text-[#C9A84C]" />
                Instagram
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
