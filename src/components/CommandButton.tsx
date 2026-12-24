import type { ReactElement, ReactNode } from 'react'

interface CommandButtonProps {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
  className?: string
  fullWidth?: boolean
}

/**
 * CommandButton — §4: primary accent → accent-hover + translateY(-1px),
 * 160ms, no glow/shadow. Secondary outlined variant for secondary actions.
 */
export function CommandButton({
  href,
  children,
  variant = 'primary',
  className = '',
  fullWidth = false,
}: CommandButtonProps): ReactElement {
  const classes = ['btn', variant === 'primary' ? 'btn--primary' : 'btn--secondary', fullWidth ? 'btn--block' : '', className]
    .filter(Boolean)
    .join(' ')
  return (
    <a className={classes} href={href}>
      {children}
      <svg className="btn__arrow" viewBox="0 0 20 20" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 10h11m-5-5 5 5-5 5"/></svg>
    </a>
  )
}