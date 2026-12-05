/**
 * POS high-fidelity sections as real HTML — selectable text matching BABER AUTOS screens.
 */

import type { ReactNode } from 'react'
import { CaseStudyScreen } from './CaseStudyScreen'

const accent = '#F0924C'
const accentDark = '#D97832'
const accentMid = '#F3AB73'
const accentLight = '#F8CDAA'
const accentSoft = '#FFF3E0'
const ink = '#1a1a1a'
const muted = '#666666'
const line = '#E8E8E8'
const canvas = '#F0F0F0'
const dash = '#E8D4FF'

function PillLabel({ children }: { children: string }) {
  return (
    <h3 className="text-center">
      <span className="relative inline-block px-1 text-[28px] font-semibold tracking-[-0.02em] sm:text-[34px]" style={{ color: accent }}>
        <span className="absolute inset-x-0 bottom-[0.08em] h-[0.34em] rounded-[3px]" style={{ background: accentSoft }} aria-hidden="true" />
        <span className="relative">{children}</span>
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
  face = 'initials',
}: {
  size: number
  label: string
  tone?: 'warm' | 'cool'
  face?: 'initials' | 'sara' | 'ahmed'
}) {
  if (face === 'sara' || face === 'ahmed') {
    const hair = face === 'sara' ? '#6B3F2A' : '#2C2C2C'
    const skin = '#F1C7A8'
    const shirt = face === 'sara' ? '#F0924C' : '#3D5A80'
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 40 40"
        className="shrink-0 rounded-full shadow-sm"
        aria-hidden="true"
      >
        <circle cx="20" cy="20" r="20" fill={tone === 'cool' ? '#DCEAF5' : '#F8D2A8'} />
        <ellipse cx="20" cy="22" rx="9" ry="10" fill={skin} />
        {face === 'sara' ? (
          <path d="M8 18c1-10 23-12 24 0v4c-2-8-22-8-24 0v-4z" fill={hair} />
        ) : (
          <path d="M10 16c2-8 18-8 20 0v2H10v-2z" fill={hair} />
        )}
        <circle cx="16.5" cy="21" r="1.1" fill="#3A2A20" />
        <circle cx="23.5" cy="21" r="1.1" fill="#3A2A20" />
        <path d="M17.5 25.5c1.2 1.2 3.8 1.2 5 0" stroke="#C47A6A" strokeWidth="1" fill="none" strokeLinecap="round" />
        <path d="M8 34c3-6 21-6 24 0v6H8v-6z" fill={shirt} />
      </svg>
    )
  }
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
            ? 'linear-gradient(145deg, #F3AB73 0%, #D97832 100%)'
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
      className="relative inline-flex min-w-[120px] items-center justify-between gap-3 rounded-[8px] px-2.5 py-2 text-[12px] font-medium"
      style={styles}
    >
      {state === 'active' ? (
        <span
          className="absolute bottom-1.5 left-0 top-1.5 w-[3px] rounded-r-full bg-white/90"
          aria-hidden="true"
        />
      ) : null}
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
              <div className="flex flex-col items-center gap-2">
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
                <Avatar size={34} label="SA" face="sara" />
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
                  <Avatar size={28} label="SA" face="sara" />
                  <Avatar size={40} label="SA" face="sara" />
                  <Avatar size={56} label="SA" face="sara" />
                </div>
                <div className="flex flex-col items-center gap-2">
                  <Avatar size={28} label="AH" face="ahmed" tone="cool" />
                  <Avatar size={40} label="AH" face="ahmed" tone="cool" />
                  <Avatar size={56} label="AH" face="ahmed" tone="cool" />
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

const logoOrange = '#F0924C'

/**
 * Official BABER AUTOS mark — car + speed-B wordmark + AUTOS.
 * Inline SVG keeps the brand mark crisp without a raster dependency.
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
      <svg
        viewBox="0 0 240 100"
        width={width}
        height={height}
        className="mx-auto block"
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

function TabletShell({ children }: { children: ReactNode }) {
  return (
    <CaseStudyScreen plate="transparent" radius={32} className="mx-auto w-full max-w-[680px]">
      <div className="relative rounded-[32px] bg-[#111] p-[9px] shadow-[0_18px_50px_rgba(0,0,0,0.22)]">
        {/* Camera lens — left bezel, vertically centered */}
        <span
          className="pointer-events-none absolute left-[3px] top-1/2 z-10 h-[7px] w-[7px] -translate-y-1/2 rounded-full bg-[#2a2a2a] ring-1 ring-[#444]"
          aria-hidden="true"
        />
        <div className="overflow-hidden rounded-[23px]" style={{ background: canvas }}>
          {children}
        </div>
      </div>
    </CaseStudyScreen>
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
      <aside className="flex w-[104px] shrink-0 flex-col border-r px-1.5 py-3 sm:w-[140px] sm:px-2.5" style={{ borderColor: line, background: '#F5F5F5' }}>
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
          <Avatar size={26} label="SA" face="sara" />
        </header>
        <div className="p-2.5 sm:p-3">{children}</div>
      </div>
    </div>
  )
}

function Card({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div className={`rounded-[12px] bg-white p-2 shadow-[0_1px_4px_rgba(0,0,0,0.06)] ${className}`}>
      {children}
    </div>
  )
}

function OrangeScroll() {
  return (
    <span
      className="absolute bottom-3 right-1 top-8 w-[3px] rounded-full opacity-90"
      style={{ background: accent }}
      aria-hidden="true"
    />
  )
}

