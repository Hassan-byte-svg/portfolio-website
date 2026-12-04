/**
 * ThinkFlow product screens — coded HTML/CSS (no PNG device mockups).
 */

import type { ReactNode } from 'react'

const green = '#75B798'
const ink = '#111111'
const muted = '#767676'
const line = '#E5E7EB'
const soft = '#F3F4F6'
const sideBg = '#F7F7F8'

function TrafficLights() {
  return (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
    </div>
  )
}

function TopIcons() {
  return (
    <div className="flex items-center gap-3 text-[#9CA3AF]" aria-hidden="true">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <path d="M6 9a6 6 0 0112 0c0 7 3 7 3 7H3s3 0 3-7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M10 19a2 2 0 004 0" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 2v2M12 20v2M2 12h2M20 12h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 16v-1c0-1.5 1.5-2 1.5-3.5A2.5 2.5 0 0012 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="12" cy="18.5" r="0.8" fill="currentColor" />
      </svg>
    </div>
  )
}

function Dot({ color }: { color: string }) {
  return <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color }} />
}

function BriefcaseIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="8" width="18" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 8V6a2 2 0 012-2h2a2 2 0 012 2v2M3 13h18" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

const workspaces = [
  { name: 'Product Design', color: '#75B798', icon: 'bag' },
  { name: 'Frontend', color: '#3B82F6', icon: 'code' },
  { name: 'Research', color: '#75B798', icon: 'book' },
  { name: 'Marketing', color: '#EAB308', icon: 'megaphone' },
] as const

