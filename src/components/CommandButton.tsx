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
    </a>
  )
}