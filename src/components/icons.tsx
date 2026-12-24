/**
 * Original inline SVG glyphs (DESIGN_SPEC.md §5 custom icon rule):
 * 24×24 viewBox, 1.5px stroke, square caps, miter joins, currentColor,
 * with a small alignment tick motif. No icon libraries, no emoji.
 */

import type { ReactElement, ReactNode, SVGProps } from 'react'

type GlyphProps = SVGProps<SVGSVGElement> & { title?: string }

function base(props: GlyphProps, children: ReactNode): ReactElement {
  const { title, ...rest } = props
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {children}
      <path d="M20 20h2v2h-2z" fill="currentColor" stroke="none" />
    </svg>
  )
}
export function MenuGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <path d="M3 7h18" />
      <path d="M3 12h18" />
      <path d="M3 17h10" />
      <path d="M16 17h5" />
    </>
  ))
}

export function CloseGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <path d="M5 5l14 14" />
      <path d="M19 5L5 19" />
      <path d="M11 11h2v2h-2z" />
    </>
  ))
}

export function PhoneGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <path d="M7 4h3l2 5-2.5 1.5a12 12 0 0 0 6 6L15 12l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 5 6a2 2 0 0 1 2-2z" />
      <path d="M9 9l2 2" />
    </>
  ))
}

export function MailGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <rect x="3" y="5" width="18" height="14" rx="1" />
      <path d="M3 7l9 6 9-6" />
      <path d="M8 19v-4" />
    </>
  ))
}

export function PinGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <path d="M12 21s7-6.1 7-11a7 7 0 1 0-14 0c0 4.9 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.5" />
      <path d="M12 3v2" />
    </>
  ))
}

export function ChevronGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <path d="M6 9l6 6 6-6" />
      <path d="M12 3v2" />
    </>
  ))
}

export function QrFinderGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <rect x="3" y="3" width="8" height="8" />
      <rect x="5" y="5" width="4" height="4" />
      <rect x="13" y="3" width="8" height="8" />
      <rect x="15" y="5" width="4" height="4" />
      <rect x="3" y="13" width="8" height="8" />
      <rect x="5" y="15" width="4" height="4" />
      <path d="M15 13h6v6h-6z" />
      <path d="M17 15h2v2h-2z" />
      <path d="M9 15h2v2H9z" />
    </>
  ))
}

export function PatientGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 21c0-3.9 3.1-6 7-6s7 2.1 7 6" />
      <path d="M10 12l2 2 4-4" />
    </>
  ))
}

export function ProfessionalGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 21c0-3.9 3.1-6 7-6s7 2.1 7 6" />
      <path d="M9 13h6" />
      <path d="M12 10v6" />
    </>
  ))
}

export function EmergencyGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <path d="M6 3h12l3 3v12l-3 3H6l-3-3V6l3-3z" />
      <path d="M12 8v8" />
      <path d="M8 12h8" />
      <path d="M9 17l2 2 4-4" />
    </>
  ))
}

export function QrProfileGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <rect x="3" y="3" width="18" height="18" />
      <rect x="6" y="6" width="4" height="4" />
      <rect x="14" y="6" width="4" height="4" />
      <rect x="6" y="14" width="4" height="4" />
      <path d="M16 14h2v2h-2z" />
    </>
  ))
}

export function BraceletGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <rect x="3" y="9" width="18" height="6" rx="3" />
      <path d="M9 9V6h6v3" />
      <path d="M12 12v4" />
      <path d="M10 16h4" />
    </>
  ))
}

export function DroneGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <rect x="9" y="9" width="6" height="6" />
      <path d="M9 12H3v3h6" />
      <path d="M15 12h6v3h-6" />
      <path d="M12 9V3h3v6" />
      <path d="M12 15v6h-3v-3" />
      <path d="M6 21l3-3" />
      <path d="M18 21l-3-3" />
    </>
  ))
}

export function MobileUnitGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <rect x="3" y="6" width="18" height="9" rx="1" />
      <path d="M7 6V4h10v2" />
      <circle cx="7.5" cy="17" r="2" />
      <circle cx="16.5" cy="17" r="2" />
      <path d="M12 15v4" />
    </>
  ))
}

export function TelemedicineGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <rect x="3" y="5" width="14" height="10" rx="1" />
      <path d="M8 15v3h8v-3" />
      <path d="M20 9v6" />
      <path d="M20 9c0 2-1 3-3 4s-3 2-3 4" />
    </>
  ))
}

export function PatientSafetyGlyph(props: GlyphProps): ReactElement {
  return base(props, (
    <>
      <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
      <path d="M9 12l2 2 4-4" />
    </>
  ))
}

export const SOLUTION_GLYPHS = {
  qr: QrProfileGlyph,
  bracelet: BraceletGlyph,
  drone: DroneGlyph,
  mobile: MobileUnitGlyph,
  telemedicine: TelemedicineGlyph,
  safety: PatientSafetyGlyph,
} as const