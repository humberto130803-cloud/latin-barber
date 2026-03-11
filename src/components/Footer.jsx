import { FaInstagram, FaWhatsapp, FaHeart } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-[rgba(201,168,76,0.15)] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#C9A84C] bg-[#1a1a1a] flex items-center justify-center">
                <img
                  src="/logo.jpg"
                  alt="Latín Barber"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.parentNode.innerHTML = '<span style="font-family:Bebas Neue;color:#C9A84C;font-size:14px">LB</span>'
                  }}
                />
              </div>
              <div>
                <p className="font-heading text-xl tracking-widest text-white">LATÍN BARBER</p>
                <p className="text-[#A0A0A0] text-xs tracking-widest">LA BARBERÍA MÁS LATINA</p>
              </div>
            </div>
            <p className="text-[#A0A0A0] text-sm leading-relaxed">
              Experiencia premium de cuidado masculino en el corazón de El Cangrejo, Ciudad de Panamá.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading tracking-widest text-white mb-4 text-lg">NAVEGAR</h4>
            <ul className="space-y-2">
              {[
                { label: 'Servicios', href: '#servicios' },
                { label: 'Equipo', href: '#equipo' },
                { label: 'Galería', href: '#galeria' },
                { label: 'Reseñas', href: '#resenas' },
                { label: 'Ubicación', href: '#ubicacion' },
              ].map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-[#A0A0A0] hover:text-[#C9A84C] transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading tracking-widest text-white mb-4 text-lg">SERVICIOS</h4>
            <ul className="space-y-2">
              {['Corte de Cabello', 'Arreglo de Barba', 'Mechas', 'Arreglo de Cejas', 'Spa Facial', 'Manicure & Pedicure'].map((s) => (
                <li key={s}>
                  <span className="text-[#A0A0A0] text-sm">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading tracking-widest text-white mb-4 text-lg">CONTACTO</h4>
            <div className="space-y-3">
              <p className="text-[#A0A0A0] text-sm">Av. Eusebio A. Morales<br />El Cangrejo, Panamá</p>
              <a href={`tel:+507${siteConfig.business.phone.replace('-', '')}`} className="block text-[#C9A84C] text-sm hover:text-[#E5C97A] transition-colors">
                {siteConfig.business.phone}
              </a>
              <div className="flex gap-4 pt-2">
                <a
                  href={siteConfig.business.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A0A0A0] hover:text-[#C9A84C] transition-colors"
                  aria-label="Instagram"
                >
                  <FaInstagram size={22} />
                </a>
                <a
                  href={siteConfig.business.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A0A0A0] hover:text-[#25D366] transition-colors"
                  aria-label="WhatsApp"
                >
                  <FaWhatsapp size={22} />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[rgba(201,168,76,0.1)] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#A0A0A0]">
          <p>© {year} Latín Barber. Todos los derechos reservados.</p>
          <p className="flex items-center gap-1.5">
            Desarrollado por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A84C] hover:text-[#E5C97A] transition-colors font-medium"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
