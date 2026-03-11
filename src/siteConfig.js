export const siteConfig = {
  business: {
    name: 'Latín Barber',
    tagline: 'LA BARBERÍA MÁS LATINA',
    description: 'Experiencia premium de cuidado masculino en el corazón de El Cangrejo, Panamá.',
    phone: '6603-9201',
    whatsapp: 'https://wa.me/50766039201',
    whatsappText: '¡Hola! Quiero agendar una cita en Latín Barber 💈',
    instagram: 'https://www.instagram.com/latinbarberpty/',
    instagramHandle: '@latinbarberpty',
    address: 'Avenida Eusebio A. Morales, El Cangrejo, Panamá',
    rating: 4.7,
    reviewCount: 3,
  },

  hours: [
    { day: 'Lunes', hours: 'Por confirmar' },
    { day: 'Martes', hours: '8:00 AM – 12:00 AM' },
    { day: 'Miércoles', hours: 'Por confirmar' },
    { day: 'Jueves', hours: 'Por confirmar' },
    { day: 'Viernes', hours: 'Por confirmar' },
    { day: 'Sábado', hours: 'Por confirmar' },
    { day: 'Domingo', hours: 'Por confirmar' },
  ],

  services: [
    {
      icon: '✂️',
      name: 'Corte de Cabello',
      description: 'El clásico elevado al arte. Precisión, estilo y una técnica impecable que refleja quién eres.',
      featured: true,
    },
    {
      icon: '🧔',
      name: 'Arreglo de Barba',
      description: 'Definición perfecta. Líneas limpias y un estilo que complementa tu fisionomía.',
      featured: true,
    },
    {
      icon: '🎨',
      name: 'Mechas',
      description: 'Tendencias de color con técnicas modernas. Uno de nuestros servicios más solicitados.',
      featured: true,
    },
    {
      icon: '👀',
      name: 'Arreglo de Cejas',
      description: 'El detalle que marca la diferencia. Forma y perfilado para un look completo.',
      featured: false,
    },
    {
      icon: '💆‍♂️',
      name: 'Spa Facial',
      description: 'Tratamientos faciales premium para revitalizar tu piel y dejarte con un aspecto fresco.',
      featured: false,
    },
    {
      icon: '💅',
      name: 'Manicure & Pedicure',
      description: 'Cuidado completo de manos y pies. Porque un hombre bien presentado cuida cada detalle.',
      featured: false,
    },
    {
      icon: '🌀',
      name: 'Control de Volumen',
      description: 'Tratamiento para rizos que suaviza el volumen sin alisar, para un estilo natural y manejable.',
      featured: false,
    },
    {
      icon: '🪒',
      name: 'Asesoría de Estilo',
      description: 'Consultoría personalizada según tu tipo de rostro para encontrar el corte ideal.',
      featured: false,
    },
  ],

  team: [
    { name: 'Gilberto', role: 'Barbero Experto', handle: null },
    { name: 'John', role: 'Especialista en Cortes', handle: null },
    { name: 'Wilson', role: 'Maestro Barbero', handle: null },
    { name: 'Luisito', role: 'Barbero & Estilista', handle: '@luisito_latinbarber' },
    { name: 'Temo', role: 'Barbero Senior', handle: null },
  ],

  reviews: [
    {
      name: 'Rebecca Cera',
      rating: 5,
      text: 'Amazing! My 9 year old son was treated as a Hollywood star, and he walked out looking like one 🤩 Thank you for the excellent service.',
      lang: 'en',
    },
    {
      name: 'Erick Sánchez',
      badge: 'Guía Local · 25 reseñas',
      rating: 5,
      text: 'Excelente atención y cortes, soy cliente frecuente y siempre todos son muy atentos, en especial Gilberto, John y Wilson.',
    },
    {
      name: 'Rubén Montilla',
      badge: 'Guía Local · 313 reseñas',
      rating: 5,
      text: 'Buena atención, buenos precios. ¡El equipo siempre está al día con las últimas tendencias y técnicas!',
    },
  ],

  faq: [
    {
      q: '¿Necesito cita previa?',
      a: 'Recomendamos agendar por WhatsApp para garantizar tu horario. También recibimos clientes sin cita según disponibilidad.',
    },
    {
      q: '¿Cuáles son sus servicios más populares?',
      a: 'Nuestros tres servicios más solicitados son el corte de cabello, el arreglo de barba y las mechas.',
    },
    {
      q: '¿Atienden a niños?',
      a: '¡Claro que sí! Atendemos a clientes de todas las edades con el mismo nivel de profesionalismo y cuidado.',
    },
    {
      q: '¿Cómo llego a Latín Barber?',
      a: 'Estamos ubicados en Avenida Eusebio A. Morales, El Cangrejo, Panamá. Puedes llegar en metro (Estación El Carmen) o en taxi/Uber.',
    },
    {
      q: '¿Tienen estacionamiento?',
      a: 'Hay opciones de estacionamiento en la zona. Entre semana puede ser limitado, por lo que recomendamos transporte público o aplicaciones de transporte.',
    },
  ],

  gallery: [
    { src: '/post_2.jpg', alt: 'Tu silla te espera en Latín Barber' },
    { src: '/post_4.jpg', alt: 'Servicio de calidad premium' },
    { src: '/post_5.jpg', alt: 'Equipo profesional capacitado' },
    { src: '/post_6.jpg', alt: 'Ambiente del local' },
    { src: '/post_9.jpg', alt: 'Asesoría de cortes según rostro' },
    { src: '/post_10.jpg', alt: 'Control de volumen y rizos' },
  ],

  mapEmbedUrl:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.8!2d-79.532!3d8.993!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8faca8dc6d6e5555%3A0x0!2sAvenida+Eusebio+A.+Morales%2C+El+Cangrejo%2C+Panama!5e0!3m2!1ses!2spa!4v1',
}
