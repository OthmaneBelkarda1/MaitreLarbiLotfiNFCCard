import { useId, type ReactNode } from 'react'
import type { CategoryVisualId } from '../config/types'

/**
 * Original line illustrations for the practice areas, drawn in a fine
 * engraving style. Colours follow `currentColor` and the brand accents, so
 * they work on dark and light tiles. Replace with licensed photography via
 * `image` in business.ts when available.
 */

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round', strokeLinejoin: 'round', vectorEffect: 'non-scaling-stroke' } as const
const accent = 'var(--color-accent)'
const ice = 'var(--color-ice)'

/** Conseil: conversation bubbles, the § sign, a pen. */
function Counsel() {
  return (
    <g>
      <path d="M30 30h92a10 10 0 0 1 10 10v40a10 10 0 0 1-10 10H62l-16 14v-14H30a10 10 0 0 1-10-10V40a10 10 0 0 1 10-10Z" {...S} fill="currentColor" fillOpacity={0.04} />
      {[46, 58, 70].map((y, i) => (
        <path key={y} d={`M36 ${y}h${[72, 58, 40][i]}`} {...S} strokeOpacity={0.45} />
      ))}
      <path d="M118 64h46a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10h-6v12l-14-12h-26a10 10 0 0 1-10-10V74a10 10 0 0 1 10-10Z" {...S} style={{ fill: ice }} fillOpacity={0.12} />
      <text x="141" y="98" textAnchor="middle" fontSize="26" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight="600" style={{ fill: accent }}>
        §
      </text>
      <g transform="rotate(38 172 34)">
        <rect x="167" y="6" width="9" height="50" rx="3" {...S} />
        <path d="M167 56l4.5 12 4.5-12" {...S} style={{ fill: accent }} fillOpacity={0.5} />
        <path d="M167 16h9" {...S} strokeOpacity={0.5} />
      </g>
    </g>
  )
}

/** Contentieux: courthouse with columns, and a gavel. */
function Litigation() {
  const cols = [44, 62, 80, 98, 116]
  return (
    <g>
      <path d="M30 44 L84 18 L138 44 Z" {...S} fill="currentColor" fillOpacity={0.05} />
      <circle cx="84" cy="34" r="4" style={{ fill: accent }} fillOpacity={0.7} />
      <path d="M28 44h112M32 50h104" {...S} />
      {cols.map((x) => (
        <g key={x}>
          <path d={`M${x - 4} 50v52M${x + 4} 50v52`} {...S} />
          <path d={`M${x - 6} 54h12M${x - 6} 100h12`} {...S} strokeOpacity={0.5} />
        </g>
      ))}
      <path d="M28 104h112M22 112h124M16 120h136" {...S} />
      {/* Gavel */}
      <g transform="rotate(-32 166 92)">
        <rect x="150" y="70" width="34" height="16" rx="4" {...S} style={{ fill: ice }} fillOpacity={0.16} />
        <path d="M156 70v16M178 70v16" {...S} style={{ stroke: accent }} />
        <path d="M167 86v38" {...S} strokeWidth={2.2} />
      </g>
      <rect x="150" y="124" width="36" height="6" rx="2" {...S} style={{ fill: accent }} fillOpacity={0.35} />
    </g>
  )
}

/** Actes: contract with signature, wax seal, fountain pen. */
function Contracts() {
  return (
    <g>
      <g transform="rotate(-6 80 72)">
        <rect x="40" y="16" width="84" height="110" rx="6" {...S} fill="currentColor" fillOpacity={0.03} />
        <path d="M52 32h48" {...S} strokeWidth={2} />
        {[46, 54, 62, 70, 78, 86].map((y, i) => (
          <path key={y} d={`M52 ${y}h${i % 3 === 2 ? 40 : 60}`} {...S} strokeOpacity={0.4} />
        ))}
        <path d="M54 108c6-10 10 4 15-4s7 6 12 0 6 2 10-2" {...S} style={{ stroke: accent }} strokeWidth={1.6} />
        <path d="M52 114h46" {...S} strokeOpacity={0.35} />
      </g>
      {/* Seal */}
      <g>
        <path d="M134 110l-6 22 10-6 6 8 4-22" {...S} style={{ fill: accent }} fillOpacity={0.3} />
        <circle cx="140" cy="100" r="15" {...S} style={{ fill: accent }} fillOpacity={0.55} />
        <circle cx="140" cy="100" r="10" {...S} style={{ stroke: ice }} />
      </g>
      {/* Fountain pen */}
      <g transform="rotate(48 160 50)">
        <rect x="154" y="4" width="12" height="62" rx="5" {...S} />
        <path d="M154 66l6 22 6-22" {...S} style={{ fill: ice }} fillOpacity={0.3} />
        <path d="M160 74v8" {...S} />
        <path d="M154 20h12" {...S} style={{ stroke: accent }} />
      </g>
    </g>
  )
}

