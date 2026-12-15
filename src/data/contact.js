import { FaGithub, FaLinkedin, FaTelegram } from 'react-icons/fa'
import { FiMail } from 'react-icons/fi'

export const EMAIL = 'sofigbazan21@gmail.com'

// Medios de contacto. `handle` es el texto que se muestra debajo del nombre.
// Si un link vuelve a ser LINK_..., la tarjeta se muestra como "Link pendiente".
export const CONTACT_LINKS = [
  { id: 'email', label: 'Email', href: `mailto:${EMAIL}`, handle: EMAIL, icon: FiMail },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/sofia-bazan', handle: 'in/sofia-bazan', icon: FaLinkedin },
  { id: 'github', label: 'GitHub', href: 'https://github.com/sofi-bazan', handle: '@sofi-bazan', icon: FaGithub },
  { id: 'telegram', label: 'Telegram', href: 'https://t.me/limon_sb', handle: '@limon_sb', icon: FaTelegram },
]
