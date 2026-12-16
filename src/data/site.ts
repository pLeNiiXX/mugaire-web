/**
 * Datos del negocio. Una sola fuente de verdad para NAP, horario y enlaces.
 * Verificados el 28/09/2026 en su ficha de Google, idealista y registros mercantiles.
 * Los campos vacíos no se muestran.
 */

export const SITE_URL = 'https://mugaire.com';

export const business = {
  name: 'Mugaire Real Estate & Home Staging',
  shortName: 'Mugaire',
  legalName: 'MUGAIRE REAL ESTATE SL',
  cif: 'B10755973',
  street: 'Antonio Fernández kalea, 11, bajo',
  postalCode: '48970',
  locality: 'Basauri',
  neighborhood: 'Arizgoiti',
  region: 'Bizkaia',
  country: 'ES',
  geo: { lat: 43.23807, lng: -2.8853344 },
  phone: '944 04 48 92',
  phoneE164: '+34944044892',
  email: 'hello@mugaire.com',
  /** Número de WhatsApp. Si está vacío, el botón no se pinta. */
  whatsapp: '',
  instagram: 'https://www.instagram.com/mugairerealestate/',
  idealista: 'https://www.idealista.com/pro/mugaire-real-estate-sl/',
  googleMaps: 'https://www.google.com/maps/place/Mugaire+Real+Estate+%26+Home+Staging/@43.23807,-2.8853344,17z',
  googleReviews: 'https://www.google.com/maps/place/Mugaire+Real+Estate+%26+Home+Staging/@43.23807,-2.8853344,17z',
  /** Valoración pública en Google, consultada el 28/09/2026. No se marca con schema. */
  rating: { value: '4,8', count: 25 },
  /** Zonas donde tienen o han tenido inmuebles */
  areas: ['Basauri', 'Bilbao', 'Etxebarri', 'Galdakao', 'Arrigorriaga', 'Zaratamo', 'Amorebieta-Etxano'],
};

/** Horario de la oficina (Google). Día 0 = domingo. Minutos desde medianoche. */
export const hours: { day: number; open: number; close: number }[] = [1, 2, 3, 4, 5].flatMap((day) => [
  { day, open: 9 * 60, close: 13 * 60 + 30 },
  { day, open: 16 * 60, close: 19 * 60 + 30 },
]);

export const hoursText = [
  { days: 'Lunes a viernes', time: '9:00–13:30 y 16:00–19:30' },
  { days: 'Sábados y domingos', time: 'Cerrado' },
];

export const nav = [
  { label: 'Home staging', href: '/home-staging/' },
  { label: 'Vender tu casa', href: '/vender-piso-basauri/' },
  { label: 'Propiedades', href: '/propiedades/' },
  { label: 'Guías', href: '/guias/' },
  { label: 'Nosotras', href: '/sobre-mugaire/' },
  { label: 'Contacto', href: '/contacto/' },
];

export const legalNav = [
  { label: 'Aviso legal', href: '/aviso-legal/' },
  { label: 'Privacidad', href: '/privacidad/' },
  { label: 'Cookies', href: '/cookies/' },
];

export const telHref = `tel:${business.phoneE164}`;
export const mailHref = `mailto:${business.email}`;
export const waHref = business.whatsapp ? `https://wa.me/${business.whatsapp.replace(/\D/g, '')}` : '';