function WsIcon({ kind, color }: { kind: string; color: string }) {
  const stroke = color
  if (kind === 'code') {
    return (
      <span className="text-[10px] font-semibold" style={{ color: stroke }}>
        {'</>'}
      </span>
    )
  }
  if (kind === 'book') {
    return (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 5h7v14H4a1 1 0 01-1-1V6a1 1 0 011-1zM13 5h7a1 1 0 011 1v12a1 1 0 01-1 1h-7V5z" stroke={stroke} strokeWidth="1.6" />
      </svg>
    )
  }
  if (kind === 'megaphone') {
    return (
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 10v4h3l7 4V6L7 10H4zM18 9v6" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }
  return <BriefcaseIcon className="text-[#75B798]" />
}

function Sidebar({ createOnly = false, active = 'Product Design' }: { createOnly?: boolean; active?: string }) {
  return (
    <aside
      className="flex w-[176px] shrink-0 flex-col border-r px-3.5 pb-4 pt-3.5 sm:w-[200px]"
      style={{ background: '#FFFFFF', borderColor: line }}
    >
      <TrafficLights />
      <p className="mt-5 text-[13px] font-semibold tracking-[-0.01em]" style={{ color: '#4B5563' }}>
        Workspace
      </p>
      {createOnly ? (
        <button type="button" className="mt-4 text-left text-[12px] font-medium" style={{ color: muted }}>
          Create Workspace +
        </button>
      ) : (
        <>
          <ul className="mt-3 space-y-1">
            {workspaces.map((ws) => {
              const isActive = ws.name === active
              return (
                <li
                  key={ws.name}
                  className="flex items-center gap-2 rounded-[10px] px-2.5 py-2 text-[12px]"
                  style={{
                    background: isActive ? soft : 'transparent',
                    color: isActive ? ink : muted,
                  }}
                >
                  <Dot color={ws.color} />
                  <WsIcon kind={ws.icon} color={ws.color} />
                  <span className="truncate font-medium">{ws.name}</span>
                </li>
              )
            })}
          </ul>
          <button type="button" className="mt-auto pt-8 text-left text-[12px] font-medium" style={{ color: muted }}>
            Create Workspace +
          </button>
        </>
      )}
    </aside>
  )
}

function MacWindow({
  children,
  className = '',
  createOnlySidebar = false,
  showSidebar = true,
}: {
  children: ReactNode
  className?: string
  createOnlySidebar?: boolean
  showSidebar?: boolean
}) {
  return (
    <div
      className={`case-study-screen mx-auto w-full overflow-hidden rounded-[14px] border bg-white shadow-[0_8px_28px_rgba(15,23,43,0.06)] ${className}`}
      style={{ borderColor: '#D1D5DB' }}
    >
      <div className="flex min-h-[420px] text-left">
        {showSidebar ? <Sidebar createOnly={createOnlySidebar} /> : null}
        <div className="flex min-w-0 flex-1 flex-col bg-white">
          <div className="flex items-center justify-end px-4 py-3">
            <TopIcons />
          </div>
          <div className="min-h-0 flex-1 px-4 pb-4 sm:px-5">{children}</div>
        </div>
      </div>
    </div>
  )
}

function VsCodeGlyph({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#0078D4" d="M17.5 2.5l-9 7.2L3.8 6.6 2 7.7v8.6l1.8 1.1 4.7-3.1 9 7.2L22 19.4V4.6L17.5 2.5z" />
      <path fill="#1B9CE2" d="M17.5 2.5L22 4.6v14.8l-4.5 2.1V2.5z" opacity=".85" />
    </svg>
  )
}

function FigmaGlyph({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 38 57" aria-hidden="true">
      <path fill="#F24E1E" d="M19 28.5a9.5 9.5 0 115.6-17H19v17z" />
      <path fill="#FF7262" d="M9.5 0A9.5 9.5 0 019.5 19H19V0H9.5z" />
      <path fill="#A259FF" d="M19 19H9.5a9.5 9.5 0 000 19H19V19z" />
      <path fill="#1ABCFE" d="M19 38H9.5A9.5 9.5 0 1019 47.5V38z" />
      <path fill="#0ACF83" d="M28.5 19A9.5 9.5 0 1128.5 38 9.5 9.5 0 0128.5 19z" />
    </svg>
  )
}

function StatusPill({ label, tone }: { label: string; tone: 'blue' | 'red' | 'gray' | 'yellow' | 'green' }) {
  const map = {
    blue: { bg: '#E8F1FF', color: '#2F6FED' },
    red: { bg: '#FDECEC', color: '#D64545' },
    gray: { bg: '#F0F0F2', color: '#6B7280' },
    yellow: { bg: '#FFF6D8', color: '#C28B00' },
    green: { bg: '#E7F6EE', color: '#2F8F5B' },
  }[tone]
  return (
    <span className="rounded-full px-2 py-0.5 text-[9px] font-medium" style={{ background: map.bg, color: map.color }}>
      {label}
    </span>
  )
}

const appCards = [
  { name: 'Visual Studio', cat: 'Development', status: 'Recently Active', tone: 'green' as const, badge: 'Running', badgeTone: 'blue' as const, icon: 'vscode' },
  { name: 'Figma', cat: 'Design Tool', status: 'App not installed', tone: 'red' as const, badge: 'Missing', badgeTone: 'red' as const, icon: 'figma' },
  { name: 'Visual Studio', cat: 'Creative', status: 'Last Seen 2h ago', tone: 'green' as const, badge: 'Per Window', badgeTone: 'blue' as const, icon: 'vscode' },
  { name: 'Visual Studio', cat: 'Development', status: 'Inactive', tone: 'gray' as const, badge: 'App Level', badgeTone: 'gray' as const, icon: 'vscode' },
  { name: 'Figma', cat: 'Research', status: 'Inactive', tone: 'gray' as const, badge: 'Ghost', badgeTone: 'gray' as const, icon: 'figma' },
  { name: 'Figma', cat: 'Productivity', status: 'Last Seen 2h ago', tone: 'green' as const, badge: 'Pinned', badgeTone: 'yellow' as const, icon: 'figma' },
]

function AppCard(card: (typeof appCards)[number]) {
  const statusColor = card.tone === 'green' ? '#2F8F5B' : card.tone === 'red' ? '#D64545' : muted
  return (
    <article
      className="rounded-[14px] border bg-white p-4 shadow-[0_4px_14px_rgba(15,23,43,0.04)]"
      style={{ borderColor: '#EEF0F3' }}
    >
      <div className="flex items-start justify-between gap-2">
        <span className="flex h-11 w-11 items-center justify-center rounded-full" style={{ background: '#F5F6F8' }}>
          {card.icon === 'vscode' ? <VsCodeGlyph size={26} /> : <FigmaGlyph size={26} />}
        </span>
        <StatusPill label={card.badge} tone={card.badgeTone} />
      </div>
      <p className="mt-3.5 text-[13px] font-semibold tracking-[-0.01em]" style={{ color: ink }}>
        {card.name}
      </p>
      <p className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]" style={{ color: muted }}>
        <span>{card.cat}</span>
        <span aria-hidden="true">•</span>
        <span className="inline-flex items-center gap-1.5" style={{ color: statusColor }}>
          <Dot color={statusColor} />
          {card.status}
        </span>
      </p>
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {[
          { border: '#BFDBFE', color: '#2563EB' },
          { border: '#BBF7D0', color: '#16A34A' },
          { border: '#FED7AA', color: '#EA580C' },
        ].map((tag, i) => (
          <span
            key={i}
            className="rounded-full border px-2 py-0.5 text-[9px] font-medium"
            style={{ borderColor: tag.border, color: tag.color }}
          >
            Project tag
          </span>
        ))}
      </div>
    </article>
  )
}

function DashboardBody({ compactFilters = false }: { compactFilters?: boolean }) {
  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-[24px] font-semibold tracking-[-0.02em]" style={{ color: ink }}>
          Product Design
        </h3>
        <div className="flex flex-wrap items-center gap-3 text-[12px]" style={{ color: muted }}>
          <span className="inline-flex items-center gap-1.5">✎ Edit</span>
          <span className="inline-flex items-center gap-1.5">↓ Import</span>
          <span className="inline-flex items-center gap-1.5">↑ Export</span>
          <span className="rounded-[8px] px-3.5 py-2 text-[12px] font-medium text-white" style={{ background: green }}>
            Add Application +
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full border text-[12px]" style={{ borderColor: line }}>
            ···
          </span>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {['Apps', 'Layout', 'Settings'].map((tab, i) => (
            <span
              key={tab}
              className="rounded-[8px] px-3.5 py-1.5 text-[12px] font-medium"
              style={{ background: i === 0 ? soft : 'transparent', color: ink }}
            >
              {tab}
            </span>
          ))}
        </div>
        {!compactFilters ? (
          <div className="flex items-center gap-2 text-[#9CA3AF]" aria-hidden="true">
            <span className="grid grid-cols-2 gap-0.5">
              <span className="h-1.5 w-1.5 rounded-[1px] bg-current" />
              <span className="h-1.5 w-1.5 rounded-[1px] bg-current" />
              <span className="h-1.5 w-1.5 rounded-[1px] bg-current" />
              <span className="h-1.5 w-1.5 rounded-[1px] bg-current" />
            </span>
            <span className="flex flex-col gap-0.5">
              <span className="h-0.5 w-3 rounded bg-current" />
              <span className="h-0.5 w-3 rounded bg-current" />
              <span className="h-0.5 w-3 rounded bg-current" />
            </span>
          </div>
        ) : null}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px]" style={{ color: muted }}>
        <span>Filters:</span>
        {['Members', 'Running', 'Installed'].map((f, i) => (
          <span
            key={f}
            className="rounded-full px-2.5 py-1 font-medium"
            style={{
              background: i === 0 ? soft : 'transparent',
              color: i === 0 ? '#2F6FED' : muted,
            }}
          >
            {f}
          </span>
        ))}
      </div>

      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {appCards.map((card, i) => (
          <AppCard key={`${card.name}-${i}`} {...card} />
        ))}
      </div>
    </>
  )
}

