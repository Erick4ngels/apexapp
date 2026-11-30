// Base de datos estructurada del Ecosistema Curado, Interdependiente y Red Social ÁPEX (20 Secciones Completas)

export const VERTICALS = [
  {
    id: 'medico',
    name: 'Médico y Salud',
    shortName: 'Salud',
    description: 'Farmacias y medicamentos, laboratorios clínicos, clínicas, especialistas, insumos y alquiler de equipos',
    subcategories: [
      'Farmacias y medicamentos',
      'Laboratorios clínicos y diagnóstico',
      'Clínicas y Médicos Afiliados',
      'Insumos médicos y descartables',
      'Alquiler y mantenimiento de equipos médicos',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Farmacia / Droguería Afiliada',
      'Laboratorio Clínico Verificado',
      'Clínica Afiliada',
      'Médico Especialista / Consulta',
      'Suplidora de Insumos Médicos',
      'Técnico Biomédico / Alquiler de Equipos'
    ]
  },
  {
    id: 'hogar',
    name: 'Hogar y Abasto',
    shortName: 'Hogar',
    description: 'Supermercados, fruterías y hortalizas, carnicería, charcutería, ferretería, electrodomésticos y técnicos',
    subcategories: [
      'Supermercado',
      'Fruterías y hortalizas',
      'Carnicería y charcutería',
      'Ferretería',
      'Electrodomésticos y mueblería',
      'Técnicos y afiliados',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Supermercado Aliado',
      'Frutería y Hortalizas Frescas',
      'Carnicería y Charcutería Verificada',
      'Ferretería',
      'Tienda de Electrodomésticos / Mueblería',
      'Albañilería Profesional',
      'Electricidad Residencial / Industrial',
      'Plomería y Pintura',
      'Técnico de Refrigeración y Línea Blanca'
    ]
  },
  {
    id: 'seguridad-industrial',
    name: 'Seguridad Industrial',
    shortName: 'Seguridad',
    description: 'Extintores, sistemas contra incendios, recarga normativa, EPP, uniformes y señalización obligatoria',
    subcategories: [
      'Extintores y sistemas contra incendios',
      'Recarga y mantenimiento normativo',
      'Botas, cascos y EPP',
      'Uniformes, dotación y señalización',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Empresa de Seguridad Contra Incendios',
      'Proveedor de EPP y Dotación Industrial',
      'Inspector / Técnico en Seguridad Industrial'
    ]
  },
  {
    id: 'automotriz',
    name: 'Automotriz',
    shortName: 'Automotriz',
    description: 'Lubricantes, fluidos, repuestos, accesorios, talleres, mantenimiento de flotas y grúas',
    subcategories: [
      'Lubricantes y fluidos',
      'Repuestos',
      'Accesorios',
      'Talleres y afiliados',
      'Compra y venta de vehículos',
      'Asesoría técnica de emergencia',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Taller Certificado',
      'Técnico Especialista en Mecánica',
      'Técnico Especialista en Electrónica Automotriz',
      'Tienda de Repuestos / Accesorios',
      'Servicio de Grúa y Auxilio Vial',
      'Concesionario / Vendedor Verificado'
    ]
  },
  {
    id: 'viajes-taxi',
    name: 'Viajes y taxi',
    shortName: 'Viajes y taxi',
    description: 'Servicio de taxi, traslados privados, encomiendas entre aliados, viajes interurbanos y aeropuertos',
    subcategories: [
      'Servicio de taxi y traslados',
      'Viajes interurbanos',
      'Traslado ejecutivo y aeropuertos',
      'Logística y envíos entre afiliados',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Conductor / Taxi Afiliado',
      'Línea o Empresa de Traslados',
      'Operador Logístico Aliado'
    ]
  },
  {
    id: 'restaurantes-comida-rapida',
    name: 'Restaurantes y comida rápida',
    shortName: 'Restaurantes',
    description: 'Restaurantes, comida rápida, cafés y postres abastecidos con insumos frescos verificados',
    subcategories: [
      'Restaurantes',
      'Comida rápida',
      'Cafés, Postres y Delivery',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Restaurante Aliado',
      'Local de Comida Rápida',
      'Cafetería / Cocina Afiliada'
    ]
  },
  {
    id: 'electronica',
    name: 'Electrónica',
    shortName: 'Electrónica',
    description: 'Telefonía, computación, redes, audio, soporte técnico electrónico y equipamiento comercial',
    subcategories: [
      'Telefonía y Accesorios',
      'Computación y Redes',
      'Audio y Video',
      'Servicio Técnico Electrónico',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Tienda de Electrónica Verificada',
      'Laboratorio Técnico Electrónico',
      'Especialista en Redes y Sistemas'
    ]
  },
  {
    id: 'belleza',
    name: 'Mujer y belleza',
    shortName: 'Belleza',
    description: 'Cosmética verificada, accesorios, spas, peluquería y especialistas a domicilio con insumos ÁPEX',
    subcategories: [
      'Cosmética',
      'Accesorios',
      'Spa y Afiliados',
      'Peluquería y Estética',
      'Servicio a Domicilio',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Spa Certificado',
      'Salón de Belleza / Peluquería',
      'Cosmetólogo(a) / Estilista Afiliado',
      'Distribuidor de Cosmética y Accesorios'
    ]
  },
  {
    id: 'ropa-zapatos',
    name: 'Ropa y Zapatos',
    shortName: 'Ropa y Zapatos',
    description: 'Moda y calzado para damas, caballeros, niños, juguetería infantil y dotación de uniformes',
    subcategories: [
      'Damas',
      'Caballeros',
      'Niños',
      'Juguetería infantil',
      'Ropa y calzado infantil',
      'Uniformes y dotación comercial',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Boutique Damas',
      'Tienda Caballeros',
      'Tienda Infantil y Juguetería',
      'Confección de Uniformes y Dotación',
      'Zapatería Aliada'
    ]
  },
  {
    id: 'fitness',
    name: 'Fitness',
    shortName: 'Fitness',
    description: 'Gimnasios, entrenadores personales, nutrición deportiva, suplementos y ropa fitness',
    subcategories: [
      'Gimnasios y centros de entrenamiento',
      'Entrenadores personales y clases',
      'Nutrición deportiva y suplementos',
      'Ropa y accesorios fitness',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Gimnasio / Box Afiliado',
      'Entrenador / Coach Certificado',
      'Tienda de Nutrición y Fitness'
    ]
  },
  {
    id: 'deportes',
    name: 'Deportes',
    shortName: 'Deportes',
    description: 'Venta de artículos deportivos, escuelas y academias, canchas, clubes e indumentaria',
    subcategories: [
      'Venta de artículos deportivos',
      'Escuelas y academias deportivas',
      'Canchas, clubes y torneos',
      'Indumentaria y calzado deportivo',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Tienda Deportiva Aliada',
      'Escuela / Academia Deportiva',
      'Club o Complejo Deportivo'
    ]
  },
  {
    id: 'mascotas',
    name: 'Mascotas',
    shortName: 'Mascotas',
    description: 'Clínicas veterinarias, insumos agropecuarios, peluquerías, juguetería y nutrición animal',
    subcategories: [
      'Clínicas veterinarias',
      'Insumos agropecuarios',
      'Peluquerías',
      'Juguetería de animales',
      'Alimentos y Nutrición',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Clínica Veterinaria Aliada',
      'Proveedor de Insumos Agropecuarios',
      'Peluquería y Estética Animal',
      'Tienda de Juguetería y Mascotas'
    ]
  },
  {
    id: 'turismo',
    name: 'Turismo',
    shortName: 'Turismo',
    description: 'A dónde ir hoy, rutas recreativas, excursiones, agencias y destinos nacionales',
    subcategories: [
      'A dónde ir',
      'Excursiones y Rutas',
      'Agencias y Operadores',
      'Destinos y Recreación',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Operador Turístico Afiliado',
      'Guía o Agencia Verificada',
      'Espacio Recreativo Aliado'
    ]
  },
  {
    id: 'hoteles-hospedaje',
    name: 'Hoteles y hospedaje',
    shortName: 'Hoteles',
    description: 'Hoteles, posadas, estancias temporales y alojamientos auditados con insumos ÁPEX',
    subcategories: [
      'Hoteles',
      'Posadas',
      'Alquiler Temporal y Estancias',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Hotel Aliado',
      'Posada Verificada',
      'Anfitrión / Alojamiento Afiliado'
    ]
  },
  {
    id: 'entretenimiento',
    name: 'Entretenimiento',
    shortName: 'Ocio',
    description: 'Eventos, válidas, billares, recreación familiar/infantil y clubes aliados',
    subcategories: [
      'Eventos y Válidas',
      'Billares y Recreación',
      'Niños y Recreación Familiar',
      'Clubes y Experiencias',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Productora de Eventos',
      'Sala de Billar / Centro Recreativo',
      'Espacio de Recreación Infantil'
    ]
  },
  {
    id: 'musica',
    name: 'Música',
    shortName: 'Música',
    description: 'Instrumentos, audio, grabación, mezcla, mastering, academias, bandas y sonido en vivo',
    subcategories: [
      'Instrumentos musicales y accesorios',
      'Audio, grabación, mezcla y mastering',
      'Clases y academias de música',
      'Estudios, bandas y presentaciones',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Tienda de Instrumentos y Audio',
      'Estudio / Ingeniero de Audio Afiliado',
      'Academia o Profesor de Música',
      'Banda / Artista / Productor Afiliado'
    ]
  },
  {
    id: 'licores',
    name: 'Licores',
    shortName: 'Licores',
    description: 'Destilados, vinos, cervezas y bodegones aliados certificados (+18)',
    subcategories: [
      'Destilados y Vinos',
      'Cervezas y Coctelería',
      'Bodegones Aliados',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Bodegón Aliado Certificado',
      'Distribuidor Oficial de Licores'
    ]
  },
  {
    id: 'bienes-raices',
    name: 'Bienes raíces',
    shortName: 'Bienes raíces',
    description: 'Compra y venta de inmuebles, ingenieros, arquitectos, constructoras y agentes afiliados',
    subcategories: [
      'Compra y venta de inmuebles',
      'Ingenieros y Arquitectos',
      'Agentes inmobiliarios Afiliados',
      'Alquiler y Proyectos',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Agente Inmobiliario Afiliado',
      'Ingeniero Afiliado',
      'Arquitecto Afiliado',
      'Constructora Verificada'
    ]
  },
  {
    id: 'reciclaje-ecologia',
    name: 'Reciclaje y ecología',
    shortName: 'Reciclaje',
    description: 'Contenedores comunitarios ÁPEX, acopio de aceites/plásticos/cartón y puntos ecológicos',
    subcategories: [
      'Contenedores y centros de acopio ÁPEX',
      'Reciclaje de aceites y fluidos',
      'Reciclaje de cartón, vidrio y plásticos',
      'Productos ecológicos y sostenibles',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Centro de Reciclaje Aliado',
      'Gestor Ambiental Verificado',
      'Marca Ecológica Afiliada'
    ]
  },
  {
    id: 'aportes-donaciones',
    name: 'Aportes y donaciones',
    shortName: 'Donaciones',
    description: 'Casas hogares, ancianatos, personas en abandono, solicitudes de ayuda y centros de acopio',
    subcategories: [
      'Casas hogares y ancianatos afiliados',
      'Personas en estado de abandono y vejez',
      'Solicitudes de ayuda de afiliados',
      'Centros de acopio y emergencias',
      'Mapa y locales'
    ],
    affiliateRoles: [
      'Casa Hogar / Ancianato Afiliado',
      'Centro de Acopio Verificado',
      'Aliado Donante / Gestor Social'
    ]
  }
];

