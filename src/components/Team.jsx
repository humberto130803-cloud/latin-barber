import { motion } from 'framer-motion'
import { FaInstagram, FaScissors } from 'react-icons/fa6'
import { siteConfig } from '../siteConfig'

const teamImages = ['/post_4.jpg', '/post_6.jpg', '/post_2.jpg', '/post_9.jpg', '/post_5.jpg']

export default function Team() {
  return (
    <section id="equipo" className="py-24 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 50% at 50% 50%, rgba(255,59,59,0.04) 0%, transparent 60%)',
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
          <span className="text-[#C9A84C] text-sm font-semibold tracking-widest uppercase">Los artistas</span>
          <h2 className="font-heading text-5xl sm:text-7xl tracking-widest mt-3 text-white">
            NUESTRO <span className="text-gradient-gold">EQUIPO</span>
          </h2>
          <p className="text-[#A0A0A0] text-lg mt-4 max-w-xl mx-auto">
            Maestros del arte del barbero, capacitados y apasionados por hacer que te veas y te sientas increíble.
          </p>
        </motion.div>

        {/* Team grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {siteConfig.team.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4] mb-3">
                <img
                  src={teamImages[i]}
                  alt={`${member.name} — Latín Barber`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent" />

                {/* Hover overlay */}
                <div className="absolute inset-0 glass opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <FaScissors className="text-[#C9A84C]" size={32} />
                </div>
              </div>

              <div className="text-center">
                <h3 className="font-heading text-xl tracking-widest text-white">{member.name}</h3>
                <p className="text-[#A0A0A0] text-sm">{member.role}</p>
                {member.handle && (
                  <a
                    href={`https://instagram.com/${member.handle.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#C9A84C] text-xs mt-1 hover:text-[#E5C97A] transition-colors"
                  >
                    <FaInstagram size={12} />
                    {member.handle}
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Join us card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 glass rounded-2xl p-8 text-center max-w-2xl mx-auto"
        >
          <span className="text-3xl">💅</span>
          <h3 className="font-heading text-3xl tracking-widest text-white mt-3 mb-2">¿ERES MANICURISTA?</h3>
          <p className="text-[#A0A0A0] mb-6">Estamos buscando profesionales para expandir nuestro equipo. ¡Únete a la familia de Latín Barber!</p>
          <a
            href={siteConfig.business.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#C9A84C] text-black font-bold px-6 py-3 rounded-full hover:bg-[#E5C97A] transition-colors"
          >
            Contáctanos
          </a>
        </motion.div>
      </div>
    </section>
  )
}