function Barcode() {
  return (
    <svg viewBox="0 0 80 18" className="mx-auto mt-2 h-4 w-16" aria-hidden="true">
      {[2, 5, 7, 10, 12, 15, 18, 21, 24, 26, 30, 33, 35, 39, 42, 45, 48, 51, 54, 58, 61, 64, 67, 70, 73, 76].map(
        (x, i) => (
          <rect key={x} x={x} y="1" width={i % 4 === 0 ? 2.2 : 1.1} height="16" fill="#222" />
        ),
      )}
    </svg>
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
  screen,
}: {
  title: string
  body: string
  imageFirst?: boolean
  screen: ReactNode
}) {
  return (
    <div className="mx-auto grid max-w-[1180px] items-center gap-8 px-5 py-12 sm:px-8 lg:grid-cols-2 lg:gap-12">
      <div className={imageFirst ? 'lg:order-2' : undefined}>
        <h3 className="text-left">
          <span className="relative inline-block px-1 text-[26px] font-semibold tracking-[-0.02em] sm:text-[32px]" style={{ color: accent }}>
            <span className="absolute inset-x-0 bottom-[0.08em] h-[0.34em] rounded-[3px]" style={{ background: accentSoft }} aria-hidden="true" />
            <span className="relative">{title}</span>
          </span>
        </h3>
        <p className="mt-3 max-w-[420px] text-[15px] font-light leading-[1.75]" style={{ color: muted }}>
          {body}
        </p>
      </div>
      <div className={imageFirst ? 'lg:order-1' : undefined}>
        <TabletShell>{screen}</TabletShell>
      </div>
    </div>
  )
}

function LoginOfficeArt() {
  return (
    <svg viewBox="0 0 260 180" className="h-auto w-full max-w-[220px]" aria-hidden="true">
      {/* Floor + wall accents */}
      <rect x="20" y="150" width="220" height="8" rx="2" fill="#E8D5C0" />
      <circle cx="48" cy="42" r="18" fill="#F8CDAA" opacity="0.55" />
      <circle cx="210" cy="36" r="14" fill="#F3AB73" opacity="0.35" />
      {/* Pendant lights */}
      <line x1="90" y1="8" x2="90" y2="28" stroke="#1a1a1a" strokeWidth="1.5" />
      <path d="M78 28h24l-4 10H82z" fill="#1a1a1a" />
      <line x1="170" y1="8" x2="170" y2="28" stroke="#1a1a1a" strokeWidth="1.5" />
      <path d="M158 28h24l-4 10h-16z" fill="#1a1a1a" />
      {/* Desk */}
      <rect x="108" y="108" width="100" height="10" rx="2" fill="#C4A484" />
      <rect x="118" y="118" width="8" height="32" fill="#A88868" />
      <rect x="190" y="118" width="8" height="32" fill="#A88868" />
      {/* Monitor */}
      <rect x="148" y="72" width="48" height="34" rx="3" fill="#1a1a1a" />
      <rect x="152" y="76" width="40" height="26" rx="2" fill="#7EB8E8" />
      <rect x="166" y="106" width="12" height="6" fill="#555" />
      {/* Standing person (blue) with clipboard */}
      <circle cx="62" cy="68" r="14" fill="#F1C7A8" />
      <path d="M48 62c2-10 24-10 28 0v4H48v-4z" fill="#2C2C2C" />
      <rect x="48" y="84" width="28" height="36" rx="4" fill="#2F80ED" />
      <rect x="44" y="120" width="12" height="30" rx="2" fill="#1a1a1a" />
      <rect x="68" y="120" width="12" height="30" rx="2" fill="#1a1a1a" />
      <rect x="74" y="92" width="18" height="22" rx="2" fill="#fff" stroke="#1a1a1a" strokeWidth="1.2" />
      <path d="M78 98h10M78 104h10M78 110h6" stroke="#F0924C" strokeWidth="1.2" />
      {/* Seated person (yellow) */}
      <circle cx="168" cy="78" r="12" fill="#F1C7A8" />
      <path d="M156 72c1-8 22-8 24 0v3h-24v-3z" fill="#6B3F2A" />
      <path d="M150 92h36l-4 28h-28z" fill="#F2C94C" />
      <path d="M154 120h12v28h-12z" fill="#1a1a1a" />
      <path d="M174 120h12v28h-12z" fill="#1a1a1a" />
      {/* Plant */}
      <rect x="226" y="128" width="14" height="18" rx="2" fill="#C4A484" />
      <ellipse cx="233" cy="118" rx="12" ry="16" fill="#27AE60" />
      <ellipse cx="224" cy="122" rx="8" ry="10" fill="#219653" />
    </svg>
  )
}

