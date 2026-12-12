import { waUrl, MSG_THERAPY } from '../lib/whatsapp'

type ContactButtonProps = {
  href?: string
  label?: string
  className?: string
}

export function ContactButton({
  href = waUrl(MSG_THERAPY),
  label = 'Agenda una sesión',
  className = '',
}: ContactButtonProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center rounded-full px-8 py-3 text-xs font-medium uppercase tracking-widest text-white outline outline-2 outline-white outline-offset-[-3px] transition-opacity duration-200 hover:opacity-90 sm:px-10 sm:py-3.5 sm:text-sm md:px-12 md:py-4 md:text-base ${className}`}
      style={{
        background:
          'linear-gradient(123deg, #18011F 7%, #B600A8 37%, #7621B0 72%, #BE4C00 100%)',
        boxShadow:
          '0px 4px 4px rgba(181, 1, 167, 0.25), inset 4px 4px 12px #7721B1',
      }}
    >
      {label}
    </a>
  )
}