/** Suivi de dossier: folder stack, tabs, checklist. */
function Dossier() {
  return (
    <g>
      <path d="M48 38h28l8 9h56a6 6 0 0 1 6 6v62a6 6 0 0 1-6 6H48a6 6 0 0 1-6-6V44a6 6 0 0 1 6-6Z" {...S} strokeOpacity={0.4} transform="translate(14 -12)" />
      <path d="M48 38h28l8 9h56a6 6 0 0 1 6 6v62a6 6 0 0 1-6 6H48a6 6 0 0 1-6-6V44a6 6 0 0 1 6-6Z" {...S} strokeOpacity={0.7} transform="translate(7 -6)" />
      <path d="M48 38h28l8 9h56a6 6 0 0 1 6 6v62a6 6 0 0 1-6 6H48a6 6 0 0 1-6-6V44a6 6 0 0 1 6-6Z" {...S} fill="currentColor" fillOpacity={0.05} />
      {[66, 82, 98].map((y, i) => (
        <g key={y}>
          <rect x="56" y={y - 5} width="10" height="10" rx="2.5" {...S} style={i < 2 ? { fill: accent } : undefined} fillOpacity={i < 2 ? 0.55 : 0} />
          {i < 2 && <path d={`M58.5 ${y}l2 2 3.5-4`} {...S} style={{ stroke: ice }} />}
          <path d={`M74 ${y}h${[50, 40, 56][i]}`} {...S} strokeOpacity={0.45} />
        </g>
      ))}
      <rect x="128" y="30" width="10" height="22" rx="3" {...S} style={{ fill: ice }} fillOpacity={0.2} />
    </g>
  )
}

/** Règlement amiable: two parties converging to an agreement. */
function Mediation() {
  return (
    <g>
      <circle cx="74" cy="70" r="38" {...S} fill="currentColor" fillOpacity={0.04} />
      <circle cx="126" cy="70" r="38" {...S} style={{ fill: ice }} fillOpacity={0.1} />
      <path d="M100 41.6a38 38 0 0 1 0 56.8a38 38 0 0 1 0-56.8Z" style={{ fill: accent }} fillOpacity={0.45} stroke="none" />
      <circle cx="100" cy="70" r="11" {...S} style={{ fill: accent }} fillOpacity={0.85} />
      <path d="M95 70l3.5 3.5 6.5-7" {...S} style={{ stroke: ice }} strokeWidth={1.8} />
      <path d="M22 70h10M168 70h10" {...S} strokeOpacity={0.5} />
      <path d="M28 66l4 4-4 4M172 66l-4 4 4 4" {...S} strokeOpacity={0.5} />
    </g>
  )
}

const VISUALS: Record<CategoryVisualId, () => ReactNode> = {
  counsel: Counsel,
  litigation: Litigation,
  contracts: Contracts,
  dossier: Dossier,
  mediation: Mediation,
  generic: Counsel,
}

export default function CategoryVisual({ id, className = '' }: { id: CategoryVisualId; className?: string }) {
  const uid = useId().replace(/:/g, '')
  const Visual = VISUALS[id] ?? VISUALS.generic
  return (
    <svg viewBox="0 0 200 140" className={className} aria-hidden preserveAspectRatio="xMidYMid meet">
      <defs>
        <pattern id={`dots-${uid}`} width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.6" fill="currentColor" fillOpacity="0.22" />
        </pattern>
        <radialGradient id={`fade-${uid}`} cx="50%" cy="50%" r="60%">
          <stop offset="0.4" stopColor="#fff" />
          <stop offset="1" stopColor="#000" />
        </radialGradient>
        <mask id={`mask-${uid}`}>
          <rect width="200" height="140" fill={`url(#fade-${uid})`} />
        </mask>
      </defs>
      <rect width="200" height="140" fill={`url(#dots-${uid})`} mask={`url(#mask-${uid})`} />
      <Visual />
    </svg>
  )
}