export const QUALITY_FILTER_STAGES = [
  { id: 'interview', label: '1. Entrevista del Equipo de Calidad Total ÁPEX' },
  { id: 'technical', label: '2. Auditoría Técnica, Herramientas, EPP y Seguridad Industrial' },
  { id: 'warranty', label: '3. Abastecimiento Cruzado B2B y Garantía al Consumidor' },
  { id: 'seal', label: '4. Sello de Calidad Total Aprobado ÁPEX' }
];

const FULL_AUDIT = {
  interview: true,
  technical: true,
  warranty: true,
  seal: true,
  auditorNote: 'Auditado en calidad, seguridad industrial, cadena B2B y protección al consumidor.'
};

export const INITIAL_ALLIES_PROFILES = [
  {
    id: 'ally-medicare-apex',
    handle: '@medicareapex',
    brandName: 'Farmacia, Laboratorio y Clínicas MediCare',
    profileKind: 'store',
    verticalId: 'medico',
    subcategory: 'Farmacias y medicamentos',
    specialtyRole: 'Farmacia, Laboratorio Clínico y Alquiler de Equipos Médicos',
    city: 'Maracay, Aragua',
    bio: 'Medicamentos certificados, análisis de laboratorio, insumos hospitalarios y alquiler de equipos médicos calibrados.',
    logoUrl: 'https://images.unsplash.com/photo-1584982751601-97dcc096659c?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 414-9012233',
    email: 'atencion@medicareapex.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['Seguridad Industrial ÁPEX', 'ElectroPro (Ambulancias)', 'Dotación Uniformes ÁPEX'],
    b2bServicesOffered: 'Medicamentos, exámenes ocupacionales e insumos médicos para aliados y consumidores',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 1120,
    followers: []
  },
  {
    id: 'ally-frescos-abasto',
    handle: '@campoabastoapex',
    brandName: 'Campo & Corte Abasto Fresco',
    profileKind: 'store',
    verticalId: 'hogar',
    subcategory: 'Fruterías y hortalizas',
    specialtyRole: 'Frutería, Hortalizas, Carnicería, Charcutería y Técnicos',
    city: 'Maracay, Aragua',
    bio: 'Productos frescos del campo, cortes seleccionados y charcutería para hogares y restaurantes afiliados sin intermediarios.',
    logoUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 424-3109988',
    email: 'abasto@campoabasto.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['ElectroPro (Flota de camiones)', 'Seguridad Industrial ÁPEX', 'Reciclaje Orgánico ÁPEX'],
    b2bServicesOffered: 'Abastecimiento directo de frutas, hortalizas, carnes y charcutería a restaurantes y hoteles',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 890,
    followers: []
  },
  {
    id: 'ally-seguridad-total',
    handle: '@seguridadtotalapex',
    brandName: 'Protección & Extintores Seguridad Total',
    profileKind: 'store',
    verticalId: 'seguridad-industrial',
    subcategory: 'Extintores y sistemas contra incendios',
    specialtyRole: 'Sistemas Contra Incendios, Recarga Normativa y EPP',
    city: 'Maracay / Nacional',
    bio: 'Extintores certificados, recarga reglamentaria, botas de seguridad, cascos, señalización y dotación para todos los aliados ÁPEX.',
    logoUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 412-8801122',
    email: 'normativa@seguridadtotal.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['Dotación Textil ÁPEX', 'Talleres Automotrices ÁPEX'],
    b2bServicesOffered: 'Equipamiento obligatorio contra incendios y EPP para todos los comercios y técnicos ÁPEX',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 1340,
    followers: []
  },
  {
    id: 'ally-megafreeze',
    handle: '@megafreeze',
    brandName: 'Megafreeze & Taller ElectroPro',
    profileKind: 'store',
    verticalId: 'automotriz',
    subcategory: 'Lubricantes y fluidos',
    specialtyRole: 'Lubricantes, Refrigerantes, Repuestos y Taller Certificado',
    city: 'Maracay, Aragua',
    bio: 'Refrigerantes orgánicos, lubricantes sintéticos y taller automotriz que mantiene flotas, taxis, ambulancias y vehículos particulares.',
    logoUrl: 'https://images.unsplash.com/photo-1635437536607-b8572f443763?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 414-1470773',
    email: 'contacto@megafreeze.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['Seguridad Industrial ÁPEX', 'Reciclaje Aceites ÁPEX'],
    b2bServicesOffered: 'Fluidos, repuestos y mantenimiento de flotas de supermercados, clínicas y taxis',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 1450,
    followers: ['usr-1']
  },
  {
    id: 'ally-ruta-taxi',
    handle: '@trasladosapex',
    brandName: 'Traslados & Taxi Ejecutivo ÁPEX',
    profileKind: 'store',
    verticalId: 'viajes-taxi',
    subcategory: 'Servicio de taxi y traslados',
    specialtyRole: 'Taxi Seguro, Interurbanos y Encomiendas entre Aliados',
    city: 'Maracay / Nacional',
    bio: 'Unidades revisadas en talleres ÁPEX con fluidos y extintores certificados para traslados urbanos, interurbanos y entregas.',
    logoUrl: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 414-7712233',
    email: 'traslados@apex.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['Megafreeze & Taller ElectroPro', 'Seguridad Industrial ÁPEX'],
    b2bServicesOffered: 'Traslados de clientes, rutas turísticas y envíos internos de la red',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 740,
    followers: []
  },
  {
    id: 'ally-sabor-red',
    handle: '@saborredapex',
    brandName: 'Brasas & Café Red ÁPEX',
    profileKind: 'store',
    verticalId: 'restaurantes-comida-rapida',
    subcategory: 'Restaurantes',
    specialtyRole: 'Restaurante, Comida Rápida y Café con Insumos Verificados',
    city: 'Maracay, Aragua',
    bio: 'Cocina con frutas, hortalizas, carnes y charcutería de proveedores afiliados ÁPEX, con extintores y reciclaje al día.',
    logoUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 412-6630011',
    email: 'reservas@saborred.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['Campo & Corte Abasto Fresco', 'Seguridad Industrial ÁPEX', 'Reciclaje ÁPEX'],
    b2bServicesOffered: 'Alimentación para comensales, eventos de aliados y rutas de turismo',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 910,
    followers: []
  },
  {
    id: 'ally-tecno-lab',
    handle: '@tecnolabapex',
    brandName: 'TecnoLab Electrónica & Redes ÁPEX',
    profileKind: 'store',
    verticalId: 'electronica',
    subcategory: 'Servicio Técnico Electrónico',
    specialtyRole: 'Telefonía, Computación, Audio y Soporte Técnico Verificado',
    city: 'Maracay, Aragua',
    bio: 'Equipos electrónicos, redes, audio y reparación técnica con garantía para hogares, estudios de música y comercios afiliados.',
    logoUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 424-5098877',
    email: 'soporte@tecnolab.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['Seguridad Industrial ÁPEX', 'Reciclaje Electrónico ÁPEX'],
    b2bServicesOffered: 'Soporte técnico, puntos de venta, redes y audio para comercios y estudios',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 680,
    followers: []
  },
  {
    id: 'ally-aura-beauty',
    handle: '@aurabeautystudio',
    brandName: 'Aura Cosmética, Peluquería y Spa',
    profileKind: 'store',
    verticalId: 'belleza',
    subcategory: 'Cosmética',
    specialtyRole: 'Cosmética, Peluquería, Spa y Estilistas a Domicilio',
    city: 'Maracay, Aragua',
    bio: 'Cosmética certificada y servicios de belleza/peluquería en local y a domicilio usando productos verificados ÁPEX.',
    logoUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 412-4490122',
    email: 'citas@aurabeauty.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['Seguridad Industrial ÁPEX', 'Reciclaje de Envases ÁPEX'],
    b2bServicesOffered: 'Cosmética y tratamientos estéticos para clientes y salones afiliados',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 820,
    followers: []
  },
  {
    id: 'ally-moda-kids',
    handle: '@modakidsapex',
    brandName: 'Moda, Uniformes y Juguetería ÁPEX',
    profileKind: 'store',
    verticalId: 'ropa-zapatos',
    subcategory: 'Niños',
    specialtyRole: 'Damas, Caballeros, Niños, Juguetería y Uniformes',
    city: 'Maracay, Aragua',
    bio: 'Ropa y calzado para damas, caballeros y niños, juguetería infantil y dotación de uniformes para empresas afiliadas.',
    logoUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 414-3029911',
    email: 'ventas@modakids.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['Seguridad Industrial ÁPEX', 'TecnoLab ÁPEX'],
    b2bServicesOffered: 'Uniformes corporativos/escolares, moda y juguetería con puntos ÁPEX',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 760,
    followers: []
  },
  {
    id: 'ally-fit-center',
    handle: '@fitcenterapex',
    brandName: 'ÁPEX Fitness & Nutrición',
    profileKind: 'store',
    verticalId: 'fitness',
    subcategory: 'Gimnasios y centros de entrenamiento',
    specialtyRole: 'Gimnasio, Entrenadores y Nutrición Deportiva',
    city: 'Maracay, Aragua',
    bio: 'Entrenamiento supervisado, planes físicos y suplementación verificada con respaldo de salud y nutrición ÁPEX.',
    logoUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 412-9004411',
    email: 'hola@fitcenterapex.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['MediCare Salud ÁPEX', 'Seguridad Industrial ÁPEX'],
    b2bServicesOffered: 'Acondicionamiento físico, clases y nutrición para usuarios y aliados',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 650,
    followers: []
  },
  {
    id: 'ally-deportes-club',
    handle: '@deportesclubapex',
    brandName: 'Academia & Tienda Deportiva ÁPEX',
    profileKind: 'store',
    verticalId: 'deportes',
    subcategory: 'Venta de artículos deportivos',
    specialtyRole: 'Artículos Deportivos, Escuelas y Canchas Aliadas',
    city: 'Maracay, Aragua',
    bio: 'Equipamiento deportivo, formación en escuelas/academias e indumentaria certificada para jóvenes y adultos.',
    logoUrl: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 424-7118822',
    email: 'deportes@apex.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['MediCare Salud ÁPEX', 'Moda, Uniformes y Juguetería ÁPEX'],
    b2bServicesOffered: 'Artículos deportivos, escuelas formativas y torneos comunitarios',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 590,
    followers: []
  },
  {
    id: 'ally-vet-agro',
    handle: '@vetagroapex',
    brandName: 'Clínica Veterinaria, Peluquería y Agro ÁPEX',
    profileKind: 'store',
    verticalId: 'mascotas',
    subcategory: 'Clínicas veterinarias',
    specialtyRole: 'Clínica Veterinaria, Insumos Agropecuarios, Peluquería y Juguetería',
    city: 'Maracay, Aragua',
    bio: 'Atención veterinaria, peluquería canina/felina, juguetería de animales e insumos agropecuarios verificados.',
    logoUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 414-2289900',
    email: 'vetagro@apex.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['MediCare Insumos ÁPEX', 'Campo & Corte Abasto Fresco'],
    b2bServicesOffered: 'Salud animal, peluquería, juguetes e insumos agropecuarios',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 790,
    followers: []
  },
  {
    id: 'ally-turismo-rutas',
    handle: '@turismoapex',
    brandName: 'Rutas & Agencias Turismo ÁPEX',
    profileKind: 'store',
    verticalId: 'turismo',
    subcategory: 'A dónde ir',
    specialtyRole: 'A Dónde Ir, Excursiones, Agencias y Destinos Nacionales',
    city: 'Venezuela (Aragua / Mérida / Costa)',
    bio: 'Rutas locales y nacionales (Colonia Tovar, playas, Mérida) con paradas verificadas y paquetes de agencias aliadas.',
    logoUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 412-3005544',
    email: 'turismo@apex.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['Traslados & Taxi Ejecutivo ÁPEX', 'Brasas & Café Red ÁPEX'],
    b2bServicesOffered: 'Paquetes turísticos, rutas en carro particular y planes locales',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 860,
    followers: []
  },
  {
    id: 'ally-hotel-posada',
    handle: '@hotelesapex',
    brandName: 'Posadas & Hoteles Aliados ÁPEX',
    profileKind: 'store',
    verticalId: 'hoteles-hospedaje',
    subcategory: 'Posadas',
    specialtyRole: 'Hoteles, Posadas y Estancias Auditadas',
    city: 'Maracay / Mérida / Costa',
    bio: 'Alojamientos con seguridad industrial, limpieza y abastecimiento verificados dentro de la red ÁPEX.',
    logoUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 414-8821100',
    email: 'hospedaje@apex.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['Campo & Corte Abasto Fresco', 'Seguridad Industrial ÁPEX'],
    b2bServicesOffered: 'Hospedaje para viajeros, turistas y aliados en comisión de servicio',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 720,
    followers: []
  },
  {
    id: 'ally-ocio-eventos',
    handle: '@ocioapex',
    brandName: 'Recreación, Billares & Eventos ÁPEX',
    profileKind: 'store',
    verticalId: 'entretenimiento',
    subcategory: 'Billares y Recreación',
    specialtyRole: 'Eventos, Billares, Recreación Familiar e Infantil',
    city: 'Maracay, Aragua',
    bio: 'Espacios recreativos, billares, eventos y planes familiares/infantiles con seguridad y calidad verificada.',
    logoUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 424-6019933',
    email: 'eventos@apex.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['Sonido & Estudio ÁPEX', 'Brasas & Café Red ÁPEX', 'Seguridad Industrial ÁPEX'],
    b2bServicesOffered: 'Entretenimiento, billares, eventos y recreación con puntos ÁPEX',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 540,
    followers: []
  },
  {
    id: 'ally-musica-estudio',
    handle: '@musicaestudioapex',
    brandName: 'Estudio, Audio & Academia Música ÁPEX',
    profileKind: 'store',
    verticalId: 'musica',
    subcategory: 'Audio, grabación, mezcla y mastering',
    specialtyRole: 'Instrumentos, Mezcla/Mastering, Clases y Bandas',
    city: 'Maracay, Aragua',
    bio: 'Producción, grabación, mezcla y mastering profesional, clases de música, instrumentos y bandas afiliadas a ÁPEX.',
    logoUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 414-1470773',
    email: 'estudio@musicaapex.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['TecnoLab Electrónica & Redes ÁPEX', 'Seguridad Industrial ÁPEX'],
    b2bServicesOffered: 'Mezcla y mastering, producción musical, formación y presentaciones en eventos',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 880,
    followers: []
  },
  {
    id: 'ally-bodegon-selecto',
    handle: '@bodegonapex',
    brandName: 'Bodegón & Licores Certificados ÁPEX',
    profileKind: 'store',
    verticalId: 'licores',
    subcategory: 'Bodegones Aliados',
    specialtyRole: 'Destilados, Vinos, Cervezas y Bodegón Verificado (+18)',
    city: 'Maracay, Aragua',
    bio: 'Bebidas y licores de origen verificado para consumo responsable y eventos de aliados en la red ÁPEX.',
    logoUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 412-7740022',
    email: 'bodegon@apex.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['Seguridad Industrial ÁPEX', 'Reciclaje de Vidrio ÁPEX'],
    b2bServicesOffered: 'Suministro a restaurantes, hoteles, eventos y clientes mayores de edad',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 670,
    followers: []
  },
  {
    id: 'ally-inmobiliaria-ing',
    handle: '@bienesraicesapex',
    brandName: 'Proyectos, Ingeniería y Bienes Raíces ÁPEX',
    profileKind: 'store',
    verticalId: 'bienes-raices',
    subcategory: 'Ingenieros y Arquitectos',
    specialtyRole: 'Compra/Venta, Ingenieros, Arquitectos y Agentes',
    city: 'Maracay / Nacional',
    bio: 'Operaciones inmobiliarias, proyectos de ingeniería y arquitectura con técnicos y proveedores auditados por ÁPEX.',
    logoUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 414-5129900',
    email: 'inmuebles@apex.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['Campo & Corte Ferretería/Técnicos', 'Seguridad Industrial ÁPEX'],
    b2bServicesOffered: 'Asesoría inmobiliaria, inspección técnica y adecuación de locales aliados',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 790,
    followers: []
  },
  {
    id: 'ally-eco-contenedores',
    handle: '@reciclajeapex',
    brandName: 'Contenedores & Reciclaje Ecológico ÁPEX',
    profileKind: 'store',
    verticalId: 'reciclaje-ecologia',
    subcategory: 'Contenedores y centros de acopio ÁPEX',
    specialtyRole: 'Contenedores Comunitarios, Aceites Usados y Reciclaje con Puntos',
    city: 'Maracay / Nacional',
    bio: 'Red de contenedores y centros de acopio en comunidades y comercios para reciclar y ganar puntos canjeables en ÁPEX.',
    logoUrl: 'https://images.unsplash.com/photo-1532996168158-0dc45a4d4dc2?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1532996168158-0dc45a4d4dc2?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 412-9981144',
    email: 'ecologia@apex.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['Traslados & Taxi Ejecutivo ÁPEX', 'Seguridad Industrial ÁPEX'],
    b2bServicesOffered: 'Recolección ecológica para talleres, restaurantes, hogares y urbanizaciones',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 950,
    followers: []
  },
  {
    id: 'ally-aportes-social',
    handle: '@donacionesapex',
    brandName: 'Red Social de Aportes y Acopio ÁPEX',
    profileKind: 'store',
    verticalId: 'aportes-donaciones',
    subcategory: 'Casas hogares y ancianatos afiliados',
    specialtyRole: 'Casas Hogares, Ancianatos, Personas en Abandono y Centros de Acopio',
    city: 'Venezuela',
    bio: 'Canal solidario para apoyar casas hogares, ancianatos, personas en abandono, solicitudes de afiliados y emergencias.',
    logoUrl: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=400&q=80',
    bannerUrl: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=80',
    phone: '+58 414-1470773',
    email: 'aportes@apex.com',
    status: 'approved',
    qualityApproved: true,
    b2bSuppliers: ['MediCare Salud ÁPEX', 'Campo & Corte Abasto Fresco', 'Moda, Uniformes y Juguetería ÁPEX'],
    b2bServicesOffered: 'Recepción y entrega de donaciones, apoyo a ancianatos y acopio ante siniestros',
    ecoRecyclingEnabled: true,
    qualityAudit: FULL_AUDIT,
    pointsEarnedByAlly: 600,
    followers: []
  }
];

