import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function WhatsAppButton() {
  const url = `${siteConfig.business.whatsapp}?text=${encodeURIComponent(siteConfig.business.whatsappText)}`

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agenda por WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 w-16 h-16 rounded-full bg-[#25D366] flex items-center justify-center text-white"
      style={{ boxShadow: '0 4px 24px rgba(37,211,102,0.5), 0 2px 10px rgba(0,0,0,0.3)' }}
    >
      {/* Pulse ring */}
      <motion.div
        className="absolute inset-0 rounded-full bg-[#25D366]"
        animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <FaWhatsapp size={32} className="relative z-10" />
    </motion.a>
  )
}