export function TfEmptyScreen() {
  return (
    <MacWindow createOnlySidebar>
      <div className="flex h-full min-h-[400px] flex-col items-center justify-center px-6 text-center">
        <div className="relative h-[72px] w-[72px]" aria-hidden="true">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'conic-gradient(from 200deg, #5BB8C9, #8ED9C8, #6EC4B0, #4FA8C8, #5BB8C9)',
              mask: 'radial-gradient(farthest-side, transparent calc(100% - 10px), #000 calc(100% - 9px))',
              WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 10px), #000 calc(100% - 9px))',
            }}
          />
        </div>
        <h3 className="mt-6 text-[26px] font-semibold tracking-[-0.02em]" style={{ color: ink }}>
          Welcome to ThinkFlow
        </h3>
        <p className="mt-2 max-w-[320px] text-[14px] leading-[1.45]" style={{ color: muted }}>
          Create your first workspace to group apps and restore layouts
        </p>
        <button
          type="button"
          className="mt-7 rounded-[10px] px-5 py-2.5 text-[14px] font-medium text-white"
          style={{ background: green }}
        >
          Create Workspace +
        </button>
        <button type="button" className="mt-4 inline-flex items-center gap-1.5 text-[13px]" style={{ color: muted }}>
          Import Configuration
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M12 3v12M8 11l4 4 4-4M4 19h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </MacWindow>
  )
}