export function LoginScreen() {
  return (
    <div className="flex min-h-[380px] text-left sm:min-h-[420px]">
      <div
        className="flex w-1/2 shrink-0 flex-col items-center justify-center gap-3 px-4 py-6 sm:gap-4 sm:px-6"
        style={{ background: accentSoft }}
      >
        <LoginOfficeArt />
        <p className="max-w-[180px] text-center text-[11px] font-semibold leading-snug sm:text-[12px]" style={{ color: ink }}>
          Effortlessly manage inventory, sales and track customers.
        </p>
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
          <span className="h-1.5 w-1.5 rounded-full bg-[#D0D0D0]" />
          <span className="h-1.5 w-1.5 rounded-full bg-[#D0D0D0]" />
        </div>
      </div>
      <div className="relative flex min-w-0 w-1/2 flex-col items-center justify-center bg-white px-4 py-6 sm:px-8">
        <span
          className="absolute right-3 top-3 flex h-7 min-w-[28px] items-center justify-center gap-0.5 rounded-[6px] border px-1 text-[9px] font-semibold leading-none text-[#888]"
          style={{ borderColor: line }}
          aria-label="Language"
        >
          <span>A</span>
          <span className="opacity-50">/</span>
          <span className="opacity-80">文</span>
        </span>
        <BaberLogo height={56} className="mb-5" />
        <p className="text-[10px] font-semibold tracking-[0.12em] text-[#777]">LOGIN TO CONTINUE</p>
        <div className="mt-5 w-full max-w-[220px] space-y-3">
          <div className="rounded-[8px] border px-3 py-2.5 text-[12px] text-[#999]" style={{ borderColor: '#CFCFCF' }}>
            Username
          </div>
          <div className="rounded-[8px] border px-3 py-2.5 text-[12px] text-[#999]" style={{ borderColor: '#CFCFCF' }}>
            Password/PIN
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
  const salesBars = [
    { h: 42, label: 'Mar 01' },
    { h: 68, label: 'Mar 02' },
    { h: 50, label: 'Mar 03' },
    { h: 78, label: 'Mar 04' },
    { h: 58, label: 'Mar 05' },
    { h: 88, label: 'Mar 06' },
  ]
  return (
    <AppChrome active="Dashboard" title="Dashboard">
      <Card>
        <p className="mb-1.5 text-[10px] font-medium" style={{ color: ink }}>
          Statistics
        </p>
        <div className="grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-12 rounded-[10px]" style={{ background: canvas }} />
          ))}
        </div>
      </Card>

      <div className="mt-2 grid grid-cols-2 gap-2">
        <Card>
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-medium">Total Sales</p>
            <span className="rounded-[6px] border px-1.5 py-0.5 text-[8px]" style={{ borderColor: line, color: muted }}>
              Months ▾
            </span>
          </div>
          <div className="mt-1 flex gap-1">
            <div className="flex flex-col justify-between py-0.5 text-[6px] text-[#aaa]">
              {['50k', '40k', '30k', '20k', '10k', '0k'].map((y) => (
                <span key={y}>{y}</span>
              ))}
            </div>
            <div className="flex h-[78px] flex-1 items-end gap-1">
              {salesBars.map((bar, i) => (
                <div key={bar.label} className="flex flex-1 flex-col items-center gap-0.5">
                  <div
                    className="w-full rounded-t-[3px]"
                    style={{ height: `${bar.h}%`, background: i % 2 === 0 ? accentDark : accentLight }}
                  />
                  <span className="text-[6px] text-[#999]">{bar.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <p className="text-[10px] font-medium">Total Income</p>
            <span className="rounded-[6px] border px-1.5 py-0.5 text-[8px]" style={{ borderColor: line, color: muted }}>
              Months ▾
            </span>
          </div>
          <div className="mt-2 flex items-center gap-2">
            <div
              className="relative h-16 w-16 shrink-0 rounded-full"
              style={{
                background: `conic-gradient(${accent} 0 41%, ${accentMid} 41% 53%, ${accentLight} 53% 84%, #eee 84% 100%)`,
              }}
            >
              <div className="absolute inset-[18%] flex items-center justify-center rounded-full bg-white text-[8px] font-semibold">
                Rs 10k
              </div>
            </div>
            <ul className="space-y-1 text-[8px] text-[#666]">
              <li className="flex items-center gap-1">
                <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
                Repairing 41%
              </li>
              <li className="flex items-center gap-1">
                <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: accentMid }} />
                Tyres 12%
              </li>
              <li className="flex items-center gap-1">
                <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: accentLight }} />
                Car Detailing 31%
              </li>
            </ul>
          </div>
        </Card>
      </div>

      <div className="mt-2 grid grid-cols-[1.35fr_0.85fr] gap-2">
        <Card>
          <div className="flex items-center justify-between gap-2">
            <p className="text-[10px] font-medium">Product with reducing sales</p>
            <div className="flex gap-2 text-[7px] text-[#888]">
                <span className="inline-flex items-center gap-0.5">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} /> Hot Sales
              </span>
              <span className="inline-flex items-center gap-0.5">
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: '#F2C94C' }} /> Low Sales
              </span>
            </div>
          </div>
          <table className="mt-1 w-full text-[8px]">
            <thead>
              <tr className="text-left text-[#999]">
                {['Category', 'Item Code', 'Item Name', 'Size', 'Quantity'].map((h) => (
                  <th key={h} className="py-0.5 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Installments', '1234', 'Spoiler', '17"', '18', 'high'],
                ['Installments', '1235', 'Sidekits', 'L', '8', 'low'],
                ['Safety', '2201', 'Helmet', 'L', '4', 'low'],
              ].map((row) => (
                <tr key={row.join('-')} className="border-t" style={{ borderColor: line }}>
                  <td className="py-0.5">
                    <span className="inline-flex items-center gap-1">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ background: row[5] === 'high' ? accent : '#F2C94C' }}
                      />
                      {row[0]}
                    </span>
                  </td>
                  <td className="py-0.5">{row[1]}</td>
                  <td className="py-0.5">{row[2]}</td>
                  <td className="py-0.5">{row[3]}</td>
                  <td className="py-0.5">{row[4]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <Card>
          <p className="text-[10px] font-medium">Low Stock</p>
          <table className="mt-1 w-full text-[8px]">
            <thead>
              <tr className="text-left text-[#999]">
                <th className="py-0.5 font-medium">Item Code</th>
                <th className="py-0.5 font-medium">Item Name</th>
                <th className="py-0.5 font-medium">Quantity</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['9001', 'Tyres', '0', accent],
                ['9002', 'Engine', '1', '#F2C94C'],
                ['9003', 'Brakes', '3', '#F2C94C'],
                ['9004', 'Brakes', '2', '#F2C94C'],
              ].map((row) => (
                <tr key={row.join('-')} className="border-t" style={{ borderColor: line }}>
                  <td className="py-0.5">{row[0]}</td>
                  <td className="py-0.5">{row[1]}</td>
                  <td className="py-0.5 font-semibold" style={{ color: row[3] }}>
                    {row[2]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </AppChrome>
  )
}

export function BillsScreen() {
  const bills = Array.from({ length: 6 }, () => ['98785', '13/03/24', '01:45', '2000/-'] as const)
  return (
    <AppChrome active="Bills" title="Bills">
      <div className="grid grid-cols-[1.15fr_0.85fr] gap-2">
        <Card className="relative">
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
                  key={`${row[0]}-${i}`}
                  className="border-t"
                  style={{
                    borderColor: line,
                    background: i === 0 ? accent : undefined,
                    color: i === 0 ? '#fff' : ink,
                  }}
                >
                  {row.map((cell) => (
                    <td key={`${cell}-${i}`} className="py-1 pl-0.5">
                      {cell}
                    </td>
                  ))}
                  <td className="pr-1 text-right">⋮</td>
                </tr>
              ))}
            </tbody>
          </table>
          <OrangeScroll />
        </Card>

        <Card>
          <p className="mb-1.5 text-[10px] font-medium">Current Bill</p>
          <div className="flex items-center gap-2">
            <Avatar size={28} label="SA" face="sara" />
            <div>
              <p className="text-[10px] font-semibold">Sana Ahmed</p>
              <p className="text-[8px] text-[#888]">914-111-7392</p>
            </div>
          </div>
          <div className="mt-2 rounded-[10px] border p-2" style={{ borderColor: line }}>
            <BaberLogo height={28} className="mb-1" />
            <p className="mt-1 text-[8px] text-[#888]">Bill No: 94857382</p>
            <p className="mt-2 text-[8px] font-medium">Item Details</p>
            <div className="mt-1 space-y-1 text-[8px]">
              <div className="flex justify-between">
                <span className="text-[#888]">Item No</span>
                <span>987854</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#888]">Item Name</span>
                <span>Tyres</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#888]">Issue Date</span>
                <span>13/03/24</span>
              </div>
              <div className="flex justify-between border-t pt-1" style={{ borderColor: line }}>
                <span className="text-[#888]">Amount</span>
                <span>50k</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#888]">Tax</span>
                <span>10k</span>
              </div>
              <p className="pt-1 text-center text-[10px] font-semibold" style={{ color: accent }}>
                50k + 10k = 60k
              </p>
            </div>
            <Barcode />
          </div>
          <button
            type="button"
            className="mt-2 w-full rounded-[8px] py-1.5 text-[10px] font-semibold text-white"
            style={{ background: accent }}
          >
            Print Bill
          </button>
        </Card>
      </div>
    </AppChrome>
  )
}

