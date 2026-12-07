// ⚠ Datos de muestra: confirmar con el cliente antes del lanzamiento (docs/03, «Lo que necesitamos del cliente»).
export const site = {
  name: 'Ko-Sama',
  tagline: 'Arquitectos',
  founded: 2014,
  city: 'Chiclayo',
  phone: '+51 978 100 062',
  whatsapp: '51978100062',
  email: 'hola@ko-sama.com',
  address: 'Chiclayo, Lambayeque, Perú',
  hours: 'Lunes a sábado, 9:00 a 18:00',
  instagram: 'https://instagram.com/kosama.pe',
  leadsEndpoint: import.meta.env.PUBLIC_LEADS_ENDPOINT ?? '/api/leads',
};

// ⚠ Titular del banco de datos para la política de privacidad (Ley 29733). Falta del cliente:
//   razón social, RUC y domicilio fiscal. Mientras sean null, la página no los muestra.
//   `retentionMonths`: plazo de conservación de leads que no contratan; borrador a confirmar.
export const legal = {
  businessName: null as string | null,
  ruc: null as string | null,
  fiscalAddress: null as string | null,
  privacyEmail: site.email,
  retentionMonths: 24,
  privacyUpdated: '2026-12-02',
};

export const whatsappLink = (text = 'Hola Ko-Sama, quiero conversar sobre un proyecto.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const stats = [
  { label: 'Años de obra', value: '10+' },
  { label: 'Obras entregadas', value: '120' },
  { label: 'Metros cuadrados construidos', value: '85 000' },
  { label: 'Regiones del norte', value: '4' },
];

// ⚠ Ciudades con obra entregada: muestra, confirmar con el cliente.
export const places = ['Chiclayo', 'Lambayeque', 'Piura', 'Trujillo', 'Cajamarca'];

export const clients = [
  { group: 'Viviendas', names: ['Familia Delgado', 'Familia Urbina', 'Residencial La Pradera', 'Condominio Los Sauces', 'Casa Pimentel Sur'] },
  { group: 'Empresas', names: ['Agroexportadora del Norte', 'Clínica del Pacífico', 'Hotel Costa del Sol', 'Grupo Inmobiliario Sipán', 'Colegio San Agustín'] },
  { group: 'Instituciones', names: ['Municipalidad de Pimentel', 'Universidad del Norte', 'Gobierno Regional de Lambayeque', 'Parroquia Santa María'] },
];

export const process = [
  { lead: 'Primero, el terreno.', text: 'Visitamos el lugar, medimos, leemos el suelo, el sol de la tarde y lo que ya existe. Sin esto no se dibuja nada.' },
  { lead: 'Después, el proyecto.', text: 'Anteproyecto con distribución, materiales y recorridos; presupuesto por partidas y planos para que sepas qué se construye y cuánto cuesta.' },
  { lead: 'Al final, la obra.', text: 'Construimos con nuestro equipo, supervisamos cada partida y te entregamos la obra con sus planos finales y un plan de mantenimiento.' },
];

// ⚠ Fundador: el público lo reconoce más por su nombre que por la marca. Falta del cliente:
//   - retrato (vertical 4:5, luz natural, idealmente en obra) → `portrait`
//   - formación y trayectoria para un tercer párrafo de `bio`
// Mientras no haya retrato, la página muestra una obra suya con pie de foto.
export const founder = {
  name: 'Jorge Guerrero',
  firstName: 'Jorge',
  title: 'Arquitecto',
  portrait: null as ImageMetadata | null,
  portraitAlt: 'Retrato de Jorge Guerrero',
  bio: [
    'Cuando en Chiclayo alguien recomienda a quién encargarle un proyecto, casi siempre dice un nombre: el de Jorge.',
    'Jorge Guerrero es arquitecto y fundó Ko-Sama en 2014. Desde entonces proyecta las casas, espacios de trabajo y espacios públicos del estudio y acompaña cada obra hasta la entrega: el criterio de la primera visita llega hasta el último detalle.',
  ],
};
