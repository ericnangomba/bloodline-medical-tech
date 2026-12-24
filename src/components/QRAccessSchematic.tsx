import type { ReactElement } from 'react'

interface QRAccessSchematicProps {
  className?: string
}

/**
 * QRAccessSchematic — §3 signature: original inline SVG QR finder pattern
 * connected by hairlines to a dossier outline with field labels only
 * (Allergies, Blood type, Emergency contact) and values shown as "—".
 * No patient data. Caption: "Conceptual schematic · no patient data".
 */
export function QRAccessSchematic({ className = '' }: QRAccessSchematicProps): ReactElement {
  return (
    <div className={['schematic', className].filter(Boolean).join(' ')}>
      <svg
        className="schematic__svg"
        viewBox="0 0 320 196"
        role="img"
        aria-label="Conceptual schematic of a QR code linking to a medical dossier with three field labels and no patient data"
      >
        <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
          <rect x="16" y="16" width="72" height="72" />
          <rect x="24" y="24" width="14" height="14" />
          <rect x="24" y="70" width="4" height="4" />
          <rect x="24" y="78" width="14" height="4" />
          <rect x="42" y="70" width="4" height="14" />
          <rect x="80" y="16" width="8" height="8" />
          <rect x="80" y="40" width="4" height="4" />
          <rect x="100" y="16" width="4" height="4" />
          <path d="M16 16v72M88 16v72M16 88h72" />
          <rect x="232" y="16" width="72" height="72" />
          <rect x="240" y="24" width="14" height="14" />
          <rect x="240" y="70" width="4" height="4" />
          <rect x="240" y="78" width="14" height="4" />
          <rect x="258" y="70" width="4" height="14" />
          <rect x="300" y="16" width="8" height="8" />
          <rect x="300" y="40" width="4" height="4" />
          <rect x="320" y="16" width="4" height="4" />
          <path d="M232 16v72M304 16v72M232 88h72" />
          <path d="M88 52h28v32H88z" />
          <path d="M96 60h12v12H96z" />
          <path d="M116 60h4v12h-4z" />
          <path d="M140 28h52v52h-52z" />
          <path d="M148 36h36v36h-36z" />
          <path d="M156 44h20v20h-20z" />
          <path d="M156 60h20M156 68h20M156 76h12" />
          <path d="M88 52h-16M88 52v-16" />
          <path d="M140 54h-14" />
          <path d="M140 90h-14" />
          <path d="M232 52h-14" />
          <path d="M232 90h-14" />
          <path d="M140 28v-14M140 80v14" />
          <path d="M232 28v-14" />
        </g>
        <g fill="none" stroke="var(--bl-signal-text)" strokeWidth="1.5" strokeLinecap="square">
          <path d="M88 52h16" />
          <path d="M140 40h-14M140 64h-14M140 88h-14" />
          <path d="M232 40h-14M232 64h-14M232 88h-14" />
        </g>
        <g fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace" fontSize="9" fill="currentColor">
          <text x="148" y="58">Allergies —</text>
          <text x="148" y="76">Blood type —</text>
          <text x="148" y="94">Emergency contact —</text>
        </g>
      </svg>
      <p className="schematic__caption">Conceptual schematic · no patient data</p>
    </div>
  )
}