import { Link } from 'react-router-dom'

type LiveProjectButtonProps = {
  to?: string
  href?: string
  label?: string
  className?: string
}

export function LiveProjectButton({
  to,
  href,
  label = 'Ver más',
  className = '',
}: LiveProjectButtonProps) {
  const classes = `inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] px-8 py-3 text-sm font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:px-10 sm:py-3.5 sm:text-base ${className}`

  if (to) {
    return (
      <Link to={to} className={classes}>
        {label}
      </Link>
    )
  }

  return (
    <a
      href={href || '#'}
      target={href?.startsWith('http') ? '_blank' : undefined}
      rel={href?.startsWith('http') ? 'noopener noreferrer' : undefined}
      className={classes}
    >
      {label}
    </a>
  )
}