export function CustomersScreen() {
  const customers = [
    ['AHMED BUX', '123@gmail.com', '28/03/24'],
    ['SARA AHMED', 'sara@mail.com', '25/03/24'],
    ['OMAR KHAN', 'omar@mail.com', '24/03/24'],
    ['LAYLA NOOR', 'layla@mail.com', '22/03/24'],
    ['ALI RAZA', 'ali@mail.com', '20/03/24'],
  ]
  return (
    <AppChrome active="Customers" title="Customers">
      <div className="grid grid-cols-[0.95fr_1.05fr] gap-2">
        <Card>
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="text-[10px] font-medium">Customers</p>
            <SearchField placeholder="Search Customers" />
          </div>
          <ul className="divide-y" style={{ borderColor: line }}>
            {customers.map((c, i) => (
              <li
                key={c[0]}
                className="flex items-center gap-2 px-1 py-1.5"
                style={i === 0 ? { background: accentSoft, borderRadius: 8 } : undefined}
              >
                <Avatar size={22} label={c[0].slice(0, 2)} face={i === 0 ? 'ahmed' : 'initials'} tone={i % 2 ? 'cool' : 'warm'} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[9px] font-semibold">{c[0]}</p>
                  <p className="truncate text-[8px] text-[#888]">{c[1]}</p>
                </div>
                <span className="text-[8px] text-[#999]">{c[2]}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="relative flex flex-col">
          <div className="flex items-start justify-between gap-2 border-b pb-2" style={{ borderColor: line }}>
            <div className="flex items-center gap-2">
              <Avatar size={32} label="AB" face="ahmed" />
              <div>
                <p className="text-[11px] font-semibold">AHMED BUX</p>
                <p className="text-[8px] text-[#888]">123@gmail.com</p>
              </div>
            </div>
            <p className="text-[8px] text-[#888]">+923073228468</p>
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
              {[
                ['56790', '12/02/24', '09:45', 'Rs 1500'],
                ['56789', '10/02/24', '14:20', 'Rs 2200'],
              ].map((row) => (
                <tr key={row[0]} className="border-t" style={{ borderColor: line }}>
                  {row.map((cell) => (
                    <td key={cell} className="py-0.5">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-[9px] font-medium">Items Bought</p>
          <table className="mt-1 w-full text-[8px]">
            <thead>
              <tr className="text-left text-[#999]">
                {['Item Name', 'Item Code', 'Quantity', 'Sale Price'].map((h) => (
                  <th key={h} className="py-0.5 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-t" style={{ borderColor: line }}>
                <td className="py-0.5">Engine</td>
                <td className="py-0.5">B987</td>
                <td className="py-0.5">1</td>
                <td className="py-0.5">Rs 1500</td>
              </tr>
              <tr className="border-t" style={{ borderColor: line }}>
                <td className="py-0.5">Tyre</td>
                <td className="py-0.5">T221</td>
                <td className="py-0.5">4</td>
                <td className="py-0.5">Rs 50k</td>
              </tr>
            </tbody>
          </table>
          <OrangeScroll />
          <button
            type="button"
            className="mt-auto flex w-full items-center justify-center gap-1.5 rounded-[8px] py-1.5 text-[10px] font-semibold text-white"
            style={{ background: accent }}
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
            </svg>
            Message
          </button>
        </Card>
      </div>
    </AppChrome>
  )
}

export function InventoryScreen() {
  const categories = ['Instalments', 'Safety and Security', 'Navigation', 'Entertainment']
  const items = [
    ['123456', 'Spoiler', '22', '14,000'],
    ['123456', 'Sidekits', '13', '10,000'],
    ['123456', 'Spoiler', '22', '14,000'],
    ['123456', 'Sidekits', '13', '10,000'],
    ['123456', 'Spoiler', '22', '14,000'],
    ['123456', 'Sidekits', '13', '10,000'],
  ]
  return (
    <AppChrome active="Inventory" title="Items">
      <div className="grid grid-cols-2 gap-2">
        <Card className="flex flex-col">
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
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M4 8l8-4 8 4v8l-8 4-8-4V8z" stroke="currentColor" strokeWidth="1.6" />
                  </svg>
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
        </Card>

        <Card className="relative flex flex-col">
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
              {items.map((row, i) => (
                <tr key={`${row.join('-')}-${i}`} className="border-t" style={{ borderColor: line }}>
                  {row.map((cell) => (
                    <td key={`${cell}-${i}`} className="py-1">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <OrangeScroll />
          <button
            type="button"
            className="mt-2 w-full rounded-[8px] py-1.5 text-[10px] font-semibold text-white"
            style={{ background: accent }}
          >
            + Add Item
          </button>
        </Card>
      </div>
    </AppChrome>
  )
}

export function SalesScreen() {
  const sales = Array.from({ length: 6 }, () => ['Engine', '0897', '50', '60k', '1500k'])
  const buys = Array.from({ length: 4 }, () => ['Brake', '2233', '200', '200'])
  return (
    <AppChrome active="Sales" title="Sales">
      <div className="grid grid-cols-[1.2fr_0.8fr] gap-2">
        <Card className="relative">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <p className="text-[10px] font-medium">Item Sales</p>
            <SearchField />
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
          <OrangeScroll />
        </Card>

        <div className="space-y-2">
          <Card>
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <p className="text-[10px] font-medium">Item Bought</p>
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
          </Card>
          <Card>
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-medium">Total Income</p>
              <span className="rounded-[6px] border px-1.5 py-0.5 text-[8px]" style={{ borderColor: line, color: muted }}>
                Weekly ▾
              </span>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <div
                className="relative h-14 w-14 shrink-0 rounded-full"
                style={{
                  background: `conic-gradient(${accent} 0 61%, ${accentMid} 61% 79%, ${accentLight} 79% 100%)`,
                }}
              >
                <div className="absolute inset-[18%] flex items-center justify-center rounded-full bg-white text-[7px] font-semibold">
                  Rs 400k
                </div>
              </div>
              <ul className="space-y-0.5 text-[8px] text-[#666]">
                <li className="flex items-center gap-1">
                  <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
                  Engine 61%
                </li>
                <li className="flex items-center gap-1">
                  <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: accentMid }} />
                  Gear 18%
                </li>
                <li className="flex items-center gap-1">
                  <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: accentLight }} />
                  Lights 21%
                </li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </AppChrome>
  )
}

export function MessagesScreen() {
  const threads = Array.from({ length: 6 }, (_, i) => ['AHMED BUX', 'Hot...', `0${2 - (i % 2)}/04/24`])
  return (
    <AppChrome active="Messages" title="Messages">
      <div className="grid grid-cols-[0.9fr_1.1fr] gap-2">
        <Card>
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
          <ul className="space-y-0.5">
            {threads.map((t, i) => (
              <li
                key={`${t[0]}-${i}`}
                className="flex items-center gap-2 rounded-[8px] px-1 py-1.5"
                style={i === 0 ? { background: accentSoft } : undefined}
              >
                <Avatar size={22} label="AB" face="ahmed" />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[9px] font-semibold">{t[0]}</p>
                  <p className="truncate text-[8px] text-[#888]">{t[1]}</p>
                </div>
                <span className="text-[8px] text-[#999]">{t[2]}</span>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="flex flex-col">
          <div className="flex items-center justify-between border-b pb-2" style={{ borderColor: line }}>
            <div className="flex items-center gap-2">
              <Avatar size={22} label="AB" face="ahmed" />
              <p className="text-[11px] font-semibold">AHMED BUX</p>
            </div>
            <span className="text-[#999]">⋮</span>
          </div>
          <div className="mt-2 flex-1 space-y-2 overflow-hidden">
            <div className="flex items-end gap-1">
              <Avatar size={16} label="AB" face="ahmed" />
              <p className="max-w-[85%] rounded-[12px] bg-[#f0f0f0] px-2.5 py-1.5 text-[8px] leading-snug">
                Hello, Your parcel has been packed, it will be formed in 2 days.
              </p>
            </div>
            <p
              className="ml-auto max-w-[80%] rounded-[12px] px-2.5 py-1.5 text-[8px] leading-snug text-white"
              style={{ background: accent }}
            >
              I was waiting for this since long. thnx
            </p>
            <p
              className="ml-auto max-w-[70%] rounded-[12px] px-2.5 py-1.5 text-[8px] leading-snug text-white"
              style={{ background: accent }}
            >
              Give more services.
            </p>
            <div className="flex items-end gap-1">
              <Avatar size={16} label="AB" face="ahmed" />
              <p className="max-w-[85%] rounded-[12px] bg-[#f0f0f0] px-2.5 py-1.5 text-[8px] leading-snug">
                Great, having a good time at operating and closing.
              </p>
            </div>
            <p className="text-center text-[7px] text-[#bbb]">08/04/2024</p>
            <p
              className="ml-auto max-w-[80%] rounded-[12px] px-2.5 py-1.5 text-[8px] leading-snug text-white"
              style={{ background: accent }}
            >
              Good job &amp; thanks to you...
            </p>
          </div>
          <div
            className="mt-2 flex items-center gap-2 rounded-[20px] px-2.5 py-1.5"
            style={{ background: accent }}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/25 text-[9px] text-white" aria-hidden="true">
              +
            </span>
            <span className="flex-1 text-[9px] text-white/90">Start typing...</span>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke="#fff" strokeWidth="2" strokeLinejoin="round" />
            </svg>
          </div>
        </Card>
      </div>
    </AppChrome>
  )
}

function LabeledField({
  label,
  value,
}: {
  label: string
  value: string
}) {
  return (
    <label className="block text-[8px] text-[#888]">
      {label}
      <input
        readOnly
        value={value}
        className="mt-0.5 w-full rounded-[8px] border bg-white px-2 py-1.5 text-[9px] text-[#222]"
        style={{ borderColor: accent }}
      />
    </label>
  )
}

function BillActions() {
  return (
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
        className="inline-flex items-center gap-1 rounded-[8px] px-2.5 py-1.5 text-[9px] font-semibold text-white"
        style={{ background: accent }}
      >
        Proceed to Payment
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M8 12h8M12 8l4 4-4 4" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  )
}

function CustomerPickList({ highlight = 0 }: { highlight?: number }) {
  const rows = [
    ['AHMED BUX', '94687362', '28/07/24'],
    ['SARA AHMED', '84687382', '28/07/24'],
    ['OMAR KHAN', '33152294', '22/07/24'],
    ['LAYLA NOOR', '99028100', '20/07/24'],
  ]
  return (
    <ul className="mt-2 space-y-1">
      {rows.map((row, i) => (
        <li
          key={row[0]}
          className="flex items-center gap-2 rounded-[8px] px-1.5 py-1.5"
          style={i === highlight ? { background: accentSoft } : undefined}
        >
          <Avatar size={22} label={row[0].slice(0, 2)} face={i === 0 ? 'ahmed' : 'initials'} />
          <div className="min-w-0 flex-1">
            <p className="text-[9px] font-semibold">{row[0]}</p>
            <p className="text-[8px] text-[#888]">{row[1]}</p>
          </div>
          <span className="text-[8px] text-[#999]">{row[2]}</span>
        </li>
      ))}
    </ul>
  )
}

export function NewBillScreen({ step }: { step: 1 | 2 | 3 }) {
  const tabs = ['Customers', 'Item Detail', 'Payment'] as const
  return (
    <AppChrome active="Bills" title="Bills">
      <Card className="p-2.5">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold">New Bill</p>
          <SearchField placeholder="Search" />
        </div>
        <div className="flex gap-4 border-b text-[9px]" style={{ borderColor: line }}>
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
              <CustomerPickList />
            </div>
            <div className="space-y-2 text-[9px]">
              <div className="flex flex-wrap gap-3 text-[8px] text-[#888]">
                <span>Billno. 23455</span>
                <span>25/07/2024</span>
                <span>12:45 PM</span>
              </div>
              <p className="font-medium">Customer Detail</p>
              <LabeledField label="Customer Name" value="Ahmed Bux" />
              <LabeledField label="Ph. No." value="000-111-000" />
              <LabeledField label="Email ID" value="123@gmail.com" />
              <p className="pt-1 font-medium">Item Details</p>
              <div className="grid grid-cols-2 gap-1.5">
                <LabeledField label="Item Code" value="9900" />
                <LabeledField label="Item Name" value="Tyres" />
                <LabeledField label="Quantity" value="4" />
                <LabeledField label="Amount" value="50k" />
              </div>
              <button type="button" className="text-[9px] font-medium" style={{ color: accent }}>
                + Add another item
              </button>
              <div className="space-y-1 border-t pt-2 text-[9px]" style={{ borderColor: line }}>
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>Rs 30,000</span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Discount</span>
                  <span className="rounded border px-1.5 py-0.5" style={{ borderColor: line }}>
                    10%
                  </span>
                </div>
                <div className="flex justify-between gap-2">
                  <span>Tax</span>
                  <span className="rounded border px-1.5 py-0.5" style={{ borderColor: line }}>
                    10%
                  </span>
                </div>
                <div className="flex justify-between font-semibold">
                  <span>Total</span>
                  <span style={{ color: accent }}>Rs 28,200</span>
                </div>
              </div>
              <BillActions />
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="mt-2 grid grid-cols-[0.9fr_1.1fr] gap-2">
            <div>
              <CustomerPickList highlight={0} />
            </div>
            <div className="space-y-2 text-[9px]">
              <div className="flex flex-wrap gap-3 text-[8px] text-[#888]">
                <span>Bill No: 23456</span>
                <span>25/08/2024</span>
                <span>12:45 PM</span>
              </div>
              <p className="font-medium">Customer Detail</p>
              <LabeledField label="Customer Name" value="Ahmed Bux" />
              <LabeledField label="Ph. No." value="034567882" />
              <LabeledField label="Email ID" value="123@gmail.com" />
              <p className="font-medium">Item Details</p>
              <div className="grid grid-cols-2 gap-1.5">
                <LabeledField label="Item Code" value="3800" />
                <LabeledField label="Item Name" value="Tyres" />
                <LabeledField label="Quantity" value="4" />
                <LabeledField label="Amount" value="15k" />
              </div>
              <button type="button" className="text-[9px] font-medium" style={{ color: accent }}>
                + Add another item
              </button>
              <div className="space-y-1 border-t pt-2" style={{ borderColor: line }}>
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>Rs 56,000</span>
                </div>
                <div className="flex justify-between">
                  <span>Discount</span>
                  <span className="rounded border px-1.5 py-0.5" style={{ borderColor: line }}>
                    10%
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Tax</span>
                  <span className="rounded border px-1.5 py-0.5" style={{ borderColor: line }}>
                    10%
                  </span>
                </div>
                <div className="flex justify-between text-[11px] font-semibold">
                  <span>Total</span>
                  <span style={{ color: accent }}>Rs 38,088</span>
                </div>
              </div>
              <BillActions />
            </div>
          </div>
        ) : null}

        {step === 3 ? (
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="rounded-[12px] border bg-white p-3 text-[9px]" style={{ borderColor: line }}>
              <BaberLogo height={28} className="mb-1" />
              <p className="mt-2 text-[#888]">Bill No: 54687352</p>
              <p className="mt-2 font-medium">Item Details</p>
              <div className="mt-1 grid grid-cols-3 gap-1">
                {[
                  ['Item', 'Tyre'],
                  ['Price', '1000'],
                  ['Qty', '4'],
                ].map(([lab, val]) => (
                  <div key={lab} className="rounded-[6px] border px-1 py-1 text-center" style={{ borderColor: line }}>
                    <p className="text-[7px] text-[#999]">{lab}</p>
                    <p>{val}</p>
                  </div>
                ))}
              </div>
              <div className="mt-2 grid grid-cols-3 gap-1">
                {[
                  ['Sub Total', '50k'],
                  ['Tax', '15%'],
                  ['Discount', '40%'],
                ].map(([lab, val]) => (
                  <div key={lab} className="rounded-[6px] border px-1 py-1 text-center" style={{ borderColor: line }}>
                    <p className="text-[7px] text-[#999]">{lab}</p>
                    <p>{val}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 rounded-[8px] border px-2 py-1.5 text-center font-semibold" style={{ borderColor: accent, color: accent }}>
                Total Bill: 36k
              </p>
            </div>
            <div className="rounded-[12px] border bg-white p-3 text-center text-[9px]" style={{ borderColor: line }}>
              <button type="button" className="block text-left text-[9px] font-medium" style={{ color: accent }}>
                ← Back
              </button>
              <BaberLogo height={24} className="mb-1 mt-2" />
              <p className="mt-2 text-[#888]">To Pay</p>
              <p className="text-[22px] font-semibold tracking-tight" style={{ color: ink }}>
                39,000
              </p>
              <p className="mt-3 font-medium">Payment Method</p>
              <div className="mt-2 flex justify-center gap-2">
                {['Card', 'PayPal', 'Cash'].map((m) => (
                  <div
                    key={m}
                    className="flex min-w-[48px] flex-col items-center gap-1 rounded-[8px] border px-2 py-2 text-[8px]"
                    style={{ borderColor: accent, color: accent }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <rect x="3" y="7" width="18" height="10" rx="2" stroke="currentColor" strokeWidth="1.6" />
                      <circle cx="12" cy="12" r="2" stroke="currentColor" strokeWidth="1.6" />
                    </svg>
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
                  Discounted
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
      </Card>
    </AppChrome>
  )
}

function SettingsNav({ active }: { active: 'Profile' | 'Appearance' }) {
  return (
    <Card>
      {(
        [
          { id: 'Profile' as const, icon: <UserIcon color={active === 'Profile' ? '#fff' : muted} /> },
          { id: 'Appearance' as const, icon: <MonitorIcon color={active === 'Appearance' ? '#fff' : muted} /> },
        ] as const
      ).map((item) => {
        const on = item.id === active
        return (
          <div
            key={item.id}
            className="mb-1 flex items-center justify-between rounded-[8px] px-2 py-2 text-[10px] font-medium last:mb-0"
            style={on ? { background: accent, color: '#fff' } : { color: '#666' }}
          >
            <span>{item.id}</span>
            {item.icon}
          </div>
        )
      })}
    </Card>
  )
}

export function ProfileScreen() {
  return (
    <AppChrome active="Dashboard" title="Settings">
      <div className="grid grid-cols-[0.55fr_1.45fr] gap-2">
        <SettingsNav active="Profile" />
        <Card className="p-3 text-center">
          <div className="mx-auto w-fit">
            <Avatar size={64} label="SA" face="sara" />
          </div>
          <button type="button" className="mt-2 inline-flex items-center gap-1 text-[10px] font-medium text-[#3B82F6]">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4 20h4l10-10-4-4L4 16v4z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
            </svg>
            Edit Profile
          </button>
          <div className="mt-3 space-y-2 text-left text-[9px]">
            {[
              ['Name', 'Sara Ahmed'],
              ['Phone number', '03315228498'],
              ['Email ID', 'ahmeddaturky@gmail.com'],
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
        </Card>
      </div>
    </AppChrome>
  )
}

export function AppearanceScreen() {
  return (
    <AppChrome active="Dashboard" title="Settings">
      <div className="grid grid-cols-[0.55fr_1.45fr] gap-2">
        <SettingsNav active="Appearance" />
        <Card className="p-3">
          <p className="text-[11px] font-semibold">Theme</p>
          <div className="mt-2 grid grid-cols-2 gap-2">
            <div className="rounded-[10px] border-2 p-2" style={{ borderColor: accent }}>
              <div className="overflow-hidden rounded-[6px] border border-[#eee] bg-[#f7f7f7] p-1.5">
                <div className="mb-1 h-1.5 w-8 rounded" style={{ background: accent }} />
                <div className="space-y-1">
                  <div className="h-1.5 rounded bg-[#e5e5e5]" />
                  <div className="h-1.5 w-2/3 rounded bg-[#e5e5e5]" />
                </div>
              </div>
              <p className="mt-1 text-center text-[9px] font-medium" style={{ color: accent }}>
                Light
              </p>
            </div>
            <div className="rounded-[10px] border p-2" style={{ borderColor: line }}>
              <div className="overflow-hidden rounded-[6px] bg-[#2a2a2a] p-1.5">
                <div className="mb-1 h-1.5 w-8 rounded bg-[#555]" />
                <div className="space-y-1">
                  <div className="h-1.5 rounded bg-[#444]" />
                  <div className="h-1.5 w-2/3 rounded bg-[#444]" />
                </div>
              </div>
              <p className="mt-1 text-center text-[9px] font-medium text-[#888]">Dark</p>
            </div>
          </div>
          <p className="mt-3 text-[9px] text-[#888]">Text Size</p>
          <div className="relative mt-1.5 h-1.5 rounded-full bg-[#eee]">
            <div className="absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow" style={{ background: accent }} />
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
        </Card>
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
          <span className="relative inline-block px-1 font-normal" style={{ color: accent }}>
            <span className="absolute inset-x-0 bottom-[0.08em] h-[0.34em] rounded-[3px]" style={{ background: accentSoft }} aria-hidden="true" />
            <span className="relative">Design</span>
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
        screen={<LoginScreen />}
      />

      <div className="mx-auto max-w-[720px] px-5 pb-2 pt-6 text-center sm:px-8">
        <h3 className="text-[28px] font-semibold tracking-[-0.02em] sm:text-[34px]">
          POS{' '}
          <span className="relative inline-block px-1 font-normal" style={{ color: accent }}>
            <span className="absolute inset-x-0 bottom-[0.08em] h-[0.34em] rounded-[3px]" style={{ background: accentSoft }} aria-hidden="true" />
            <span className="relative">Dashboard</span>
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
        screen={<DashboardScreen />}
      />

      <FeatureBlock
        title="Track your bills"
        body="Record all your bills to have a more effective and organized system for tracking customers with a digital bill copy that makes things easy for the shopkeeper."
        screen={<BillsScreen />}
      />

      <FeatureBlock
        title="Stay On Top Of Customer Data"
        body="Track each customer's average order value, previous bills, items bought, and previous messages."
        imageFirst
        screen={<CustomersScreen />}
      />

      <FeatureBlock
        title="Manage Inventory"
        body="Effortlessly categorize and track all your inventory dynamically."
        screen={<InventoryScreen />}
      />

      <FeatureBlock
        title="Sales"
        body="Maintain and categorize your sales to manage your accounts effectively."
        screen={<SalesScreen />}
      />

      <FeatureBlock
        title="Messages"
        body="Reach out to customers with messages and new offers and maintain relationships."
        imageFirst
        screen={<MessagesScreen />}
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
        screen={<NewBillScreen step={1} />}
      />

      <FeatureBlock
        title="New Bill 2"
        body="In this section, users can seamlessly add item details, ensuring a smooth and intuitive process for bill calculation."
        imageFirst
        screen={<NewBillScreen step={2} />}
      />

      <FeatureBlock
        title="New Bill 3"
        body="In the third and final section, the confirmation tab and payment method options will appear, allowing users to choose how to proceed with the payment or to cancel the transaction."
        imageFirst
        screen={<NewBillScreen step={3} />}
      />

      <FeatureBlock
        title="Profile"
        body="Here, users can edit their personal information, such as their name, contact details, and profile image."
        imageFirst
        screen={<ProfileScreen />}
      />

      <FeatureBlock
        title="Appearance"
        body="In the Appearance menu, users can choose between dark and light modes for their comfort, as well as adjust text size and language settings."
        imageFirst
        screen={<AppearanceScreen />}
      />
    </div>
  )
}
