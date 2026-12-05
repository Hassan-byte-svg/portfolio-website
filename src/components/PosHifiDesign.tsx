/**
 * POS high-fidelity sections as real HTML — selectable text matching BABER AUTOS screens.
 */

import type { ReactNode } from 'react'
import { CaseStudyScreen } from './CaseStudyScreen'

const accent = '#F49A4E'
const accentDark = '#E07A2F'
const accentMid = '#F5B46A'
const accentLight = '#F8C98A'
const accentSoft = '#FFF3E0'
const ink = '#1a1a1a'
const muted = '#666666'
const line = '#E8E8E8'
const canvas = '#F0F0F0'
const dash = '#E8D4FF'
const FIGMA_ASSETS = '/assets/images/projects/pde-auto-group/figma'

function PillLabel({ children }: { children: string }) {
  return (
    <h3 className="text-center">
      <span
        className="inline-block rounded-full px-8 py-2 text-[28px] font-semibold tracking-[-0.02em] sm:text-[34px]"
        style={{ background: accentSoft, color: accent }}
      >
        {children}
      </span>
    </h3>
  )
}

function DashedBox({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={`rounded-[16px] border border-dashed p-3 sm:p-4 ${className}`}
      style={{ borderColor: dash }}
    >
      {children}
    </div>
  )
}

const btnColors = [accent, accentMid, accentLight, '#C8C8C8'] as const
const softBtnColors = ['#F8D2A8', '#FADDB8', '#FCE8D0', '#E5E5E5'] as const

function SolidBtn({
  bg,
  icon,
  label = 'Button Sample',
  soft,
}: {
  bg: string
  icon?: boolean
  label?: string
  soft?: boolean
}) {
  return (
    <button
      type="button"
      className="inline-flex min-w-[118px] items-center justify-center gap-1.5 rounded-[10px] px-3.5 py-2 text-[12px] font-semibold shadow-sm"
      style={{ background: bg, color: soft ? muted : '#fff' }}
    >
      {icon ? (
        <span className="text-[14px] leading-none" aria-hidden="true">
          +
        </span>
      ) : null}
      {label}
    </button>
  )
}

function OutlineBtn({ color }: { color: string }) {
  return (
    <button
      type="button"
      className="min-w-[118px] rounded-[10px] border bg-white px-3.5 py-2 text-[12px] font-semibold"
      style={{ borderColor: color, color }}
    >
      Button Sample
    </button>
  )
}

function Fab({ bg }: { bg: string }) {
  return (
    <button
      type="button"
      className="flex h-9 w-9 items-center justify-center rounded-full text-[18px] font-semibold text-white shadow-sm"
      style={{ background: bg }}
      aria-label="Add"
    >
      +
    </button>
  )
}

function Avatar({
  size,
  label,
  tone = 'warm',
}: {
  size: number
  label: string
  tone?: 'warm' | 'cool'
}) {
  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full text-white shadow-sm"
      style={{
        width: size,
        height: size,
        fontSize: Math.max(11, size * 0.28),
        fontWeight: 600,
        background:
          tone === 'warm'
            ? 'linear-gradient(145deg, #F5B46A 0%, #E07A2F 100%)'
            : 'linear-gradient(145deg, #7EB8E8 0%, #3B6FA0 100%)',
      }}
      aria-hidden="true"
    >
      {label}
    </div>
  )
}

function GridIcon({ color = 'currentColor' }: { color?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="8" height="8" rx="1.5" stroke={color} strokeWidth="1.8" />
      <rect x="13" y="3" width="8" height="8" rx="1.5" stroke={color} strokeWidth="1.8" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" stroke={color} strokeWidth="1.8" />
      <rect x="13" y="13" width="8" height="8" rx="1.5" stroke={color} strokeWidth="1.8" />
    </svg>
  )
}