function buildDefaultItem(id, allyId, verticalId, subcategory, itemType, name, spec, price, buyerPoints, imgUrl) {
  return {
    id,
    allyId,
    verticalId,
    subcategory,
    itemType,
    name,
    spec,
    images: [imgUrl],
    price,
    consumerPromoPercent: 8,
    dealerDiscountPercent: 20,
    stock: 25,
    buyerPoints,
    sellerPoints: Math.max(15, Math.round(buyerPoints * 0.45)),
    qrSerial: `APX-${id.toUpperCase()}`,
    qualityApproved: true,
    trackingRule: {
      enabled: true,
      intervalDays: 60,
      intervalKm: 0,
      checkupQuestion: '¿Cómo evalúas la calidad y atención recibida en este aliado ÁPEX?',
      reminderLabel: 'Seguimiento de calidad y puntos ÁPEX'
    },
    techSpecs: {
      gradeOrMaterial: spec,
      normOrCert: 'Sello de Calidad Total ÁPEX • Cadena Entrelazada',
      presentation: 'Disponible en red ÁPEX',
      lifespan: 'Garantía verificada'
    },
    recommendation: {
      idealFor: 'Consumidores particulares y comercios/profesionales de la red ÁPEX.',
      difference: 'Respaldo de calidad, puntos inteligentes y economía circular.'
    }
  };
}

