import { useId } from 'react'

/**
 * Emblem: scales of justice inside a fine seal ring, drawn on a 64×64 grid.
 * The geometry is exported so the PDF card (canvas) draws the very same mark.
 *
 * tone="color" → bronze → gold, for light backgrounds.
 * tone="light" → champagne → gold, for dark backgrounds.
 */

export const MARK_VIEWBOX = '0 0 64 64'
export const MARK_RATIO = 1

/** Stroked parts: [path, stroke width]. */
export const MARK_STROKES: [string, number][] = [
  // Seal ring
  ['M32 1.6a30.4 30.4 0 1 0 0.001 0Z', 1.3],
  // Column
  ['M32 15.5V47', 2.4],
  // Beam, gently arched
  ['M13.5 20.5Q32 15.8 50.5 20.5', 2.2],
  // Pan cords
  ['M14.5 20.5L9.2 34.5M14.5 20.5L19.8 34.5', 1.2],
  ['M49.5 20.5L44.2 34.5M49.5 20.5L54.8 34.5', 1.2],
]
/** Filled parts. */
export const MARK_FILLS: string[] = [
  // Finial
  'M32 9.2a2.6 2.6 0 1 0 0.001 0Z',
  // Pivot
  'M32 15.6a2 2 0 1 0 0.001 0Z',
  // Pans
  'M7.6 34.2H21.4Q14.5 43 7.6 34.2Z',
  'M42.6 34.2H56.4Q49.5 43 42.6 34.2Z',
  // Plinth
  'M26.5 46.4H37.5L40.5 50.6H23.5Z',
  'M21.5 51.6H42.5V53.4H21.5Z',
]

export const MARK_COLORS = {
  color: { from: '#7A5A2B', to: '#B8904A' },
  light: { from: '#F1E3BD', to: '#C6A15B' },
}

export default function BrandMark({
  tone = 'color',
  className = '',
  size,
}: {
  tone?: 'color' | 'light'
  className?: string
  /** Width in px. Omit to size with CSS. */
  size?: number
}) {
  const uid = useId().replace(/:/g, '')
  const c = MARK_COLORS[tone === 'light' ? 'light' : 'color']
  const fill = `url(#mk-${uid})`
  return (
    <svg viewBox={MARK_VIEWBOX} className={className} width={size} height={size} aria-hidden>
      <defs>
        <linearGradient id={`mk-${uid}`} gradientUnits="userSpaceOnUse" x1="10" y1="4" x2="54" y2="60">
          <stop offset="0" stopColor={c.from} />
          <stop offset="1" stopColor={c.to} />
        </linearGradient>
      </defs>
      {MARK_STROKES.map(([d, w]) => (
        <path key={d} d={d} fill="none" stroke={fill} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
      ))}
      {MARK_FILLS.map((d) => (
        <path key={d} d={d} fill={fill} />
      ))}
    </svg>
  )
}
