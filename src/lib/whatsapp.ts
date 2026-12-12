export const WHATSAPP_NUMBER = '573012966467'

export const MSG_THERAPY =
  'Hola, me interesa conocer el proceso de tatuaje terapéutico en Marea Tattoo Studio.'

export const MSG_ELIXIR =
  'Hola, vi el Elixir Laminado Profesional en la web de Marea Tattoo y quiero información para comprarlo. ¿Está disponible y cuál es el precio?'

export function waUrl(message: string = MSG_THERAPY) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const MAPS_URL =
  'https://www.google.com/maps/search/Marea+Tattoo+Shop/@4.6663411,-74.1194166,17z'

export const MAPS_EMBED =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3976.593470346359!2d-74.11941660000001!3d4.6663410999999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e3f9bee8beebb15%3A0x1d2370d612522159!2sMarea%20Tattoo%20Shop!5e0!3m2!1ses!2sco!4v1759013411029!5m2!1ses!2sco'

export const INSTAGRAM = 'https://www.instagram.com/marea_tattooshop/'
export const FACEBOOK =
  'https://www.facebook.com/profile.php?id=61575251770353'
