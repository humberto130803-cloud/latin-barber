import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const highlights = [
  'Equipo certificado y en capacitación continua',
  'Servicio completo de cuidado masculino en un solo lugar',
  'Ambiente premium, accesible para todos',
  'Atención personalizada según tu tipo de rostro',
  'Clientes internacionales y familias bienvenidos',
]

export default function About() {
  return (
    <section className="py-24 relative overflow-hidden isolate" style={{ WebkitTransform: 'translateZ(0)' }}>
      {/* Decorative glow */}
      <div
        className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(201,168,76,0.08) 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-2xl overflow-hidden aspect-[4/5]">
              <img
                src="/post_5.jpg"
                alt="Equipo de Latín Barber"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/60 to-transparent" />
            </div>

            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute -bottom-6 -right-6 glass rounded-2xl p-5 max-w-[200px]"
            >
              <p className="font-heading text-4xl text-[#C9A84C] leading-none">5+</p>
              <p className="text-white font-medium mt-1">Barberos expertos</p>
              <p className="text-[#A0A0A0] text-sm">capacitados y certificados</p>
            </motion.div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#C9A84C] text-sm font-semibold tracking-widest uppercase">Nuestra Historia</span>
            <h2 className="font-heading text-5xl sm:text-6xl tracking-widest mt-3 mb-6 text-white">
              DONDE EL<br />
              <span className="text-gradient-gold">ESTILO NACE</span>
            </h2>

            <p className="text-[#A0A0A0] text-lg leading-relaxed mb-6">
              En Latín Barber creemos que el cuidado personal masculino es un arte. Más que un corte, ofrecemos
              una <strong className="text-white">experiencia completa</strong> — desde el momento en que entras hasta que sales sintiéndote como una nueva versión de ti mismo.
            </p>

            <p className="text-[#A0A0A0] leading-relaxed mb-8">
              Ubicados en el corazón de El Cangrejo, nuestro equipo combina técnica, estilo y calidez humana.
              Somos <strong className="text-[#C9A84C]">LA BARBERÍA MÁS LATINA</strong> — y eso lo sentirás desde el primer minuto.
            </p>

            <ul className="space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex items-center gap-3 text-[#F0F0F0]"
                >
                  <FaCheckCircle className="text-[#C9A84C] flex-shrink-0" size={16} />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>

            <motion.a
              href={siteConfig.business.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="mt-10 inline-flex items-center gap-2 text-[#C9A84C] font-semibold tracking-wide hover:text-[#E5C97A] transition-colors group"
            >
              Conoce a nuestro equipo
              <span className="group-hover:translate-x-2 transition-transform duration-200">→</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