function UserIcon({ color = 'currentColor' }: { color?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" stroke={color} strokeWidth="1.8" />
      <path d="M5 19c1.5-3.5 4-5 7-5s5.5 1.5 7 5" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function MonitorIcon({ color = 'currentColor' }: { color?: string }) {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="12" rx="2" stroke={color} strokeWidth="1.8" />
      <path d="M8 20h8M12 17v3" stroke={color} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function Field({
  label,
  value,
  border,
  type = 'text',
}: {
  label: string
  value?: string
  border: string
  type?: 'text' | 'password'
}) {
  return (
    <label className="block w-full max-w-[200px] text-[11px]" style={{ color: muted }}>
      {label}
      <input
        readOnly
        type={type}
        value={value ?? ''}
        placeholder={value ? undefined : ' '}
        className="mt-1 w-full rounded-[8px] border bg-white px-2.5 py-2 text-[12px] text-[#222]"
        style={{ borderColor: border }}
      />
    </label>
  )
}

function TableSample({ mutedRow }: { mutedRow?: boolean }) {
  return (
    <div
      className="grid w-full max-w-[280px] grid-cols-4 gap-2 rounded-[8px] px-2.5 py-2 text-[11px]"
      style={{ background: mutedRow ? '#F3F3F3' : '#fff', color: ink }}
    >
      <span>123456</span>
      <span>Spoiler</span>
      <span>23</span>
      <span>14,000</span>
    </div>
  )
}

function MenuChip({
  label,
  icon,
  state,
}: {
  label: string
  icon: 'grid' | 'user' | 'monitor'
  state: 'idle' | 'hover' | 'active'
}) {
  const styles =
    state === 'active'
      ? { background: accent, color: '#fff' }
      : state === 'hover'
        ? { background: '#EFEFEF', color: ink }
        : { background: '#fff', color: muted }
  const Icon = icon === 'grid' ? GridIcon : icon === 'user' ? UserIcon : MonitorIcon
  return (
    <div
      className="inline-flex min-w-[120px] items-center justify-between gap-3 rounded-[8px] px-2.5 py-2 text-[12px] font-medium"
      style={styles}
    >
      <span>{label}</span>
      <Icon color={state === 'active' ? '#fff' : muted} />
    </div>
  )
}

export function ComponentsKit() {
  return (
    <section className="mx-auto max-w-[1180px] px-5 py-12 sm:px-8">
      <PillLabel>Components</PillLabel>
      <CaseStudyScreen plate="#fafafa" radius={20} className="mt-8 overflow-visible">
        <div className="space-y-5 rounded-[20px] bg-white p-4 shadow-sm sm:p-6 lg:p-8">
          {/* Row 1 — button families */}
          <div className="grid gap-4 lg:grid-cols-5">
            <DashedBox>
              <div className="flex flex-col gap-2">
                {btnColors.map((c) => (
                  <SolidBtn key={c} bg={c} />
                ))}
              </div>
            </DashedBox>
            <DashedBox>
              <div className="flex flex-col gap-2">
                {btnColors.map((c) => (
                  <OutlineBtn key={`o-${c}`} color={c} />
                ))}
              </div>
            </DashedBox>
            <DashedBox>
              <div className="flex flex-col gap-2">
                {btnColors.map((c) => (
                  <SolidBtn key={`i-${c}`} bg={c} icon />
                ))}
              </div>
            </DashedBox>
            <DashedBox>
              <div className="flex flex-wrap items-center gap-3">
                {btnColors.map((c) => (
                  <Fab key={`f-${c}`} bg={c} />
                ))}
              </div>
            </DashedBox>
            <DashedBox>
              <div className="flex flex-col gap-2">
                {softBtnColors.map((c) => (
                  <SolidBtn key={`s-${c}`} bg={c} soft />
                ))}
              </div>
            </DashedBox>
          </div>

          {/* Row 2 — header, nav chips, avatars */}
          <div className="grid gap-4 lg:grid-cols-[1.2fr_0.9fr_0.7fr]">
            <DashedBox>
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-[18px] font-semibold" style={{ color: ink }}>
                  Dashboard
                </p>
                <button
                  type="button"
                  className="rounded-[8px] px-3 py-1.5 text-[12px] font-semibold text-white"
                  style={{ background: accent }}
                >
                  + New Bill
                </button>
                <span className="text-[#999]" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M6 9a6 6 0 0112 0c0 7 3 7 3 7H3s3 0 3-7" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
                    <path d="M10 19a2 2 0 004 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="text-[#999]" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
                    <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                </span>
                <Avatar size={34} label="SA" />
              </div>
            </DashedBox>
            <DashedBox>
              <div className="flex flex-col gap-2">
                <MenuChip label="Dashboard" icon="grid" state="idle" />
                <MenuChip label="Dashboard" icon="grid" state="hover" />
                <MenuChip label="Dashboard" icon="grid" state="active" />
              </div>
            </DashedBox>
            <DashedBox>
              <div className="flex items-end justify-center gap-6">
                <div className="flex flex-col items-center gap-2">
                  <Avatar size={28} label="SA" />
                  <Avatar size={40} label="SA" />
                  <Avatar size={56} label="SA" />
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Avatar size={28} label="AH" tone="cool" />
                  <Avatar size={40} label="AH" tone="cool" />
                  <Avatar size={56} label="AH" tone="cool" />
                </div>
              </div>
            </DashedBox>
          </div>

          {/* Row 3 — inputs + table */}
          <div className="grid gap-4 lg:grid-cols-3">
            <DashedBox>
              <div className="flex flex-col gap-3">
                <Field label="Customer Name" border="#222" />
                <Field label="Customer Name" border="#CFCFCF" />
                <Field label="Customer Name" border={accent} />
                <Field label="Customer Name" value="Ahmed Rux" border={accent} />
              </div>
            </DashedBox>
            <DashedBox>
              <div className="flex flex-col gap-3">
                <Field label="Username" border="#222" />
                <Field label="Username" border="#CFCFCF" />
                <Field label="Username" border={accent} />
                <Field label="Username" value="Ahmed Rux" border={accent} />
              </div>
            </DashedBox>
            <div className="grid gap-4">
              <DashedBox>
                <div className="flex flex-col gap-3">
                  <Field label="Password/PIN" border="#222" type="password" />
                  <Field label="Password/PIN" value="••••••••" border={accent} type="password" />
                </div>
              </DashedBox>
              <DashedBox>
                <div className="flex flex-col gap-2">
                  <TableSample />
                  <TableSample mutedRow />
                </div>
              </DashedBox>
            </div>
          </div>

          {/* Row 4 — menus + actions */}
          <div className="grid gap-4 lg:grid-cols-4">
            <DashedBox>
              <div className="flex flex-col gap-2">
                <MenuChip label="Profile" icon="user" state="idle" />
                <MenuChip label="Profile" icon="user" state="hover" />
                <MenuChip label="Profile" icon="user" state="active" />
              </div>
            </DashedBox>
            <DashedBox>
              <div className="flex flex-col gap-2">
                <SolidBtn bg={accent} icon label="+ New Bill" />
                <button
                  type="button"
                  className="inline-flex min-w-[118px] items-center justify-center gap-1.5 rounded-[10px] border bg-white px-3.5 py-2 text-[12px] font-semibold"
                  style={{ borderColor: accent, color: accent }}
                >
                  + New Bill
                </button>
                <button
                  type="button"
                  className="inline-flex min-w-[118px] items-center justify-center gap-1.5 rounded-[10px] px-3.5 py-2 text-[12px] font-semibold text-white"
                  style={{ background: accent }}
                >
                  ✈ Message
                </button>
              </div>
            </DashedBox>
            <DashedBox>
              <div className="flex flex-col gap-2">
                {[accent, accentMid, accentLight].map((c) => (
                  <button
                    key={`add-${c}`}
                    type="button"
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-[10px] px-3.5 py-2.5 text-[12px] font-semibold text-white"
                    style={{ background: c }}
                  >
                    + Add Item
                  </button>
                ))}
              </div>
            </DashedBox>
            <DashedBox>
              <div className="flex flex-col gap-2">
                <MenuChip label="Appearance" icon="monitor" state="idle" />
                <MenuChip label="Appearance" icon="monitor" state="hover" />
                <MenuChip label="Appearance" icon="monitor" state="active" />
              </div>
            </DashedBox>
          </div>
        </div>
      </CaseStudyScreen>
    </section>
  )
}

const BABER_LOGO = '/assets/images/projects/pde-auto-group/baber-autos-logo.png'
const logoOrange = '#E8A15B'

/**
 * Official BABER AUTOS mark — car + speed-B wordmark + AUTOS.
 * Prefer the brand PNG; SVG fallback keeps the same layout if the asset fails.
 */
function BaberLogo({
  className = 'mb-3 px-1',
  height = 44,
}: {
  className?: string
  height?: number
}) {
  const width = Math.round(height * 2.4)
  return (
    <div className={`flex w-full justify-center ${className}`}>
      <img
        src={BABER_LOGO}
        alt="BABER AUTOS"
        width={width}
        height={height}
        draggable={false}
        className="block object-contain object-center"
        style={{ width: '100%', maxWidth: width, height: 'auto', aspectRatio: '2.4 / 1' }}
        onError={(event) => {
          event.currentTarget.style.display = 'none'
          const sibling = event.currentTarget.nextElementSibling
          if (sibling instanceof HTMLElement) sibling.style.display = 'block'
        }}
      />
      <svg
        viewBox="0 0 240 100"
        width={width}
        height={height}
        className="mx-auto hidden"
        style={{ width: '100%', maxWidth: width, height: 'auto' }}
        role="img"
        aria-label="BABER AUTOS"
      >
        <g fill="none" stroke={logoOrange} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M28 38c18-16 48-22 78-18 22 3 42 12 58 22l18-6 8 10-14 8c2 4 3 8 2 12H40c-2-6-4-12-6-18l-10 4 4-14z" />
          <path d="M52 54h108" />
          <path d="M168 42l14-10M186 48l12-6" />
        </g>
        <g fill={logoOrange}>
          <path d="M18 62h10v22H18z" />
          <path d="M18 62h18c6 0 10 3 10 8s-4 8-10 8H28v6h-10V62zm10 4v8h7c3 0 5-1.5 5-4s-2-4-5-4h-7z" />
          <path d="M52 62h10l8 22h-10l-1.2-4H55l-1.2 4H44l8-22zm3.2 12h4.6L58 66l-2.8 8z" />
          <path d="M78 62h18c7 0 12 4 12 11s-5 11-12 11H78V62zm10 6v10h7c3.5 0 6-2 6-5s-2.5-5-6-5h-7z" />
          <path d="M116 62h10v16h14v6h-24V62z" />
          <path d="M148 62h10l8 22h-10l-1.2-4h-5.6L148 84h-10l8-22zm3.2 12h4.6L154 66l-2.8 8z" />
        </g>
        <line x1="48" y1="92" x2="88" y2="92" stroke={logoOrange} strokeWidth="2" strokeLinecap="round" />
        <text
          x="120"
          y="96"
          textAnchor="middle"
          fill={logoOrange}
          fontSize="12"
          fontFamily="system-ui, sans-serif"
          fontWeight="500"
          letterSpacing="0.28em"
        >
          AUTOS
        </text>
        <line x1="152" y1="92" x2="192" y2="92" stroke={logoOrange} strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  )
}

const navIcons: Record<string, ReactNode> = {
  Dashboard: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="13" y="3" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="3" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="13" y="13" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  Bills: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="5" width="16" height="14" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8 10h8M8 14h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  Customers: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="3.5" stroke="currentColor" strokeWidth="1.8" />
      <path d="M5 19c1.5-3.5 4-5 7-5s5.5 1.5 7 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  Item: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 8l8-4 8 4v8l-8 4-8-4V8z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M12 12v8M4 8l8 4 8-4" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  Sales: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 16l5-5 4 3 7-8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M15 6h5v5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Messages: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 6h14a2 2 0 012 2v7a2 2 0 01-2 2H9l-4 3v-3H5a2 2 0 01-2-2V8a2 2 0 012-2z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  ),
}

function TabletShell({
  src,
  alt,
}: {
  src: string
  alt: string
}) {
  return (
    <figure className="mx-auto w-full max-w-[682px]">
      <img
        src={src}
        alt={alt}
        width={682}
        height={497}
        loading="lazy"
        className="block h-auto w-full"
      />
    </figure>
  )
}

function AppChrome({
  active,
  children,
  title = 'Dashboard',
}: {
  active: string
  children: ReactNode
  title?: string
}) {
  const nav = ['Dashboard', 'Bills', 'Customers', 'Item', 'Sales', 'Messages'] as const

  return (
    <div className="flex min-h-[380px] text-left sm:min-h-[420px]">
      <aside className="flex w-[104px] shrink-0 flex-col border-r bg-white px-1.5 py-3 sm:w-[140px] sm:px-2.5" style={{ borderColor: line }}>
        <BaberLogo height={48} className="mb-3 px-0.5" />
        <nav className="flex flex-col">
          {nav.map((item, index) => {
            const isActive = item === active || (active === 'Inventory' && item === 'Item')
            return (
              <div key={item}>
                {index > 0 ? <div className="mx-1 h-px" style={{ background: line }} /> : null}
                <div
                  className="my-0.5 flex items-center justify-between gap-1 rounded-[8px] px-1.5 py-2 text-[9px] font-medium sm:text-[11px]"
                  style={
                    isActive
                      ? { background: accent, color: '#fff' }
                      : { color: '#777', background: 'transparent' }
                  }
                >
                  <span className="truncate">{item}</span>
                  <span className="shrink-0 opacity-90">{navIcons[item]}</span>
                </div>
              </div>
            )
          })}
        </nav>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="flex items-center gap-2 border-b bg-white px-3 py-2.5" style={{ borderColor: line }}>
          <p className="min-w-0 flex-1 truncate text-[13px] font-semibold sm:text-[15px]" style={{ color: ink }}>
            {title}
          </p>
          <button
            type="button"
            className="rounded-[8px] px-2.5 py-1.5 text-[10px] font-semibold text-white sm:text-[11px]"
            style={{ background: accent }}
          >
            + New Bill
          </button>
          <span className="hidden text-[#999] sm:inline" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M6 9a6 6 0 0112 0c0 7 3 7 3 7H3s3 0 3-7" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
              <path d="M10 19a2 2 0 004 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </span>
          <span className="hidden text-[#999] sm:inline" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.7" />
              <path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.4 1.4M17 17l1.4 1.4M5.6 18.4L7 17M17 7l1.4-1.4" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            </svg>
          </span>
          <Avatar size={26} label="SA" />
        </header>
        <div className="p-2.5 sm:p-3">{children}</div>
      </div>
    </div>
  )
}

function SearchField({ placeholder = 'Search' }: { placeholder?: string }) {
  return (
    <div
      className="flex items-center gap-1.5 rounded-[8px] border bg-white px-2 py-1 text-[9px] sm:text-[10px]"
      style={{ borderColor: line, color: '#999' }}
    >
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M20 20l-3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <span>{placeholder}</span>
    </div>
  )
}

function FeatureBlock({
  title,
  body,
  imageFirst = false,
  image,
}: {
  title: string
  body: string
  imageFirst?: boolean
  image: string
}) {
  return (
    <div
      className="mx-auto grid max-w-[1180px] items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:gap-12"
    >
      <div className={imageFirst ? 'lg:order-2' : undefined}>
        <h3 className="text-[26px] font-semibold sm:text-[32px]" style={{ color: accent }}>
          {title}
        </h3>
        <p className="mt-3 max-w-[420px] text-[15px] font-light leading-[1.75]" style={{ color: muted }}>
          {body}
        </p>
      </div>
      <div className={imageFirst ? 'lg:order-1' : undefined}>
        <TabletShell
          src={`${FIGMA_ASSETS}/${image}`}
          alt={`${title} tablet interface`}
        />
      </div>
    </div>
  )
}

export function LoginScreen() {
  return (
    <div className="flex min-h-[380px] text-left sm:min-h-[420px]">
      <div
        className="flex w-[42%] shrink-0 flex-col items-center justify-center gap-4 px-3 py-6 sm:px-5"
        style={{ background: accentSoft }}
      >
        <svg viewBox="0 0 200 140" className="h-auto w-full max-w-[180px]" aria-hidden="true">
          <rect x="28" y="48" width="88" height="58" rx="6" fill="#fff" stroke="#1a1a1a" strokeWidth="2" />
          <rect x="38" y="58" width="48" height="30" rx="3" fill="#F49A4E" opacity="0.85" />
          <circle cx="58" cy="38" r="14" fill="#1a1a1a" />
          <path d="M44 72h28v28H44z" fill="#2F80ED" />
          <circle cx="148" cy="52" r="16" fill="#1a1a1a" />
          <path d="M128 70h40v46h-40z" fill="#F5A623" />
          <path d="M136 70v-10h24v10" fill="#27AE60" />
          <rect x="10" y="110" width="180" height="8" rx="2" fill="#E8E8E8" />
        </svg>
        <p className="max-w-[160px] text-center text-[11px] font-semibold leading-snug sm:text-[12px]" style={{ color: ink }}>
          Effortlessly manage inventory, sales and track customers.
        </p>
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
          <span className="h-1.5 w-1.5 rounded-full bg-[#D0D0D0]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#D0D0D0]" />
        </div>
      </div>
      <div className="relative flex min-w-0 flex-1 flex-col items-center justify-center bg-white px-4 py-6 sm:px-8">
        <span
          className="absolute right-3 top-3 flex h-7 w-7 items-center justify-center rounded-[6px] border text-[11px] font-semibold text-[#888]"
          style={{ borderColor: line }}
          aria-hidden="true"
        >
          A
        </span>
        <BaberLogo height={56} className="mb-5" />
        <p className="text-[10px] font-semibold tracking-[0.12em] text-[#777]">LOGIN TO CONTINUE</p>
        <div className="mt-5 w-full max-w-[220px] space-y-3">
          <div
            className="rounded-[8px] border px-3 py-2.5 text-[12px] text-[#999]"
            style={{ borderColor: ink }}
          >
            Username
          </div>
          <div
            className="rounded-[8px] border px-3 py-2.5 text-[12px] text-[#999]"
            style={{ borderColor: ink }}
          >
            Password/Pin
          </div>
          <button
            type="button"
            className="w-full rounded-[8px] py-2.5 text-[13px] font-semibold text-white"
            style={{ background: accent }}
          >
            Login
          </button>
          <p className="text-center text-[10px] font-medium" style={{ color: '#2F80ED' }}>
            Need Help? Contact Administrator
          </p>
        </div>
      </div>
    </div>
  )
}

export function DashboardScreen() {
  return (
    <AppChrome active="Dashboard" title="Dashboard">
      <div className="rounded-[12px] bg-white p-2 shadow-sm">
        <p className="mb-1.5 text-[10px] font-medium" style={{ color: ink }}>
          Statistics
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {['', '', ''].map((_, i) => (
            <div key={i} className="h-12 rounded-[10px]" style={{ background: canvas }} />
          ))}
        </div>
      </div>

      <div className="mt-2 grid grid-cols-2 gap-2">
        <div className="rounded-[12px] bg-white p-2 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-medium">Total Sales</p>
            <span className="rounded-[6px] border px-1.5 py-0.5 text-[8px]" style={{ borderColor: line, color: muted }}>
              Months ▾
            </span>
          </div>
          <div className="mt-2 flex h-[72px] items-end gap-1">
            {[36, 58, 44, 72, 52, 80].map((h, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-0.5">
                <div
                  className="w-full rounded-t-[3px]"
                  style={{ height: `${h}%`, background: i % 2 === 0 ? accentLight : accent }}
                />
                <span className="text-[7px] text-[#999]">Mar 0{i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[12px] bg-white p-2 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-medium">Total Income</p>
            <span className="rounded-[6px] border px-1.5 py-0.5 text-[8px]" style={{ borderColor: line, color: muted }}>
              Months ▾
            </span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <div
              className="relative h-14 w-14 shrink-0 rounded-full"
              style={{
                background: `conic-gradient(${accentLight} 0 47%, ${accentMid} 47% 60%, ${accentDark} 60% 97%, #eee 97% 100%)`,
              }}
            >
              <div className="absolute inset-[18%] flex items-center justify-center rounded-full bg-white text-[8px] font-semibold">
                Rs 10k
              </div>
            </div>
            <ul className="space-y-0.5 text-[8px] text-[#666]">
              <li>
                <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full" style={{ background: accentLight }} />
                Repairing 47%
              </li>
              <li>
                <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full" style={{ background: accentMid }} />
                Tyres 13%
              </li>
              <li>
                <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full" style={{ background: accentDark }} />
                Detailing 37%
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-2 grid grid-cols-[1.35fr_0.85fr] gap-2">
        <div className="rounded-[12px] bg-white p-2 shadow-sm">
          <p className="text-[10px] font-medium">Product with reducing sales</p>
          <table className="mt-1 w-full text-[8px]">
            <thead>
              <tr className="text-left text-[#999]">
                {['Category', 'Item Code', 'Item Name', 'Size', 'Qty'].map((h) => (
                  <th key={h} className="py-0.5 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Instalments', '1234', 'Spoiler', 'M', '12'],
                ['Instalments', '1235', 'Sidekits', 'L', '8'],
                ['Safety', '2201', 'Helmet', 'L', '4'],
              ].map((row) => (
                <tr key={row.join('-')} className="border-t" style={{ borderColor: line }}>
                  {row.map((cell, i) => (
                    <td key={cell + i} className="py-0.5">
                      {i === 0 ? (
                        <span className="inline-flex items-center gap-1">
                          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
                          {cell}
                        </span>
                      ) : (
                        cell
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="rounded-[12px] bg-white p-2 shadow-sm">
          <p className="text-[10px] font-medium">Low Stock</p>
          <table className="mt-1 w-full text-[8px]">
            <thead>
              <tr className="text-left text-[#999]">
                <th className="py-0.5 font-medium">Item Code</th>
                <th className="py-0.5 font-medium">Item Name</th>
                <th className="py-0.5 font-medium">Qty</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['9001', 'Oil Filter', '0'],
                ['9002', 'Brake Pad', '3'],
                ['9003', 'Spark Plug', '2'],
                ['9004', 'Air Filter', '2'],
              ].map((row) => (
                <tr key={row[0]} className="border-t" style={{ borderColor: line }}>
                  <td className="py-0.5">{row[0]}</td>
                  <td className="py-0.5">{row[1]}</td>
                  <td className="py-0.5 font-semibold" style={{ color: accent }}>
                    {row[2]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AppChrome>
  )
}

export function BillsScreen() {
  const bills = [
    ['94657382', '18/03/24', '09:45', 'Rs 60k'],
    ['94657381', '17/03/24', '14:20', 'Rs 22k'],
    ['94657380', '16/03/24', '11:05', 'Rs 15k'],
    ['94657379', '15/03/24', '16:40', 'Rs 41k'],
  ]
  return (
    <AppChrome active="Bills" title="Bills">
      <div className="grid grid-cols-[1.15fr_0.85fr] gap-2">
        <div className="rounded-[12px] bg-white p-2 shadow-sm">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="text-[10px] font-medium">List</p>
            <SearchField />
          </div>
          <table className="w-full text-[8px]">
            <thead>
              <tr className="text-left text-[#999]">
                {['Bill no', 'Date', 'Time', 'Total Sales', ''].map((h) => (
                  <th key={h || 'more'} className="py-0.5 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {bills.map((row, i) => (
                <tr
                  key={row[0]}
                  className="border-t"
                  style={{
                    borderColor: line,
                    background: i === 0 ? accent : undefined,
                    color: i === 0 ? '#fff' : ink,
                  }}
                >
                  {row.map((cell) => (
                    <td key={cell} className="py-1 pl-0.5">
                      {cell}
                    </td>
                  ))}
                  <td className="pr-1 text-right">⋮</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="rounded-[12px] bg-white p-2 shadow-sm">
          <div className="flex items-center gap-2">
            <Avatar size={28} label="SA" />
            <div>
              <p className="text-[10px] font-semibold">Sara Ahmed</p>
              <p className="text-[8px] text-[#888]">+92 331 5229416</p>
            </div>
          </div>
          <div className="mt-2 rounded-[10px] border p-2" style={{ borderColor: line }}>
            <BaberLogo height={28} className="mb-1" />
            <p className="mt-1 text-[8px] text-[#888]">Bill No: 94657382</p>
            <div className="mt-2 space-y-1 text-[8px]">
              <div className="flex justify-between">
                <span>Item Name</span>
                <span>Tyre</span>
              </div>
              <div className="flex justify-between">
                <span>Item No</span>
                <span>907854</span>
              </div>
              <div className="flex justify-between">
                <span>Issue Date</span>
                <span>18/03/24</span>
              </div>
              <div className="flex justify-between border-t pt-1" style={{ borderColor: line }}>
                <span>Amount</span>
                <span>50k</span>
              </div>
              <div className="flex justify-between">
                <span>Tax</span>
                <span>10k</span>
              </div>
              <p className="pt-1 text-center text-[10px] font-semibold" style={{ color: accent }}>
                50k + 10k = 60k
              </p>
            </div>
            <div className="mx-auto mt-2 h-4 w-16 bg-[repeating-linear-gradient(90deg,#222_0_1px,transparent_1px_3px)] opacity-70" />
          </div>
          <button
            type="button"
            className="mt-2 w-full rounded-[8px] py-1.5 text-[10px] font-semibold text-white"
            style={{ background: accent }}
          >
            Print Bill
          </button>
        </div>
      </div>
    </AppChrome>
  )
}

export function CustomersScreen() {
  const customers = [
    ['AHMED BUX', '123@gmail.com', '26/03/24'],
    ['SARA AHMED', 'sara@mail.com', '25/03/24'],
    ['OMAR KHAN', 'omar@mail.com', '24/03/24'],
    ['LAYLA NOOR', 'layla@mail.com', '22/03/24'],
  ]
  return (
    <AppChrome active="Customers" title="Customers">
      <div className="grid grid-cols-[0.95fr_1.05fr] gap-2">
        <div className="rounded-[12px] bg-white p-2 shadow-sm">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="text-[10px] font-medium">Customers</p>
            <SearchField placeholder="Search Customers" />
          </div>
          <ul className="space-y-1">
            {customers.map((c, i) => (
              <li
                key={c[0]}
                className="flex items-center gap-2 rounded-[8px] px-1.5 py-1.5"
                style={i === 0 ? { background: accentSoft } : undefined}
              >
                <Avatar size={22} label={c[0].slice(0, 2)} tone={i % 2 ? 'cool' : 'warm'} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[9px] font-semibold">{c[0]}</p>
                  <p className="truncate text-[8px] text-[#888]">{c[1]}</p>
                </div>
                <span className="text-[8px] text-[#999]">{c[2]}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[12px] bg-white p-2 shadow-sm">
          <div className="flex items-center gap-2 border-b pb-2" style={{ borderColor: line }}>
            <Avatar size={32} label="AB" />
            <div>
              <p className="text-[11px] font-semibold">AHMED BUX</p>
              <p className="text-[8px] text-[#888]">123@gmail.com · +923315229416</p>
            </div>
          </div>
          <p className="mt-2 text-[9px] font-medium">Bills</p>
          <table className="mt-1 w-full text-[8px]">
            <thead>
              <tr className="text-left text-[#999]">
                {['Bill no', 'Date', 'Time', 'Total Sales'].map((h) => (
                  <th key={h} className="py-0.5 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t" style={{ borderColor: line }}>
                <td className="py-0.5">18765</td>
                <td className="py-0.5">13/03/24</td>
                <td className="py-0.5">09:45</td>
                <td className="py-0.5">Rs 1900</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-2 text-[9px] font-medium">Items Bought</p>
          <table className="mt-1 w-full text-[8px]">
            <thead>
              <tr className="text-left text-[#999]">
                {['Item Name', 'Item Code', 'Qty', 'Sale Price'].map((h) => (
                  <th key={h} className="py-0.5 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t" style={{ borderColor: line }}>
                <td className="py-0.5">Engine</td>
                <td className="py-0.5">0987</td>
                <td className="py-0.5">2</td>
                <td className="py-0.5">Rs 150k</td>
              </tr>
            </tbody>
          </table>
          <button
            type="button"
            className="mt-3 flex w-full items-center justify-center gap-1 rounded-[8px] py-1.5 text-[10px] font-semibold text-white"
            style={{ background: accent }}
          >
            ✈ Message
          </button>
        </div>
      </div>
    </AppChrome>
  )
}

export function InventoryScreen() {
  const categories = ['Instalments', 'Safety and Security', 'Navigation', 'Entertainment']
  const items = [
    ['123456', 'Spoiler', '23', '14,000'],
    ['123456', 'Sidekits', '13', '10,000'],
    ['123457', 'Bumper', '9', '22,000'],
    ['123458', 'Mirror', '18', '6,500'],
  ]
  return (
    <AppChrome active="Inventory" title="Items">
      <div className="grid grid-cols-2 gap-2">
        <div className="flex flex-col rounded-[12px] bg-white p-2 shadow-sm">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="text-[10px] font-medium">Categories</p>
            <SearchField />
          </div>
          <ul className="flex-1 space-y-1">
            {categories.map((c, i) => (
              <li
                key={c}
                className="flex items-center justify-between rounded-[8px] px-2 py-1.5 text-[9px]"
                style={i === 0 ? { background: accentSoft, color: accent } : { color: '#555' }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <span className="text-[11px]" aria-hidden="true">
                    ▦
                  </span>
                  {c}
                </span>
                <span>›</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            className="mt-2 w-full rounded-[8px] py-1.5 text-[10px] font-semibold text-white"
            style={{ background: accent }}
          >
            Add Category
          </button>
        </div>

        <div className="flex flex-col rounded-[12px] bg-white p-2 shadow-sm">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="text-[10px] font-medium">Instalments</p>
            <SearchField />
          </div>
          <table className="w-full flex-1 text-[8px]">
            <thead>
              <tr className="text-left text-[#999]">
                {['Item Code', 'Item Name', 'Quantity', 'Sale Price'].map((h) => (
                  <th key={h} className="py-0.5 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {items.map((row) => (
                <tr key={row.join('-')} className="border-t" style={{ borderColor: line }}>
                  {row.map((cell) => (
                    <td key={cell} className="py-1">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <button
            type="button"
            className="mt-2 w-full rounded-[8px] py-1.5 text-[10px] font-semibold text-white"
            style={{ background: accent }}
          >
            + Add Item
          </button>
        </div>
      </div>
    </AppChrome>
  )
}

export function SalesScreen() {
  const sales = Array.from({ length: 5 }, () => ['Engine', '0987', '50', '60k', '150.1k'])
  const buys = Array.from({ length: 4 }, () => ['Brake', '2233', '290', '200'])
  return (
    <AppChrome active="Sales" title="Sales">
      <div className="grid grid-cols-[1.2fr_0.8fr] gap-2">
        <div className="rounded-[12px] bg-white p-2 shadow-sm">
          <div className="mb-1.5 flex justify-end">
            <SearchField placeholder="Search Q" />
          </div>
          <table className="w-full text-[8px]">
            <thead>
              <tr className="text-left text-[#999]">
                {['Item', 'Code', 'Sales', 'Price', 'Earns'].map((h) => (
                  <th key={h} className="py-0.5 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sales.map((row, i) => (
                <tr key={i} className="border-t" style={{ borderColor: line }}>
                  {row.map((cell) => (
                    <td key={cell + i} className="py-1">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="space-y-2">
          <div className="rounded-[12px] bg-white p-2 shadow-sm">
            <div className="mb-1 flex justify-end">
              <SearchField />
            </div>
            <table className="w-full text-[8px]">
              <thead>
                <tr className="text-left text-[#999]">
                  {['Item', 'Code', 'Buys', 'Price'].map((h) => (
                    <th key={h} className="py-0.5 font-medium">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {buys.map((row, i) => (
                  <tr key={i} className="border-t" style={{ borderColor: line }}>
                    {row.map((cell) => (
                      <td key={cell + i} className="py-1">
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="rounded-[12px] bg-white p-2 shadow-sm">
            <p className="text-[10px] font-medium">Total Income</p>
            <div className="mt-2 flex items-center gap-2">
              <div
                className="relative h-14 w-14 shrink-0 rounded-full"
                style={{
                  background: `conic-gradient(${accentLight} 0 47%, ${accentMid} 47% 64%, ${accentDark} 64% 100%)`,
                }}
              >
                <div className="absolute inset-[18%] flex items-center justify-center rounded-full bg-white text-[7px] font-semibold">
                  Rs 400k
                </div>
              </div>
              <ul className="space-y-0.5 text-[8px] text-[#666]">
                <li>
                  <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full" style={{ background: accentLight }} />
                  Engine 47%
                </li>
                <li>
                  <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full" style={{ background: accentMid }} />
                  Gear 17%
                </li>
                <li>
                  <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full" style={{ background: accentDark }} />
                  Lights 37%
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </AppChrome>
  )
}

export function MessagesScreen() {
  const threads = [
    ['AHMED BUX', 'You...', '02/04/14'],
    ['SARA AHMED', 'Thanks...', '01/04/14'],
    ['OMAR KHAN', 'Ok done', '30/03/14'],
    ['LAYLA NOOR', 'Available?', '28/03/14'],
  ]
  return (
    <AppChrome active="Messages" title="Messages">
      <div className="grid grid-cols-[0.9fr_1.1fr] gap-2">
        <div className="rounded-[12px] bg-white p-2 shadow-sm">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="text-[10px] font-medium">Messages</p>
            <SearchField />
          </div>
          <div className="mb-2 flex gap-3 border-b text-[9px]" style={{ borderColor: line }}>
            <span className="border-b-2 pb-1 font-semibold" style={{ borderColor: ink }}>
              Inbox
            </span>
            <span className="pb-1 text-[#999]">Email</span>
            <span className="pb-1 text-[#999]">Leads</span>
          </div>
          <ul className="space-y-1">
            {threads.map((t, i) => (
              <li
                key={t[0]}
                className="flex items-center gap-2 rounded-[8px] px-1 py-1.5"
                style={i === 0 ? { background: accentSoft } : undefined}
              >
                <Avatar size={22} label={t[0].slice(0, 2)} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[9px] font-semibold">{t[0]}</p>
                  <p className="truncate text-[8px] text-[#888]">{t[1]}</p>
                </div>
                <span className="text-[8px] text-[#999]">{t[2]}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col rounded-[12px] bg-white p-2 shadow-sm">
          <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: line }}>
            <div>
              <p className="text-[11px] font-semibold">AHMED BUX</p>
              <p className="text-[8px] text-[#888]">ID 229416</p>
            </div>
            <span className="text-[#999]">⋮</span>
          </div>
          <div className="mt-2 flex-1 space-y-2">
            <p className="text-center text-[8px] text-[#bbb]">02/04/2024</p>
            <div className="flex items-end gap-1">
              <Avatar size={18} label="AB" />
              <p className="max-w-[80%] rounded-[12px] bg-[#f0f0f0] px-2.5 py-1.5 text-[9px]">
                Do you have brake pads available today?
              </p>
            </div>
            <p
              className="ml-auto max-w-[80%] rounded-[12px] px-2.5 py-1.5 text-[9px] text-white"
              style={{ background: accent }}
            >
              Yes — 4 in stock. Shall I reserve them?
            </p>
          </div>
          <div className="mt-2 flex items-center gap-2 rounded-[20px] border px-2 py-1" style={{ borderColor: line }}>
            <Avatar size={18} label="SA" />
            <span className="flex-1 text-[9px] text-[#999]">Start typing...</span>
            <span
              className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] text-white"
              style={{ background: accent }}
              aria-hidden="true"
            >
              ✈
            </span>
          </div>
        </div>
      </div>
    </AppChrome>
  )
}

export function NewBillScreen({ step }: { step: 1 | 2 | 3 }) {
  const tabs = ['Customers', 'Item Detail', 'Payment'] as const
  return (
    <AppChrome active="Bills" title="Bills">
      <div className="rounded-[12px] bg-white p-2.5 shadow-sm">
        <p className="text-[11px] font-semibold">New Bill</p>
        <div className="mt-2 flex gap-4 border-b text-[9px]" style={{ borderColor: line }}>
          {tabs.map((tab, i) => {
            const active = i + 1 === step
            return (
              <span
                key={tab}
                className="pb-1.5 font-medium"
                style={
                  active
                    ? { color: accent, borderBottom: `2px solid ${accent}` }
                    : { color: '#999' }
                }
              >
                {tab}
              </span>
            )
          })}
        </div>

        {step === 1 ? (
          <div className="mt-2 grid grid-cols-[0.95fr_1.05fr] gap-2">
            <div>
              <SearchField placeholder="Search" />
              <ul className="mt-2 space-y-1">
                {['AHMED BUX', 'SARA AHMED', 'OMAR KHAN'].map((name, i) => (
                  <li
                    key={name}
                    className="flex items-center gap-2 rounded-[8px] px-1.5 py-1.5"
                    style={i === 0 ? { background: accentSoft } : undefined}
                  >
                    <Avatar size={22} label={name.slice(0, 2)} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[9px] font-semibold">{name}</p>
                      <p className="text-[8px] text-[#888]">000-111-000</p>
                    </div>
                    <span className="text-[8px] text-[#999]">26/03/24</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-2 text-[9px]">
              <p className="font-medium">Customer Detail</p>
              {['Ahmed Bux', '000-111-000', '123@gmail.com'].map((v) => (
                <input
                  key={v}
                  readOnly
                  value={v}
                  className="w-full rounded-[8px] border px-2 py-1.5 text-[9px]"
                  style={{ borderColor: accent }}
                />
              ))}
              <p className="pt-1 font-medium">Item Details</p>
              <div className="grid grid-cols-2 gap-1.5">
                {['9900', 'Tyres', '4', '50k'].map((v) => (
                  <input
                    key={v}
                    readOnly
                    value={v}
                    className="w-full rounded-[8px] border px-2 py-1.5 text-[9px]"
                    style={{ borderColor: accent }}
                  />
                ))}
              </div>
              <button type="button" className="text-[9px] font-medium" style={{ color: accent }}>
                + Add another item
              </button>
              <div className="space-y-1 border-t pt-2 text-[9px]" style={{ borderColor: line }}>
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>Rs 50,000</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Discount</span>
                  <span className="rounded border px-1" style={{ borderColor: line }}>
                    10%
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Tax</span>
                  <span className="rounded border px-1" style={{ borderColor: line }}>
                    10%
                  </span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span style={{ color: accent }}>Rs 39,000</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                <button
                  type="button"
                  className="rounded-[8px] border px-2.5 py-1.5 text-[9px] font-semibold"
                  style={{ borderColor: accent, color: accent }}
                >
                  Discard Bill
                </button>
                <button
                  type="button"
                  className="rounded-[8px] px-2.5 py-1.5 text-[9px] font-semibold text-white"
                  style={{ background: accent }}
                >
                  Proceed to Payment
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="mt-2 grid grid-cols-[0.9fr_1.1fr] gap-2">
            <div>
              <SearchField />
              <ul className="mt-2 space-y-1">
                {['AHMED BUX', 'SARA AHMED', 'OMAR KHAN'].map((name) => (
                  <li key={name} className="flex items-center gap-2 rounded-[8px] px-1.5 py-1.5">
                    <Avatar size={22} label={name.slice(0, 2)} />
                    <div className="min-w-0 flex-1">
                      <p className="text-[9px] font-semibold">{name}</p>
                      <p className="text-[8px] text-[#888]">000-111-000</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="text-[9px]">
              <div className="flex flex-wrap gap-3 text-[8px] text-[#888]">
                <span>Bill No: 23456</span>
                <span>25/07/2024</span>
                <span>12:45 PM</span>
              </div>
              <p className="mt-2 font-medium">Customer Detail</p>
              <div className="mt-1 grid gap-1.5">
                {['Ahmed Bux', '000-111-000', '123@gmail.com'].map((v) => (
                  <input
                    key={v}
                    readOnly
                    value={v}
                    className="w-full rounded-[8px] border px-2 py-1.5"
                    style={{ borderColor: accent }}
                  />
                ))}
              </div>
              <p className="mt-2 font-medium">Item Details</p>
              <div className="mt-1 grid grid-cols-4 gap-1">
                {['9900', 'Tyres', '4', '50k'].map((v) => (
                  <input
                    key={v}
                    readOnly
                    value={v}
                    className="w-full rounded-[8px] border px-1.5 py-1.5 text-center"
                    style={{ borderColor: accent }}
                  />
                ))}
              </div>
              <button type="button" className="mt-1 text-[9px] font-medium" style={{ color: accent }}>
                + Add another item
              </button>
              <div className="mt-2 space-y-1 border-t pt-2" style={{ borderColor: line }}>
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>Rs 50,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Discount</span>
                  <span>10%</span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span>10%</span>
                </div>
                <div className="flex justify-between text-[12px] font-semibold">
                  <span>Total</span>
                  <span style={{ color: accent }}>Rs 39,000</span>
                </div>
              </div>
              <div className="mt-2 flex flex-wrap gap-2">
                <button
                  type="button"
                  className="rounded-[8px] border px-2.5 py-1.5 font-semibold"
                  style={{ borderColor: accent, color: accent }}
                >
                  Discard Bill
                </button>
                <button
                  type="button"
                  className="rounded-[8px] px-2.5 py-1.5 font-semibold text-white"
                  style={{ background: accent }}
                >
                  Proceed to Payment
                </button>
              </div>
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-[12px] border p-3 text-[9px]" style={{ borderColor: line }}>
              <BaberLogo height={28} className="mb-1" />
              <p className="mt-2 text-[#888]">Bill No 9465/382</p>
              <p className="mt-2 font-medium">Item Details</p>
              <div className="mt-1 grid grid-cols-3 gap-1">
                {['Tyre', '1900', '4'].map((v) => (
                  <div key={v} className="rounded-[6px] border px-1 py-1 text-center" style={{ borderColor: line }}>
                    {v}
                  </div>
                ))}
              </div>
              <div className="mt-2 grid grid-cols-3 gap-1">
                {['50k', '15%', '40%'].map((v) => (
                  <div key={v} className="rounded-[6px] border px-1 py-1 text-center" style={{ borderColor: line }}>
                    {v}
                  </div>
                ))}
              </div>
              <p className="mt-3 text-right font-semibold" style={{ color: accent }}>
                Total Bill: 39k
              </p>
            </div>
            <div className="rounded-[12px] border p-3 text-center text-[9px]" style={{ borderColor: line }}>
              <button type="button" className="text-left text-[9px] font-medium" style={{ color: accent }}>
                ← Back
              </button>
              <p className="mt-3 text-[#888]">To Pay</p>
              <p className="text-[22px] font-semibold tracking-tight" style={{ color: ink }}>
                39,000
              </p>
              <p className="mt-3 font-medium">Payment Method</p>
              <div className="mt-2 flex justify-center gap-2">
                {['Card', 'PayPal', 'Cash'].map((m) => (
                  <div
                    key={m}
                    className="rounded-[8px] border px-2 py-2 text-[8px]"
                    style={{ borderColor: accent, color: accent }}
                  >
                    {m}
                  </div>
                ))}
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  className="rounded-[8px] border py-1.5 font-semibold"
                  style={{ borderColor: accent, color: accent }}
                >
                  Discard Bill
                </button>
                <button
                  type="button"
                  className="rounded-[8px] py-1.5 font-semibold text-white"
                  style={{ background: accent }}
                >
                  Proceed to Payment
                </button>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </AppChrome>
  )
}

export function ProfileScreen() {
  return (
    <AppChrome active="Dashboard" title="Settings">
      <div className="grid grid-cols-[0.55fr_1.45fr] gap-2">
        <div className="rounded-[12px] bg-white p-2 shadow-sm">
          <div
            className="flex items-center justify-between rounded-[8px] px-2 py-2 text-[10px] font-medium text-white"
            style={{ background: accent }}
          >
            <span>Profile</span>
            <span aria-hidden="true">👤</span>
          </div>
          <div className="mt-1 flex items-center justify-between rounded-[8px] px-2 py-2 text-[10px] text-[#666]">
            <span>Appearance</span>
            <span aria-hidden="true">🖥</span>
          </div>
        </div>
        <div className="rounded-[12px] bg-white p-3 text-center shadow-sm">
          <Avatar size={64} label="SA" />
          <button type="button" className="mt-2 text-[10px] font-medium text-[#3B82F6]">
            ✎ Edit Profile
          </button>
          <div className="mt-3 space-y-2 text-left text-[9px]">
            {[
              ['Name', 'Sara Ahmed'],
              ['Phone number', '03315229496'],
              ['Email ID', 'ahmedddturk@gmail.com'],
            ].map(([label, value]) => (
              <label key={label} className="block text-[#888]">
                {label}
                <input
                  readOnly
                  value={value}
                  className="mt-0.5 w-full rounded-[8px] border px-2 py-1.5 text-[10px] text-[#222]"
                  style={{ borderColor: line }}
                />
              </label>
            ))}
          </div>
          <button
            type="button"
            className="mt-3 w-full rounded-[8px] py-1.5 text-[10px] font-semibold text-white"
            style={{ background: accent }}
          >
            Logout
          </button>
        </div>
      </div>
    </AppChrome>
  )
}

export function AppearanceScreen() {
  return (
    <AppChrome active="Dashboard" title="Settings">
      <div className="grid grid-cols-[0.55fr_1.45fr] gap-2">
        <div className="rounded-[12px] bg-white p-2 shadow-sm">
          <div className="flex items-center justify-between rounded-[8px] px-2 py-2 text-[10px] text-[#666]">
            <span>Profile</span>
            <span aria-hidden="true">👤</span>
          </div>
          <div
            className="mt-1 flex items-center justify-between rounded-[8px] px-2 py-2 text-[10px] font-medium text-white"
            style={{ background: accent }}
          >
            <span>Appearance</span>
            <span aria-hidden="true">🖥</span>
          </div>
        </div>
        <div className="rounded-[12px] bg-white p-3 shadow-sm">
          <p className="text-[11px] font-semibold">Theme</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <div className="rounded-[10px] border-2 p-2" style={{ borderColor: accent }}>
              <div className="h-12 rounded-[6px] bg-[#f5f5f5]" />
              <p className="mt-1 text-center text-[9px] font-medium">Light</p>
            </div>
            <div className="rounded-[10px] border p-2" style={{ borderColor: line }}>
              <div className="h-12 rounded-[6px] bg-[#2a2a2a]" />
              <p className="mt-1 text-center text-[9px] font-medium">Dark</p>
            </div>
          </div>
          <p className="mt-3 text-[9px] text-[#888]">Text size</p>
          <div className="relative mt-1 h-1.5 rounded-full bg-[#eee]">
            <div className="absolute left-[18%] top-1/2 h-3 w-3 -translate-y-1/2 rounded-full" style={{ background: accent }} />
          </div>
          <p className="mt-3 text-[9px] text-[#888]">Language</p>
          <div
            className="mt-1 flex items-center justify-between rounded-[8px] border px-2 py-1.5 text-[10px]"
            style={{ borderColor: line }}
          >
            <span>English</span>
            <span>▾</span>
          </div>
          <button
            type="button"
            className="mt-3 w-full rounded-[8px] py-1.5 text-[10px] font-semibold text-white"
            style={{ background: accent }}
          >
            Apply Changes
          </button>
        </div>
      </div>
    </AppChrome>
  )
}

export function PosHifiDesign() {
  return (
    <div className="border-t border-[#eee] bg-[#fafafa]">
      <div className="mx-auto max-w-[920px] px-5 pt-14 text-center sm:px-8">
        <h2 className="text-[36px] font-light tracking-[-0.02em] sm:text-[44px]">
          High-Fidelity{' '}
          <span
            className="rounded-full px-5 py-1 font-normal"
            style={{ background: accentSoft, color: accent }}
          >
            Design
          </span>
        </h2>
        <p
          className="mx-auto mt-4 max-w-[640px] text-[15px] font-light leading-[1.7]"
          style={{ color: muted }}
        >
          Based on our research findings, the app will be available on computer and tablet. For the
          sake of this project, I designed screens for the tablet versions.
        </p>
      </div>

      <FeatureBlock
        title="Log In"
        body="User will add their name and password provided by the company for easy access."
        imageFirst
        image="screen-login.png"
      />

      <div className="mx-auto max-w-[720px] px-5 pb-2 pt-6 text-center sm:px-8">
        <h3 className="text-[28px] font-semibold tracking-[-0.02em] sm:text-[34px]">
          POS{' '}
          <span
            className="rounded-full px-4 py-1 font-normal"
            style={{ background: accentSoft, color: accent }}
          >
            Dashboard
          </span>
        </h3>
        <p className="mx-auto mt-3 max-w-[480px] text-[14px] font-light" style={{ color: muted }}>
          Get quick insights on sales, income, stock management and more
        </p>
      </div>

      <FeatureBlock
        title="Dashboard"
        body="Dashboard consist of Statistics, Total Sales, and Stock Management, As well as the side bar menu for easy navigation."
        imageFirst
        image="screen-dashboard.png"
      />

      <FeatureBlock
        title="Track your bills"
        body="Record all your bills to have a more effective and organized system for tracking customers with a digital bill copy that makes things easy for the shopkeeper."
        image="screen-bills.png"
      />

      <FeatureBlock
        title="Stay On Top Of Customer Data"
        body="Track each customer's average order value, previous bills, items bought, and previous messages."
        imageFirst
        image="screen-customers.png"
      />

      <FeatureBlock
        title="Manage Inventory"
        body="Effortlessly categorize and track all your inventory dynamically."
        image="screen-inventory.png"
      />

      <FeatureBlock
        title="Sales"
        body="Maintain and categorize your sales to manage your accounts effectively."
        image="screen-sales.png"
      />

      <FeatureBlock
        title="Messages"
        body="Reach out to customers with messages and new offers and maintain relationships."
        imageFirst
        image="screen-messages.png"
      />

      <div className="mx-auto max-w-[720px] px-5 py-10 text-center sm:px-8">
        <h3 className="text-[28px] font-semibold tracking-[-0.02em] sm:text-[34px]">
          New <span style={{ color: accent }}>Bill</span>
        </h3>
        <p className="mx-auto mt-4 max-w-[560px] text-[15px] font-light leading-[1.7]" style={{ color: muted }}>
          The &apos;New Bill&apos; button is accessible from the header in any tab, facilitating quick and
          efficient performance. The process is divided into three steps as follows.
        </p>
      </div>

      <FeatureBlock
        title="New Bill"
        body="The first tab is dedicated to adding customer details, enabling efficient customer tracking and management."
        image="screen-newbill-1.png"
      />

      <FeatureBlock
        title="New Bill 2"
        body="In this section, users can seamlessly add item details, ensuring a smooth and intuitive process for bill calculation."
        imageFirst
        image="screen-newbill-2.png"
      />

      <FeatureBlock
        title="New Bill 3"
        body="In the third and final section, the confirmation tab and payment method options will appear, allowing users to choose how to proceed with the payment or to cancel the transaction."
        imageFirst
        image="screen-newbill-3.png"
      />

      <FeatureBlock
        title="Profile"
        body="Here, users can edit their personal information, such as their name, contact details, and profile image."
        imageFirst
        image="screen-profile.png"
      />

      <FeatureBlock
        title="Appearance"
        body="In the Appearance menu, users can choose between dark and light modes for their comfort, as well as adjust text size and language settings."
        imageFirst
        image="screen-appearance.png"
      />
    </div>
  )
}
