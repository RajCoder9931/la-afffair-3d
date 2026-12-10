import React from 'react'

type Props = {
  children: React.ReactNode
  variant?: 'gold' | 'line'
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
  disabled?: boolean
  className?: string
  external?: boolean
}

/** The one button style of the site: a gold fill, or a hairline outline. */
export function Cta({ children, variant = 'gold', href, onClick, type = 'button', disabled, className = '', external }: Props) {
  const base =
    'group inline-flex items-center justify-center gap-3 whitespace-nowrap px-7 py-4 font-sans text-[11px] font-semibold uppercase tracking-[0.24em] transition-[background-color,color,border-color,transform] duration-150 ease-[var(--ease-luxe)] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50'
  const look =
    variant === 'gold'
      ? 'bg-gold text-night hover:bg-ivory'
      : 'border border-ivory/30 text-ivory hover:border-gold hover:text-gold'
  const cls = `${base} ${look} ${className}`
  if (href) {
    return (
      <a href={href} className={cls} onClick={onClick} {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {children}
      </a>
    )
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  )
}