export function TfDashboardScreen({ className = '' }: { className?: string }) {
  return (
    <MacWindow className={className}>
      <DashboardBody />
    </MacWindow>
  )
}

export function TfHeroScreen() {
  return (
    <div className="case-study-screen w-full" style={{ background: 'transparent' }}>
      <div className="mx-auto w-full max-w-[1080px] px-4 py-12 sm:px-10 sm:py-16">
        <TfDashboardScreen className="shadow-[0_24px_60px_rgba(15,23,43,0.12)]" />
      </div>
    </div>
  )
}

/** Close-up of sidebar + app cards (screenshot 2). */
export function TfAngledScreen() {
  return (
    <div className="case-study-screen overflow-hidden rounded-[16px]" style={{ background: '#F3F4F6' }}>
      <div className="origin-top-left scale-[1.15] sm:scale-[1.25]" style={{ width: '90%', marginLeft: '-2%' }}>
        <div
          className="overflow-hidden rounded-[14px] border bg-white shadow-[0_8px_28px_rgba(15,23,43,0.08)]"
          style={{ borderColor: '#D1D5DB' }}
        >
          <div className="flex min-h-[380px] text-left">
            <Sidebar />
            <div className="min-w-0 flex-1 overflow-hidden bg-white px-4 pb-4 pt-3">
              <div className="mb-3 flex items-center gap-2 text-[12px]">
                <span className="rounded-[8px] px-3 py-1.5 font-medium" style={{ background: soft, color: ink }}>
                  Apps
                </span>
                <span style={{ color: muted }}>Members</span>
                <span style={{ color: muted }}>Running</span>
                <span style={{ color: muted }}>Installed</span>
              </div>
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                {appCards.slice(0, 4).map((card, i) => (
                  <AppCard key={`angled-${card.name}-${i}`} {...card} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function OverlayShell({ title, children, hint }: { title: string; children: ReactNode; hint: string }) {
  return (
    <MacWindow>
      <div className="relative min-h-[360px]">
        <div className="pointer-events-none opacity-40">
          <DashboardBody />
        </div>
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 px-3">
          <div className="w-full max-w-[520px] rounded-[20px] px-4 py-4 text-white shadow-xl" style={{ background: '#2A2A2E' }}>
            <p className="text-[11px] font-medium text-white/85">{title}</p>
            {children}
          </div>
          <p className="mt-3 text-center text-[11px] text-white/90">{hint}</p>
        </div>
      </div>
    </MacWindow>
  )
}

export function TfAppSwitcherScreen() {
  const apps = [
    { name: 'Safari', active: false },
    { name: 'VS Code', active: false },
    { name: 'Slack', active: false },
    { name: 'Figma', active: true },
    { name: 'Safari', active: false },
    { name: 'VS Code', active: false },
    { name: 'Slack', active: false },
  ]
  return (
    <OverlayShell title="App Cycler-Workspace: Product Design" hint="Press → or W to view windows. Esc to cancel.">
      <div className="mt-4 flex items-end justify-center gap-2 sm:gap-3">
        {apps.map((app, i) => (
          <div key={`${app.name}-${i}`} className="flex flex-col items-center gap-1">
            <span
              className={`flex items-center justify-center rounded-full ${app.active ? 'h-14 w-14 ring-2 ring-[#3B82F6]' : 'h-11 w-11 opacity-55'}`}
              style={{ background: '#3A3A40' }}
            >
              {app.name === 'Figma' ? <FigmaGlyph size={app.active ? 28 : 20} /> : app.name === 'VS Code' ? <VsCodeGlyph size={app.active ? 26 : 18} /> : (
                <span className="text-[10px] font-semibold text-[#7DD3FC]">S</span>
              )}
            </span>
            <span className={`text-[9px] ${app.active ? 'text-white' : 'text-white/50'}`}>{app.name}</span>
          </div>
        ))}
      </div>
    </OverlayShell>
  )
}

export function TfAppCyclerChip() {
  const apps = ['Safari', 'VS Code', 'Slack', 'Figma', 'Safari', 'VS Code', 'Slack']
  return (
    <div className="case-study-screen w-full overflow-hidden rounded-[24px] px-4 py-4 text-white" style={{ background: '#2A2A2E' }}>
      <p className="text-[11px] text-white/80">App Cycler-Workspace: Product Design</p>
      <div className="mt-3 flex items-end justify-center gap-2">
        {apps.map((name, i) => {
          const active = name === 'Figma' && i === 3
          return (
            <div key={`${name}-${i}`} className="flex flex-col items-center gap-1">
              <span
                className={`flex items-center justify-center rounded-full ${active ? 'h-12 w-12 ring-2 ring-[#3B82F6]' : 'h-9 w-9 opacity-50'}`}
                style={{ background: '#3A3A40' }}
              >
                {name === 'Figma' ? <FigmaGlyph size={active ? 24 : 16} /> : name === 'VS Code' ? <VsCodeGlyph size={active ? 22 : 14} /> : (
                  <span className="text-[9px] font-semibold text-[#7DD3FC]">S</span>
                )}
              </span>
              <span className={`text-[8px] ${active ? 'text-white' : 'text-white/45'}`}>{name}</span>
            </div>
          )
        })}
      </div>
      <p className="mt-3 text-center text-[10px] text-white/55">Press → or W to view windows. Esc to cancel.</p>
    </div>
  )
}

export function TfWsSwitcherScreen() {
  return (
    <OverlayShell title="Workspace Switcher" hint="← → to switch workspace • Enter to select • Esc to cancel">
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {workspaces.map((ws, i) => (
          <div
            key={ws.name}
            className="rounded-[12px] px-2 py-3 text-center"
            style={{ background: '#232429', border: i === 0 ? '1.5px solid #3B82F6' : '1.5px solid transparent' }}
          >
            <span
              className="mx-auto flex h-9 w-9 items-center justify-center rounded-[8px] text-white"
              style={{ background: ws.color }}
            >
              <WsIcon kind={ws.icon} color="#fff" />
            </span>
            <p className="mt-2 flex items-center justify-center gap-1 text-[10px] font-medium text-white">
              <Dot color={ws.color} />
              {ws.name}
            </p>
            <p className="mt-0.5 text-[9px] text-white/50">7 Apps</p>
          </div>
        ))}
      </div>
    </OverlayShell>
  )
}

export function TfWsSwitcherChip() {
  return (
    <div className="case-study-screen w-full overflow-hidden rounded-[24px] px-4 py-4 text-white" style={{ background: '#2D2E32' }}>
      <p className="text-[11px] text-white/85">Workspace Switcher</p>
      <div className="mt-3 grid grid-cols-4 gap-2">
        {workspaces.map((ws, i) => (
          <div
            key={ws.name}
            className="rounded-[12px] px-1.5 py-2.5 text-center"
            style={{ background: '#232429', border: i === 0 ? '1.5px solid #3B82F6' : '1.5px solid transparent' }}
          >
            <span className="mx-auto flex h-8 w-8 items-center justify-center rounded-[8px]" style={{ background: ws.color }}>
              <WsIcon kind={ws.icon} color="#fff" />
            </span>
            <p className="mt-1.5 truncate text-[9px] font-medium text-white">{ws.name}</p>
            <p className="text-[8px] text-white/45">7 Apps</p>
          </div>
        ))}
      </div>
      <p className="mt-3 text-center text-[10px] text-white/55">← → to switch workspace • Enter to select • Esc to cancel</p>
    </div>
  )
}

function AppPickerChrome({ children, title = 'All Applications' }: { children: ReactNode; title?: string }) {
  return (
    <div className="case-study-screen overflow-hidden rounded-[14px] border bg-white shadow-sm" style={{ borderColor: '#D1D5DB' }}>
      <div className="flex min-h-[420px]">
        <aside className="w-[160px] shrink-0 border-r px-3 py-3" style={{ background: sideBg, borderColor: line }}>
          <TrafficLights />
          <p className="mt-5 text-[9px] font-semibold tracking-[0.08em]" style={{ color: muted }}>
            RECENTLY USED
          </p>
          <ul className="mt-2 space-y-2 text-[11px]" style={{ color: muted }}>
            {['VS Code', 'Safari', 'Slack'].map((n) => (
              <li key={n} className="flex items-center gap-2">
                <span className="h-4 w-4 rounded bg-[#E5E7EB]" />
                {n}
              </li>
            ))}
          </ul>
          <div className="my-3 h-px" style={{ background: line }} />
          <p className="text-[9px] font-semibold tracking-[0.08em]" style={{ color: muted }}>
            CATEGORIES
          </p>
          <ul className="mt-2 space-y-1 text-[11px]">
            {['All Applications', 'Development', 'Productivity', 'Communication'].map((n, i) => (
              <li
                key={n}
                className={`rounded-[8px] px-2 py-1.5 ${i === 0 ? 'bg-white shadow-sm' : ''}`}
                style={{ color: i === 0 ? ink : muted }}
              >
                {n}
              </li>
            ))}
          </ul>
        </aside>
        <div className="flex min-w-0 flex-1 flex-col px-4 pb-3 pt-2">
          <p className="text-center text-[11px]" style={{ color: muted }}>
            App Picker
          </p>
          <div className="mt-2 h-px" style={{ background: line }} />
          <h3 className="mt-3 text-[18px] font-semibold" style={{ color: ink }}>
            {title}
          </h3>
          {children}
        </div>
      </div>
    </div>
  )
}

export function TfAppPickerSearch() {
  return (
    <AppPickerChrome>
      <div className="mt-3 flex items-center gap-2 rounded-[10px] border px-3 py-2 text-[12px]" style={{ borderColor: line, color: muted, background: soft }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        Search apps
      </div>
      <div className="flex flex-1 flex-col items-center justify-center py-16 text-center">
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ color: muted }}>
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        <p className="mt-3 text-[16px] font-semibold" style={{ color: '#4F4F4F' }}>
          No App Found
        </p>
        <p className="mt-1 text-[12px]" style={{ color: muted }}>
          Try adjusting your search or filters
        </p>
      </div>
      <p className="mt-auto text-[10px]" style={{ color: muted }}>
        Tip: Drag an app from Finder here to add it. Right-click an app for &apos;Add without launching.&apos;
      </p>
    </AppPickerChrome>
  )
}

export function TfAppPickerAll() {
  const cards = [
    { selected: true, missing: false },
    { selected: false, missing: false },
    { selected: false, missing: true },
    { selected: false, missing: false },
    { selected: false, missing: false },
    { selected: false, missing: false },
  ]
  return (
    <AppPickerChrome>
      <div className="mt-3 flex items-center gap-2 rounded-[10px] border px-3 py-2 text-[12px]" style={{ borderColor: line, color: muted, background: soft }}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        Search apps
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
        {cards.map((c, i) => (
          <article
            key={i}
            className={`relative rounded-[10px] border bg-white p-2.5 ${c.missing ? 'opacity-50' : ''}`}
            style={{ borderColor: c.selected ? '#3B82F6' : line }}
          >
            <span
              className="absolute right-2 top-2 flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border text-[8px] text-white"
              style={{
                borderColor: c.selected ? green : '#D1D5DB',
                background: c.selected ? green : '#fff',
              }}
            >
              {c.selected ? '✓' : ''}
            </span>
            <VsCodeGlyph size={22} />
            <p className="mt-2 text-[10px] font-semibold" style={{ color: ink }}>
              Visual Studio Code
            </p>
            <p className="text-[9px]" style={{ color: muted }}>
              Development
            </p>
            <div className="mt-2 flex flex-wrap gap-1">
              {c.missing ? (
                <span className="text-[8px] text-[#D64545]">Missing on…</span>
              ) : (
                <>
                  <StatusPill label="Installed" tone="green" />
                  <StatusPill label="Running" tone="blue" />
                </>
              )}
            </div>
          </article>
        ))}
      </div>
      <p className="mt-3 text-[10px]" style={{ color: muted }}>
        Tip: Drag an app from Finder here to add it. Right-click an app for &apos;Add without launching.&apos;
      </p>
    </AppPickerChrome>
  )
}

export function TfCreateWorkspaceScreen() {
  const colors = ['#75B798', '#1E3A5F', '#7EC8B2', '#E2B340', '#D97757', '#E08A8A']
  const icons = ['✎', '💼', '📖', '📣', '</>', '▦']
  return (
    <MacWindow createOnlySidebar>
      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <h3 className="text-[22px] font-semibold tracking-[-0.02em]" style={{ color: ink }}>
            Create Workspace
          </h3>
          <p className="mt-1 text-[12px]" style={{ color: muted }}>
            Name your workspace, choose a color and icons and confirm.
          </p>
          <label className="mt-5 block text-[12px] font-semibold" style={{ color: ink }}>
            Workspace Name
          </label>
          <div className="mt-1.5 rounded-[8px] border px-3 py-2 text-[12px]" style={{ borderColor: line, color: muted }}>
            e.g., Development
          </div>
          <p className="mt-1 text-[10px]" style={{ color: muted }}>
            Choose a descriptive name for your window.
          </p>

          <p className="mt-5 text-[12px] font-semibold" style={{ color: ink }}>
            Choose Color
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {colors.map((c, i) => (
              <span
                key={c}
                className="h-7 w-7 rounded-full"
                style={{ background: c, boxShadow: i === 0 ? `0 0 0 2px #fff, 0 0 0 3.5px ${green}` : undefined }}
              />
            ))}
          </div>

          <p className="mt-5 text-[12px] font-semibold" style={{ color: ink }}>
            Icon Selection
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {icons.map((ic, i) => (
              <span
                key={ic}
                className="flex h-9 w-9 items-center justify-center rounded-[8px] border text-[12px]"
                style={{ borderColor: i === 4 ? green : line, background: i === 4 ? '#EAF6F0' : '#fff', color: ink }}
              >
                {ic}
              </span>
            ))}
          </div>

          <p className="mt-5 text-[12px] font-semibold" style={{ color: ink }}>
            Template (Optional)
          </p>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {['Empty Workspace', 'Development Setup', 'Design Workflow', 'Copy existing workspace'].map((t, i) => (
              <label key={t} className="flex items-center gap-2 text-[11px]" style={{ color: ink }}>
                <span
                  className="flex h-3.5 w-3.5 items-center justify-center rounded-full border"
                  style={{ borderColor: i === 0 ? green : '#D1D5DB', background: i === 0 ? green : '#fff' }}
                >
                  {i === 0 ? <span className="h-1.5 w-1.5 rounded-full bg-white" /> : null}
                </span>
                {t}
              </label>
            ))}
          </div>
        </div>

        <div>
          <TfPreviewCard />
          <div className="mt-4 flex items-center justify-end gap-3">
            <button type="button" className="text-[12px]" style={{ color: muted }}>
              Cancel
            </button>
            <button type="button" className="rounded-full px-4 py-2 text-[12px] font-medium text-white" style={{ background: green }}>
              Create Workspace
            </button>
          </div>
        </div>
      </div>
    </MacWindow>
  )
}

export function TfPreviewCard() {
  return (
    <div className="case-study-screen rounded-[12px] border bg-white p-4" style={{ borderColor: line }}>
      <p className="text-[14px] font-semibold" style={{ color: ink }}>
        Preview
      </p>
      <p className="mt-1 text-[11px]" style={{ color: muted }}>
        This is how your workspace will appear in the list and HUD.
      </p>
      <div className="mt-4 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-full text-[12px] font-semibold text-white" style={{ background: green }}>
          {'</>'}
        </span>
        <div>
          <p className="text-[13px] font-semibold" style={{ color: ink }}>
            Development
          </p>
          <p className="text-[11px]" style={{ color: muted }}>
            Workspace Preview
          </p>
        </div>
      </div>
      <label className="mt-4 flex items-start gap-2 text-[11px]" style={{ color: muted }}>
        <span className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded-[3px] border" style={{ borderColor: '#D1D5DB' }} />
        Switch to this workspace when successfully created.
      </label>
    </div>
  )
}

export function TfLayoutsScreen() {
  return (
    <MacWindow>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="text-[22px] font-semibold tracking-[-0.02em]" style={{ color: ink }}>
          Product Design
        </h3>
        <div className="flex gap-3 text-[11px]" style={{ color: muted }}>
          <span>Import</span>
          <span>Export</span>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {['Apps', 'Layout', 'Settings'].map((tab, i) => (
          <span
            key={tab}
            className="rounded-[8px] px-3 py-1 text-[11px] font-medium"
            style={{ background: i === 1 ? soft : 'transparent', color: ink }}
          >
            {tab}
          </span>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <div className="flex min-w-[180px] flex-1 items-center gap-2 rounded-[10px] border px-3 py-2 text-[12px]" style={{ borderColor: line, color: muted }}>
          Search profiles.
        </div>
        <span className="rounded-full px-3 py-2 text-[11px] font-medium text-white" style={{ background: green }}>
          Save current layout as Profile…
        </span>
      </div>
      <div className="mt-3 rounded-[10px] border px-3 py-2 text-[11px]" style={{ borderColor: '#F5C27A', background: '#FFF8EC', color: '#8A5A12' }}>
        Current display setup differs from selected profile. Applying will proportionally map windows on-screen.
        <span className="mt-1 block text-right text-[#C28B00]">Learn more →</span>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2">
        {[
          { title: 'Default-Macbook + 1 External', meta: 'Last used 2 h ago • Exact match', selected: true },
          { title: 'Work Focus - Single Display', meta: 'Last used 1 day ago', selected: false },
        ].map((p) => (
          <article
            key={p.title}
            className="rounded-[12px] border bg-white p-4"
            style={{ borderColor: p.selected ? green : line }}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 text-[18px]" aria-hidden="true">
                💻{p.selected ? ' 🖥️' : ''}
              </div>
              <span style={{ color: muted }}>···</span>
            </div>
            <p className="mt-3 text-[13px] font-semibold" style={{ color: ink }}>
              {p.title}
            </p>
            <p className="mt-1 text-[11px]" style={{ color: muted }}>
              {p.meta}
            </p>
            <div className="mt-3 flex gap-2">
              <span className="rounded-full px-3 py-1.5 text-[11px] font-medium text-white" style={{ background: green }}>
                Apply
              </span>
              <span className="rounded-full px-3 py-1.5 text-[11px]" style={{ background: soft, color: ink }}>
                Rename
              </span>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-5 space-y-3">
        {[
          { label: 'Auto-apply default profile on switch', on: true, premium: false },
          { label: 'Show profiles in switcher HUD', on: false, premium: true },
        ].map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-3 text-[12px]" style={{ color: ink }}>
            <span className="flex items-center gap-2">
              {row.label}
              {row.premium ? (
                <span className="rounded-full bg-[#EDE4FF] px-2 py-0.5 text-[9px] font-medium text-[#7C3AED]">Premium</span>
              ) : null}
            </span>
            <span
              className="relative h-5 w-9 rounded-full"
              style={{ background: row.on ? green : '#D1D5DB' }}
              aria-hidden="true"
            >
              <span
                className="absolute top-0.5 h-4 w-4 rounded-full bg-white shadow"
                style={{ left: row.on ? 16 : 2 }}
              />
            </span>
          </div>
        ))}
      </div>
    </MacWindow>
  )
}
