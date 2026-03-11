import { motion } from 'framer-motion'
import { FaStar, FaUsers, FaAward, FaMapMarkerAlt } from 'react-icons/fa'

const stats = [
  { icon: FaStar, value: '4.7', label: 'Calificación Google', color: '#C9A84C' },
  { icon: FaUsers, value: '500+', label: 'Clientes satisfechos', color: '#C9A84C' },
  { icon: FaAward, value: '5+', label: 'Años de experiencia', color: '#C9A84C' },
  { icon: FaMapMarkerAlt, value: 'El Cangrejo', label: 'Ciudad de Panamá', color: '#C9A84C' },
]

export default function TrustBar() {
  return (
    <section className="py-8 border-y border-[rgba(201,168,76,0.15)]" style={{ background: 'rgba(201,168,76,0.03)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center gap-2"
            >
              <stat.icon size={24} style={{ color: stat.color }} />
              <span className="font-heading text-3xl text-white tracking-widest">{stat.value}</span>
              <span className="text-[#A0A0A0] text-sm">{stat.label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