export const INITIAL_ECOSYSTEM_ITEMS = [
  buildDefaultItem('item-1', 'ally-medicare-apex', 'medico', 'Laboratorios clínicos y diagnóstico', 'service', 'Perfil de Laboratorio + Consulta Médica Verificada', 'Diagnóstico clínico y atención afiliada', 32.0, 160, 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-2', 'ally-frescos-abasto', 'hogar', 'Fruterías y hortalizas', 'product', 'Combo Fresco: Frutas, Hortalizas y Corte Seleccionado', 'Directo del productor al hogar y restaurantes aliados', 22.0, 110, 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-3', 'ally-seguridad-total', 'seguridad-industrial', 'Extintores y sistemas contra incendios', 'product', 'Extintor PQS 10 Lbs + Señalización Normativa', 'Requerimiento obligatorio para locales y aliados ÁPEX', 42.0, 210, 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-4', 'ally-megafreeze', 'automotriz', 'Lubricantes y fluidos', 'product', 'Refrigerante Orgánico Megafreeze OAT 50/50 (Galón)', 'Premezclado • -37°C a 129°C • Particulares y talleres', 18.5, 95, 'https://images.unsplash.com/photo-1635437536607-b8572f443763?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-5', 'ally-ruta-taxi', 'viajes-taxi', 'Servicio de taxi y traslados', 'service', 'Traslado Urbano / Interurbano con Unidad Auditada', 'Vehículo verificado en taller ÁPEX con extintor al día', 15.0, 75, 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-6', 'ally-sabor-red', 'restaurantes-comida-rapida', 'Restaurantes', 'product', 'Combo Ejecutivo Restaurante Aliado ÁPEX', 'Preparado con insumos frescos de aliados verificados', 12.0, 60, 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-7', 'ally-tecno-lab', 'electronica', 'Servicio Técnico Electrónico', 'service', 'Diagnóstico y Soporte Técnico Electrónico / Redes', 'Equipos, computación, audio y soporte para hogares y red', 20.0, 100, 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-8', 'ally-aura-beauty', 'belleza', 'Cosmética', 'product', 'Kit Facial Vitamina C + Ácido Hialurónico', 'Uso personal, peluquerías y estilistas afiliados', 28.0, 140, 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-9', 'ally-moda-kids', 'ropa-zapatos', 'Niños', 'product', 'Combo Ropa Infantil / Juguetería / Dotación', 'Moda, juguetes y uniformes verificados ÁPEX', 24.0, 120, 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-10', 'ally-fit-center', 'fitness', 'Gimnasios y centros de entrenamiento', 'service', 'Pase Mensual Entrenamiento + Plan Nutricional', 'Centro fitness afiliado con respaldo de salud', 30.0, 150, 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-11', 'ally-deportes-club', 'deportes', 'Venta de artículos deportivos', 'product', 'Equipamiento y Formación Deportiva ÁPEX', 'Artículos deportivos y academias afiliadas', 26.0, 130, 'https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-12', 'ally-vet-agro', 'mascotas', 'Clínicas veterinarias', 'service', 'Consulta Veterinaria, Peluquería o Juguetería Mascotas', 'Clínica veterinaria, insumos agropecuarios y cuidado animal', 18.0, 90, 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-13', 'ally-turismo-rutas', 'turismo', 'A dónde ir', 'service', 'Ruta Guiada / Paquete Turístico con Respaldo ÁPEX', 'Escapadas locales y nacionales con paradas verificadas', 35.0, 175, 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-14', 'ally-hotel-posada', 'hoteles-hospedaje', 'Posadas', 'service', 'Estadía en Hotel o Posada Aliada ÁPEX', 'Hospedaje auditado en seguridad y calidad', 48.0, 240, 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-15', 'ally-ocio-eventos', 'entretenimiento', 'Billares y Recreación', 'service', 'Pase de Recreación / Billar / Evento Aliado', 'Espacios recreativos y familiares verificados', 14.0, 70, 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-16', 'ally-musica-estudio', 'musica', 'Audio, grabación, mezcla y mastering', 'service', 'Sesión de Grabación, Mezcla, Mastering o Clase Musical', 'Estudios, audio profesional, instrumentos y formación', 40.0, 200, 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-17', 'ally-bodegon-selecto', 'licores', 'Bodegones Aliados', 'product', 'Selección Bodegón Aliado Certificado (+18)', 'Destilados, vinos y cervezas con respaldo ÁPEX', 25.0, 125, 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-18', 'ally-inmobiliaria-ing', 'bienes-raices', 'Ingenieros y Arquitectos', 'service', 'Avalúo, Proyecto de Ingeniería o Asesoría Inmobiliaria', 'Profesionales y agentes verificados por ÁPEX', 50.0, 250, 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-19', 'ally-eco-contenedores', 'reciclaje-ecologia', 'Contenedores y centros de acopio ÁPEX', 'service', 'Punto Ecológico / Recolección de Reciclables ÁPEX', 'Recicla y suma puntos ecológicos canjeables', 5.0, 30, 'https://images.unsplash.com/photo-1532996168158-0dc45a4d4dc2?auto=format&fit=crop&w=800&q=80'),
  buildDefaultItem('item-20', 'ally-aportes-social', 'aportes-donaciones', 'Casas hogares y ancianatos afiliados', 'service', 'Aporte Solidario para Casas Hogares y Ancianatos', 'Canal directo para donaciones y centros de acopio', 10.0, 50, 'https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=800&q=80')
];

export const INITIAL_VERIFIED_POSTS = [
  {
    id: 'post-1',
    userId: 'usr-1',
    userName: 'Carlos Mendoza',
    userHandle: '@carlosm_apex',
    orderId: 'ORD-4012',
    itemId: 'item-4',
    itemName: 'Refrigerante Orgánico Megafreeze OAT 50/50 (Galón)',
    allyName: 'Megafreeze & Taller ElectroPro',
    rating: 5,
    caption: 'Excelente resultado en tráfico pesado; la temperatura se mantiene estable.',
    mediaType: 'image',
    mediaUrl: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80',
    likes: [],
    baseLikes: 12,
    createdAt: 'Hace 2 días'
  }
];
