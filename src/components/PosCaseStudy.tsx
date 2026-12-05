import type { ReactNode } from 'react'
import type { Project } from '../data/content'
import { useTheme } from '../theme/ThemeProvider'
import { CaseStudyFloatControls } from './CaseStudyFloatControls'
import { CaseStudyTopBar } from './CaseStudyTopBar'
import { NextProjectCard } from './NextProjectCard'
import { ComponentsKit, PosHifiDesign } from './PosHifiDesign'
import { AhmedPortrait, PosEmpathyMaps, SaraPortrait } from './PosEmpathyMaps'
import { PosLofiWireframes } from './PosLofiWireframes'
import { UserJourneyMap } from './UserJourneyMap'

const accent = '#F0924C'
const peach = '#FFF3E0'
const ink = '#0F172B'
const navy = '#1F394A'
const muted = '#555555'
const soft = '#FFF8F0'

function Em({ children }: { children: ReactNode }) {
  return (
    <span className="font-medium" style={{ color: accent }}>
      {children}
    </span>
  )
}

function PillTitle({ before, highlight }: { before: string; highlight: string }) {
  return (
    <h2 className="text-center text-[36px] font-light tracking-[-0.02em] sm:text-[44px]">
      {before}{' '}
      <span className="relative inline-block px-1 font-normal" style={{ color: accent }}>
        <span
          className="absolute inset-x-0 bottom-[0.08em] h-[0.34em] rounded-[3px]"
          style={{ background: peach }}
          aria-hidden="true"
        />
        <span className="relative">{highlight}</span>
      </span>
    </h2>
  )
}

function AccentHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="text-center text-[32px] font-medium sm:text-[40px]" style={{ color: accent }}>
      {children}
    </h2>
  )
}

type IaTier = 'root' | 'mid' | 'leaf'

function IaNode({
  label,
  tier = 'mid',
  className = '',
}: {
  label: string
  tier?: IaTier
  className?: string
}) {
  const styles: Record<IaTier, { background: string; borderColor: string; color: string }> = {
    root: { background: '#E8843A', borderColor: '#E8843A', color: ink },
    mid: { background: peach, borderColor: accent, color: ink },
    leaf: { background: '#FFFFFF', borderColor: accent, color: ink },
  }
  return (
    <div
      className={`inline-flex min-w-[108px] items-center justify-center rounded-[4px] border px-3 py-2 text-center text-[12px] font-medium leading-tight sm:min-w-[120px] sm:text-[13px] ${className}`}
      style={styles[tier]}
    >
      {label}
    </div>
  )
}

function IaArrowDown({ className = '' }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center ${className}`} aria-hidden="true">
      <span className="h-4 w-px" style={{ background: '#C9C9C9' }} />
      <span className="text-[10px] leading-none" style={{ color: '#C9C9C9' }}>
        ▼
      </span>
    </div>
  )
}

function IaArrowRight({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`} aria-hidden="true">
      <span className="h-px w-5" style={{ background: '#C9C9C9' }} />
      <span className="text-[9px] leading-none" style={{ color: '#C9C9C9' }}>
        ▶
      </span>
    </div>
  )
}

const flowGrey = '#C9C9C9'
const flowYes = accent
const flowNo = '#9CA3AF'

function FlowCircle({ label }: { label: ReactNode }) {
  return (
    <div
      className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full text-center text-[12px] font-semibold leading-tight sm:h-[84px] sm:w-[84px] sm:text-[13px]"
      style={{ background: accent, color: ink }}
    >
      {label}
    </div>
  )
}

function FlowRect({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div
      className={`inline-flex min-w-[160px] max-w-[220px] items-center justify-center rounded-[6px] border-2 px-3 py-2.5 text-center text-[12px] font-medium leading-snug sm:min-w-[190px] sm:text-[13px] ${className}`}
      style={{ borderColor: accent, background: peach, color: ink }}
    >
      {label}
    </div>
  )
}

function FlowDiamond({ label }: { label: string }) {
  return (
    <div className="relative flex h-[108px] w-[108px] shrink-0 items-center justify-center sm:h-[120px] sm:w-[120px]">
      <div
        className="absolute inset-[14px] rotate-45 rounded-[4px] border-2"
        style={{ borderColor: accent, background: peach }}
        aria-hidden="true"
      />
      <p
        className="relative z-[1] max-w-[84px] text-center text-[11px] font-medium leading-tight sm:max-w-[90px] sm:text-[12px]"
        style={{ color: ink }}
      >
        {label}
      </p>
    </div>
  )
}

function FlowDown({ color = flowGrey }: { color?: string }) {
  return (
    <div className="flex flex-col items-center py-0.5" aria-hidden="true">
      <span className="h-3 w-px" style={{ background: color }} />
      <span className="text-[9px] leading-none" style={{ color }}>
        ▼
      </span>
    </div>
  )
}

function FlowRight({ color = flowGrey }: { color?: string }) {
  return (
    <div className="flex items-center px-1" aria-hidden="true">
      <span className="h-px w-8" style={{ background: color }} />
      <span className="text-[9px] leading-none" style={{ color }}>
        ▶
      </span>
    </div>
  )
}

function BranchLabel({ children, color }: { children: ReactNode; color: string }) {
  return (
    <span className="text-[11px] font-semibold" style={{ color }}>
      {children}
    </span>
  )
}

function FloatingQuestionMark({ className = '', size = 56 }: { className?: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 42 56"
      width={size}
      height={Math.round(size * (56 / 42))}
      className={`shrink-0 ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7 14.5C8.5 6.7 14 3 21.3 3 30 3 36 8.2 36 15.4c0 6.2-3.1 9.2-8.5 12.5-4.8 2.9-6.2 5.2-6.2 10.1"
        stroke={accent}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <circle cx="21" cy="50" r="4" fill={accent} />
    </svg>
  )
}

/** Overlapping orange Q / A speech bubbles — Primary Research centerpiece. */
function InterviewQAMark() {
  return (
    <svg width="120" height="100" viewBox="0 0 120 100" fill="none" aria-hidden="true" className="mx-auto">
      {/* Q bubble (back-left) */}
      <path
        d="M18 18h52c11 0 20 9 20 20v10c0 11-9 20-20 20H40l-14 14V68H18C7 68 0 59 0 48V38c0-11 7-20 18-20Z"
        stroke={accent}
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <text
        x="40"
        y="52"
        textAnchor="middle"
        fill={accent}
        fontSize="28"
        fontWeight="700"
        fontFamily="Poppins, system-ui, sans-serif"
      >
        Q
      </text>
      {/* A bubble (front-right) */}
      <path
        d="M50 8h52c11 0 18 8 18 18v10c0 10-7 18-18 18H78l-12 12V54H50c-10 0-18-8-18-18V26c0-10 8-18 18-18Z"
        stroke={accent}
        strokeWidth="4"
        strokeLinejoin="round"
        fill="#ffffff"
      />
      <text
        x="76"
        y="40"
        textAnchor="middle"
        fill={accent}
        fontSize="26"
        fontWeight="700"
        fontFamily="Poppins, system-ui, sans-serif"
      >
        A
      </text>
    </svg>
  )
}

/** Customer purchase flow — Start → search → cart → checkout → pay → End. */
export function CustomerFlowMap() {
  return (
    <div className="mx-auto mt-10 w-full max-w-[820px] overflow-x-auto pb-2">
      <div className="mx-auto flex min-w-[720px] flex-col items-center">
        <FlowCircle label="Start" />
        <FlowDown />
        <FlowRect label="Search for Auto Spare Parts" />
        <FlowDown />

        {/* Availability decision — Yes continues; No loops via alternate search */}
        <FlowDiamond label="Is the Desired part available?" />
        <div className="relative mt-1 flex w-[640px] items-start justify-center gap-10">
          <div className="flex w-[210px] flex-col items-center">
            <BranchLabel color={flowYes}>Yes</BranchLabel>
            <FlowDown color={flowYes} />
            <FlowRect label="Add parts to cart" className="min-w-[170px]" />
          </div>
          <div className="relative flex w-[210px] flex-col items-center">
            <BranchLabel color={flowNo}>No</BranchLabel>
            <FlowDown color={flowNo} />
            <FlowRect label="Search for alternative part" className="min-w-[170px]" />
            <p className="mt-2 text-center text-[10px] font-medium" style={{ color: flowNo }}>
              ↻ loop to Search
            </p>
          </div>
        </div>
        <FlowDown />

        <FlowDiamond label="Is the cart complete?" />
        <div className="relative mt-1 flex w-[640px] items-start justify-center gap-10">
          <div className="flex w-[210px] flex-col items-center">
            <BranchLabel color={flowNo}>No</BranchLabel>
            <FlowDown color={flowNo} />
            <FlowRect label="Continue Shopping" className="min-w-[170px]" />
            <p className="mt-2 text-center text-[10px] font-medium" style={{ color: flowNo }}>
              ↻ loop to Search
            </p>
          </div>
          <div className="flex w-[210px] flex-col items-center">
            <BranchLabel color={flowYes}>Yes</BranchLabel>
            <FlowDown color={flowYes} />
            <FlowRect label="Proceed to checkout" className="min-w-[170px]" />
          </div>
        </div>
        <FlowDown />

        <FlowRect label="Enter your personal details" />
        <FlowDown />

        <FlowDiamond label="Are the details correct?" />
        <div className="relative mt-1 flex w-[640px] items-start justify-center gap-10">
          <div className="flex w-[210px] flex-col items-center">
            <BranchLabel color={flowNo}>No</BranchLabel>
            <FlowDown color={flowNo} />
            <FlowRect label="Re-enter your details" className="min-w-[170px]" />
            <p className="mt-2 text-center text-[10px] font-medium" style={{ color: flowNo }}>
              ↻ loop to Details
            </p>
          </div>
          <div className="flex w-[210px] flex-col items-center">
            <BranchLabel color={flowYes}>Yes</BranchLabel>
            <FlowDown color={flowYes} />
            <FlowRect label="Pay the Bill" className="min-w-[170px]" />
          </div>
        </div>
        <FlowDown />

        <div className="relative w-full max-w-[560px]">
          <div className="flex justify-center">
            <FlowDiamond label="Payment Method" />
          </div>

          <div className="mt-2 grid grid-cols-2 gap-6 px-2">
            <div className="flex flex-col items-center">
              <BranchLabel color={ink}>Cash</BranchLabel>
              <FlowDown />
              <FlowRect label="Pays the bill" className="min-w-[150px]" />
            </div>
            <div className="flex flex-col items-center gap-1">
              <BranchLabel color={ink}>Online</BranchLabel>
              <FlowDown />
              <FlowRect label="Add Card Details" className="min-w-[150px]" />
              <FlowDown />
              <FlowRect label="Pays the bill" className="min-w-[150px]" />
            </div>
          </div>

          <div className="mt-2 flex flex-col items-center" aria-hidden="true">
            <div className="flex w-[55%] justify-between">
              <span className="h-4 w-px" style={{ background: flowGrey }} />
              <span className="h-4 w-px" style={{ background: flowGrey }} />
            </div>
            <span className="h-px w-[55%]" style={{ background: flowGrey }} />
            <span className="h-3 w-px" style={{ background: flowGrey }} />
            <span className="text-[9px] leading-none" style={{ color: flowGrey }}>
              ▼
            </span>
          </div>
        </div>

        <FlowCircle
          label={
            <>
              Order
              <br />
              Complete
            </>
          }
        />
        <FlowDown />
        <FlowCircle label="End" />
      </div>
    </div>
  )
}

/** Employee billing flow from receiving an order through stock checks and confirmation. */
export function EmployeeFlowMap() {
  return (
    <div className="mx-auto mt-10 w-full max-w-[820px] overflow-x-auto pb-2">
      <div className="mx-auto flex min-w-[720px] flex-col items-center">
        <div className="flex items-center">
          <FlowCircle label="Start" />
          <FlowRight />
          <FlowRect label="Receive customer order" />
        </div>
        <FlowDown />
        <FlowRect label="Check Inventory" />
        <FlowDown />

        <FlowDiamond label="Is the part in stock?" />
        <div className="relative mt-1 flex w-[640px] items-start justify-center gap-10">
          <div className="flex w-[220px] flex-col items-center">
            <BranchLabel color={flowYes}>Yes</BranchLabel>
            <FlowDown color={flowYes} />
            <FlowRect label="Receive part from inventory" className="min-w-[180px]" />
          </div>
          <div className="flex w-[220px] flex-col items-center">
            <BranchLabel color={flowNo}>No</BranchLabel>
            <FlowDown color={flowNo} />
            <FlowRect label="Place order with supplier" className="min-w-[180px]" />
            <FlowDown />
            <FlowRect label="Receive part from supplier" className="min-w-[180px]" />
            <p className="mt-2 text-center text-[10px] font-medium" style={{ color: flowGrey }}>
              → merge to inventory
            </p>
          </div>
        </div>

        <div className="mt-1 flex w-[280px] flex-col items-center" aria-hidden="true">
          <span className="h-px w-full" style={{ background: flowGrey }} />
          <FlowDown />
        </div>
        <FlowRect label="New Bill" />
        <FlowDown />
        <FlowRect label="Customer's Detail" />
        <FlowDown />
        <FlowRect label="Add Items" />
        <FlowDown />

        <div className="relative w-full max-w-[560px]">
          <div className="flex justify-center">
            <FlowDiamond label="Payment Method" />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-10 px-4">
            <div className="flex flex-col items-center">
              <BranchLabel color={ink}>Cash</BranchLabel>
              <FlowDown />
              <FlowRect label="Confirm Order" className="min-w-[145px]" />
            </div>
            <div className="flex flex-col items-center">
              <BranchLabel color={ink}>Online</BranchLabel>
              <FlowDown />
              <FlowRect label="Add Card Details" className="min-w-[145px]" />
              <FlowDown />
              <FlowRect label="Confirm Order" className="min-w-[145px]" />
            </div>
          </div>
          <div className="mt-2 flex flex-col items-center" aria-hidden="true">
            <div className="flex w-[58%] justify-between">
              <span className="h-4 w-px" style={{ background: flowGrey }} />
              <span className="h-4 w-px" style={{ background: flowGrey }} />
            </div>
            <span className="h-px w-[58%]" style={{ background: flowGrey }} />
            <span className="h-3 w-px" style={{ background: flowGrey }} />
            <span className="text-[9px] leading-none" style={{ color: flowGrey }}>
              ▼
            </span>
          </div>
        </div>

        <FlowRect label="Print Receipt" />
        <FlowDown />
        <FlowCircle
          label={
            <>
              Order
              <br />
              Complete
            </>
          }
        />
        <FlowDown />
        <FlowCircle label="End" />
      </div>
    </div>
  )
}

/** Figma-style IA tree — On Boarding → Dashboard → nested product areas. */
export function InformationArchitectureMap() {
  return (
    <div className="mx-auto mt-10 w-full max-w-[1000px] overflow-x-auto pb-2">
      <p className="mb-4 text-[13px] font-semibold" style={{ color: accent }}>
        Information Architecture
      </p>
      <div className="mx-auto flex min-w-[920px] flex-col items-center">
        <IaNode label="On Boarding" tier="root" />
        <IaArrowDown />
        <IaNode label="Dashboard" tier="root" />

        <div className="relative mt-5 grid w-[900px] grid-cols-[210px_170px_460px] items-start gap-[30px]">
          <svg
            className="pointer-events-none absolute -top-5 left-0 h-[70px] w-full overflow-visible"
            viewBox="0 0 900 70"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="#C9C9C9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M450 0V18H105V46M450 18V46M450 18H680V46" />
            </g>
          </svg>

          {/* Left: New Bill, Settings→leaves, then Notification + Profile as mid peers */}
          <div className="relative z-[1] flex flex-col items-center gap-5">
            <IaNode label="New Bill" tier="mid" />
            <div className="flex flex-col items-center">
              <IaNode label="Settings" tier="mid" />
              <IaArrowDown />
              <IaNode label="Profile" tier="leaf" />
              <IaArrowDown />
              <IaNode label="Appearance" tier="leaf" />
            </div>
            <div className="mt-1 flex flex-col items-center gap-5">
              <IaNode label="Notification" tier="mid" />
              <IaNode label="Profile" tier="mid" />
            </div>
          </div>

          {/* Center: Messages → Live Chat / Emails / Leads */}
          <div className="relative z-[1] flex flex-col items-center">
            <IaNode label="Messages" tier="mid" />
            <IaArrowDown />
            <IaNode label="Live Chat" tier="leaf" />
            <IaArrowDown />
            <IaNode label="Emails" tier="leaf" />
            <IaArrowDown />
            <IaNode label="Leads" tier="leaf" />
          </div>

          {/* Right: Bills, Items cluster, Customers, Sales */}
          <div className="relative z-[1] flex flex-col items-start gap-5">
            <div className="ml-[24px] flex flex-col items-center">
              <IaNode label="Bills" tier="mid" />
              <IaArrowDown />
              <IaNode label="List" tier="leaf" />
              <IaArrowDown />
              <IaNode label="Current Bill" tier="leaf" />
            </div>

            <div className="ml-[24px] flex flex-col items-start">
              <div className="flex items-center gap-2">
                <IaNode label="Items" tier="mid" />
                <IaArrowRight />
                <IaNode label="Items Category" tier="leaf" />
              </div>
              <div className="mt-3 flex items-center gap-2">
                <IaNode label="Add Item" tier="leaf" />
                <IaArrowRight />
                <IaNode label="New Category" tier="leaf" />
              </div>
              <div className="mt-3 flex items-center gap-2">
                <IaNode label="Item List" tier="leaf" />
                <IaArrowRight />
                <IaNode label="Update Stock" tier="leaf" />
              </div>
            </div>

            <div className="ml-[24px] flex flex-col items-center gap-3">
              <IaNode label="Customers" tier="mid" />
              <IaNode label="Sales" tier="mid" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Solid silhouette: person on a hill with orange flag — Aim. */
export function FlagIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true" className="shrink-0">
      {/* hill */}
      <ellipse cx="32" cy="54" rx="26" ry="10" fill="#111111" />
      {/* legs */}
      <rect x="24" y="36" width="6.5" height="16" rx="3.2" fill="#111111" />
      <rect x="33.5" y="36" width="6.5" height="16" rx="3.2" fill="#111111" />
      {/* torso */}
      <rect x="23" y="24" width="18" height="16" rx="7" fill="#111111" />
      {/* head */}
      <circle cx="32" cy="17" r="8" fill="#111111" />
      {/* flag pole */}
      <rect x="44" y="10" width="2.4" height="28" rx="1.2" fill="#111111" />
      {/* orange flag */}
      <path d="M46.4 11h14l-3.2 5.2L60.4 21.5H46.4V11Z" fill={accent} />
    </svg>
  )
}

/** Solid frustrated figure with stress cloud — Problem Statement. */
export function ProblemIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true" className="shrink-0">
      {/* stress cloud */}
      <path
        d="M42 10c2.2-3.4 6.2-4.2 9-2.2 2.2 1.6 2.8 4.2 1.8 6.4 2 .4 3.4 2.2 3.2 4.4-.2 2.4-2.4 4-4.8 3.8H40.5c-2.6.2-4.8-1.6-5-4.2-.2-2.4 1.6-4.6 4-5 0-1.2.6-2.4 1.5-3.2Z"
        stroke="#111111"
        strokeWidth="2"
        fill="none"
        strokeLinejoin="round"
      />
      {/* legs */}
      <rect x="22" y="42" width="8" height="16" rx="4" fill="#111111" />
      <rect x="34" y="42" width="8" height="16" rx="4" fill="#111111" />
      {/* slumped torso / arms */}
      <path
        d="M16 40c0-10 8-16 16-16s16 6 16 16c0 3-2 5-5 5H21c-3 0-5-2-5-5Z"
        fill="#111111"
      />
      {/* head */}
      <circle cx="32" cy="18" r="9" fill="#111111" />
      {/* frown (cutout) */}
      <path d="M27.5 21.5c2.5 2.2 6.5 2.2 9 0" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

/** Target / crosshair — Scope (all black). */
export function ScopeIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="32" cy="32" r="18" stroke="#111111" strokeWidth="4" fill="none" />
      <circle cx="32" cy="32" r="9" stroke="#111111" strokeWidth="4" fill="none" />
      <circle cx="32" cy="32" r="3.5" fill="#111111" />
      <path
        d="M32 6v8M32 50v8M6 32h8M50 32h8"
        stroke="#111111"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export const processSteps = [
  {
    label: 'Empathize',
    href: '#empathize',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        {/* profile head with handshake inside */}
        <path
          d="M28 8c-7.2 0-12.5 5.2-12.5 12.2 0 4.2 2 7.4 4.8 9.6V38h15.4v-8.2c2.8-2.2 4.8-5.4 4.8-9.6C40.5 13.2 35.2 8 28 8Z"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M15.5 36.5c2-8.5 7-12.5 14.5-12.5" stroke={accent} strokeWidth="2" strokeLinecap="round" />
        <path
          d="M22 20.5c1.4-1.6 3.6-1.6 4.6 0 .6.9.2 1.8-1.4 3L24 25l-1.2-1.5c-1.6-1.2-2-2.1-1.4-3 .5-.8 1.4-1.2 1.6 0z"
          stroke={accent}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="M21 19c2 1.4 4 1.4 6 0" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Define',
    href: '#define',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="7" y="8" width="18" height="26" rx="2.5" stroke={accent} strokeWidth="2.2" />
        <path d="M12 15h8M12 20h8M12 25h5" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M30 8v28" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M27 8h6l-1.6 3.4L33 15h-6" stroke={accent} strokeWidth="1.7" strokeLinejoin="round" />
        <circle cx="33" cy="30" r="7.5" stroke={accent} strokeWidth="2.2" />
        <path d="M38.5 35.5 43 40" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Ideate',
    href: '#ideate',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M24 6c-7.2 0-13 5.6-13 12.5 0 4.6 2.4 8.4 6 10.6V34h14v-4.9c3.6-2.2 6-6 6-10.6C37 11.6 31.2 6 24 6Z"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M19 38h10M20.5 42h7" stroke={accent} strokeWidth="2.2" strokeLinecap="round" />
        <path d="M24 12c-3.2 2.2-4.4 5.4-3.8 8.6" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Prototyping',
    href: '#prototype',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="8" y="8" width="22" height="32" rx="3" stroke={accent} strokeWidth="2.2" />
        <rect x="12" y="13" width="7" height="6" rx="1" stroke={accent} strokeWidth="1.5" />
        <rect x="21" y="13" width="5" height="3" rx="0.8" stroke={accent} strokeWidth="1.5" />
        <path d="M12 24h14M12 28h10M12 32h12" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="19" cy="18" r="1.2" fill={accent} />
        <path d="M28 26l8 5 3-8" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    label: 'Testing',
    href: '#testing',
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M5 12h16a2.5 2.5 0 0 1 2.5 2.5v10A2.5 2.5 0 0 1 21 27h-5.5L10 32v-5H5a2.5 2.5 0 0 1-2.5-2.5v-10A2.5 2.5 0 0 1 5 12Z"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M13 9.5v4M11 11.5h4" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
        <path d="M9 18h8M9 21.5h6" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
        <path
          d="M25 16h16a2.5 2.5 0 0 1 2.5 2.5v10a2.5 2.5 0 0 1-2.5 2.5h-5.5L30 36v-5h-5a2.5 2.5 0 0 1-2.5-2.5v-10A2.5 2.5 0 0 1 25 16Z"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M34.5 13.5h5" stroke={accent} strokeWidth="1.7" strokeLinecap="round" />
        <path d="M29 22h10M29 25.5h7" stroke={accent} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
] as const

const interviewQs = [
  {
    question:
      'What are the main challenges you face as an auto spare part shop owner when it comes to managing your business operations?',
    quote:
      'As an auto spare part shop owner, I struggle with keeping track of my inventory accurately, managing complex transactions efficiently, and ensuring seamless customer service amidst increasing competition from both local and online retailers.',
  },
  {
    question:
      'What kinds of changes have you had to deal with in the past, and how did you adapt to them?',
    quote:
      'One significant change was the introduction of new vehicle models requiring different parts. To adapt, we expanded our inventory and updated our catalog regularly. Additionally, we faced a downturn in sales during economic downturns, so we implemented promotional offers and loyalty programs to retain customers and attract new ones.',
  },
  {
    question:
      'Have you considered adopting a point of sale (POS) software to streamline your operations?',
    quote:
      'Yes, we have considered it. However, finding a POS software that meets our specific needs for auto spare part shops has been challenging. Some solutions we’ve explored lacked features like comprehensive inventory management or compatibility with our existing systems. We’re still searching for the right solution that balances functionality, ease of use, and affordability.',
  },
] as const

const findings = [
  {
    title: 'Overall Business Performance',
    bullets: [
      'Across the interviews conducted with auto spare part shop owners and employees, a common trend emerged: a recent period of challenging performance.',
      'This indicates a shared struggle among local auto spare part businesses in coping with changing market dynamics.',
    ],
  },
  {
    title: 'Primary Concerns for Auto Spare Part Shop Owners',
    bullets: [
      'Competition from Various Sources: Most shop owners voiced concerns about stiff competition from other local auto spare part shops, online retailers, and multinational corporations entering the market.',
      'Managing Inventory: Another major challenge was effectively managing inventory, including tracking parts accurately, minimizing dead stock, and optimizing stock levels to meet demand while avoiding overstocking.',
    ],
  },
  {
    title: 'Readiness for Technological Adoption',
    bullets: [
      'Approximately 80% of respondents expressed readiness to embrace technology solutions such as POS software to streamline operations, reduce errors, and improve customer service.',
      'The main barrier was the perceived complexity of technology applications and a lack of expertise. A simple adoption process is crucial for encouraging use.',
    ],
  },
  {
    title: 'Device Preferences',
    bullets: [
      'Most respondents preferred using POS software on desktop computers for day-to-day operations.',
      'A significant segment also expressed interest in tablets and mobile devices for greater flexibility and convenience.',
    ],
  },
] as const

const personas = [
  {
    name: 'Sara Ahmed',
    Portrait: SaraPortrait,
    quote:
      'I strive for excellence in every repair, but sourcing specific parts promptly is crucial; delays in availability hinder my efficiency.',
    meta: [
      ['Age', '28'],
      ['Education', 'B.E Engineer'],
      ['Status', 'Single'],
      ['Occupation', 'Service Technician'],
      ['Location', 'Dubai'],
    ],
    traits: ['Calm', 'Thinker', 'Creative'],
    background:
      'Sara Ahmed is a seasoned service technician based in Dubai, with over 8 years of experience in the automotive industry. Her passion for her work drives her to deliver exceptional service to her clients, ensuring their vehicles are meticulously maintained and repaired.',
    panels: [
      {
        title: 'Goals',
        bullets: [
          'Professional Excellence: Deliver high-quality repairs and outstanding customer service.',
          'Efficient Workflow: Streamline workshop operations, reduce downtime, and increase productivity.',
          'Continuous Learning: Stay updated with the latest automotive technology and repair techniques.',
        ],
      },
      {
        title: 'Frustrations',
        bullets: [
          'Parts Availability: Difficulty sourcing specific parts promptly causes repair delays.',
          'Inventory Management: Tracking stock levels disrupts workflow and affects service efficiency.',
          'Technological Barriers: Complex or outdated systems hinder productivity and effectiveness.',
        ],
      },
      {
        title: 'Needs',
        bullets: [
          'Reliable Parts Supply: Timely access to high-quality auto spare parts and satisfied customers.',
          'Efficient Workflow Tools: User-friendly inventory, order-processing, and supplier-communication tools.',
          'Continuous Learning: Professional development that keeps her current with industry trends.',
        ],
      },
      {
        title: 'Motivation',
        bullets: [
          'A passion for her work and a desire to deliver exceptional service and customer satisfaction.',
          'Pride in her role as a skilled technician and the opportunity to improve her skills and contribute to the workshop’s success.',
        ],
      },
    ],
  },
  {
    name: 'Ahmed Car Enthusiast',
    Portrait: AhmedPortrait,
    quote:
      "I'm dedicated to maintaining peak performance for my sports car, but finding a reliable service that fits my busy schedule is a constant challenge.",
    meta: [
      ['Age', '40'],
      ['Education', 'BA Business'],
      ['Status', 'Married'],
      ['Occupation', 'Busy Professional'],
      ['Location', 'Dubai'],
      ['Vehicle', 'High-performance Sports Car'],
    ],
    traits: ['Passionate', 'Discerning', 'Driven'],
    background:
      'Ahmed is a busy professional based in Dubai who recently acquired a high-performance sports car. Balancing his demanding career with his passion for automobiles, he seeks a reliable and efficient service for maintaining his prized possession.',
    panels: [
      {
        title: 'Goals',
        bullets: [
          'Optimal Performance: Maintain his sports car’s top performance and longevity.',
          'Convenience: Find hassle-free maintenance that fits his tight schedule.',
          'Trustworthy Service: Work with providers that offer reliability and transparency.',
        ],
      },
      {
        title: 'Frustrations',
        bullets: [
          'Lack of Transparency: Repair processes often lack clarity on costs and timelines.',
          'Time Constraints: Car maintenance can disrupt his busy life.',
          'Quality Concerns: He worries about service quality and the use of inferior parts.',
        ],
      },
      {
        title: 'Needs',
        bullets: [
          'Dependable Service: A reliable repair shop for high-quality maintenance.',
          'Convenience: Service options that accommodate his packed schedule.',
          'Transparency: Clear communication on repair costs and timelines.',
        ],
      },
      {
        title: 'Motivation',
        bullets: [
          'His passion for sports cars drives him to prioritize their upkeep and seek trustworthy, efficient service providers.',
        ],
      },
    ],
  },
] as const

const brandColors = [
  { name: 'Primary', hex: '#F0924C' },
  { name: 'Secondary', hex: '#1F394A' },
] as const

const blackColors = [
  { name: 'Black 1', hex: '#000000' },
  { name: 'Black 2', hex: '#1D1D1D' },
  { name: 'Black 3', hex: '#2B2B2B' },
  { name: 'White', hex: '#FFFFFF' },
] as const

const greyColors = [
  { name: 'Gray 1', hex: '#333333' },
  { name: 'Gray 2', hex: '#4F4F4F' },
  { name: 'Gray 3', hex: '#828282' },
  { name: 'Gray 4', hex: '#BDBDBD' },
  { name: 'Gray 5', hex: '#E0E0E0' },
] as const

const systemColors = [
  { name: 'Info', hex: '#2F80ED' },
  { name: 'Success', hex: '#27AE60' },
  { name: 'Warning', hex: '#E2B93B' },
  { name: 'Error', hex: '#EB5757' },
] as const

const typeScale = [
  { name: 'Heading 1', size: '56 px', lh: '61.6 px' },
  { name: 'Heading 2', size: '48 px', lh: '52.8 px' },
  { name: 'Heading 3', size: '40 px', lh: '44 px' },
  { name: 'Heading 4', size: '32 px', lh: '35.2 px' },
  { name: 'Heading 5', size: '24 px', lh: '26.4 px' },
  { name: 'Heading 6', size: '20 px', lh: '22 px' },
] as const

const bodyTypeScale = [
  { name: 'Large Text Bold / Regular', size: '20 px', lh: '28 px' },
  { name: 'Medium Text Bold / Regular', size: '18 px', lh: '25.2 px' },
  { name: 'Normal Text Bold / Regular', size: '16 px', lh: '22.4 px' },
  { name: 'Small Text Bold / Regular', size: '14 px', lh: '19.6 px' },
] as const

const spacingScale = [8, 16, 24, 32, 40, 56, 72, 80, 96, 120] as const

function GuideHeading({ number, title }: { number: string; title: string }) {
  return (
    <h3 className="text-[22px] font-semibold sm:text-[24px]">
      <span style={{ color: ink }}>{number}. </span>
      <span style={{ color: accent }}>{title}</span>
    </h3>
  )
}

function TypeSpecCard({
  kind,
  note,
  rows,
}: {
  kind: 'Heading' | 'Body'
  note: string
  rows: readonly { name: string; size: string; lh: string }[]
}) {
  return (
    <article className="w-full overflow-hidden rounded-[18px] border border-black/5 bg-white p-6 shadow-sm sm:p-8">
      <GuideHeading number="02" title="Typography" />
      <p className="mt-4 text-[28px] font-semibold sm:text-[32px]" style={{ color: navy }}>
        Poppins
      </p>
      <p className="mt-0.5 text-[12px] font-light text-[#9a9a9a]">Google Fonts</p>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[180px_minmax(0,1fr)]">
        <div className="select-none text-center lg:text-left">
          <p
            className="text-[96px] font-semibold leading-none tracking-[-0.04em] sm:text-[112px]"
            style={{ color: 'rgba(15,23,43,0.08)' }}
            aria-hidden="true"
          >
            Aa
          </p>
          <p className="mt-1 text-[18px] font-medium" style={{ color: 'rgba(15,23,43,0.35)' }}>
            {kind}
          </p>
          <p className="mt-3 max-w-[160px] text-[11px] font-light leading-[1.45] text-[#9a9a9a] mx-auto lg:mx-0">
            {note}
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[300px] text-left text-[13px]" style={{ color: navy }}>
            <thead>
              <tr className="border-b border-black/10 text-[#888]">
                <th className="py-2 font-medium">Name</th>
                <th className="py-2 font-medium">Font size</th>
                <th className="py-2 font-medium">Line Height</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.name} className="border-b border-black/5">
                  <td className="py-2.5 font-medium">{row.name}</td>
                  <td className="py-2.5 font-light">{row.size}</td>
                  <td className="py-2.5 font-light">{row.lh}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </article>
  )
}

function MonitorIconGuide() {
  return (
    <svg width="72" height="64" viewBox="0 0 72 64" fill="none" aria-hidden="true" className="shrink-0">
      <rect x="6" y="4" width="60" height="40" rx="4" fill="#1a1a1a" />
      <rect x="10" y="8" width="52" height="32" rx="2" fill="#2a2a2a" />
      <rect x="30" y="44" width="12" height="6" fill="#C4C4C4" />
      <rect x="22" y="50" width="28" height="4" rx="1" fill="#BDBDBD" />
    </svg>
  )
}

/**
 * Full POS case study in HTML (+ native-width screen exports).
 * No Open in Figma CTA. No single “Full Figma export” dump.
 */
export function PosCaseStudy({
  project,
  backTo = '/projects',
  nextProject,
}: {
  project: Project
  backTo?: string
  nextProject?: Project
}) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'
  const pageBg = isDark ? '#0a0a0a' : '#ffffff'
  const titleColor = isDark ? 'rgba(255,255,255,0.75)' : 'rgba(15,23,43,0.8)'
  const border = isDark ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.05)'

  return (
    <div
      className="min-h-screen w-full antialiased transition-colors duration-200"
      style={{ background: pageBg, color: isDark ? '#ffffff' : ink }}
    >
      <CaseStudyTopBar
        title={project.caseStudyTitle}
        backTo={backTo}
        titleColor={titleColor}
        border={border}
        background={pageBg}
      />

      {/* Light study inverts cleanly to black bg + white type in dark mode */}
      <div
        className="transition-[filter] duration-200"
        data-case-invert={isDark ? '1' : '0'}
        style={{
          background: '#ffffff',
          color: ink,
          filter: isDark ? 'invert(1) hue-rotate(180deg)' : 'none',
        }}
      >

      <header className="mx-auto max-w-[920px] px-5 pb-4 pt-14 text-center sm:px-8">
        <h1 className="relative inline-block px-6 py-2 text-[42px] tracking-[-0.03em] sm:px-10 sm:text-[56px]">
          <span
            className="absolute left-1/2 top-1/2 h-[78%] w-[108%] -translate-x-1/2 -translate-y-1/2 rounded-[999px]"
            style={{ background: peach }}
            aria-hidden="true"
          />
          <span className="relative font-light" style={{ color: ink }}>
            UX UI{' '}
          </span>
          <span className="relative font-semibold" style={{ color: accent }}>
            Project
          </span>
        </h1>
      </header>

      {/* Aim / Problem / Scope — staggered like the Framer case study */}
      <section className="mx-auto max-w-[920px] space-y-16 px-5 py-10 sm:px-8 sm:space-y-20">
        <div className="flex max-w-[540px] gap-4">
          <FlagIcon />
          <div>
            <h2 className="text-[22px] font-medium" style={{ color: accent }}>
              Aim:
            </h2>
            <p className="mt-2 text-[16px] font-light leading-[1.75]" style={{ color: muted }}>
              Develop a <Em>customer-focused</Em> POS system to improve efficiency and
              competitiveness of offline <Em>auto parts stores</Em>.
            </p>
          </div>
        </div>

        <div className="ml-auto flex max-w-[560px] gap-4 sm:mr-[4%]">
          <ProblemIcon />
          <div>
            <h2 className="text-[22px] font-medium" style={{ color: accent }}>
              Problem Statement:
            </h2>
            <p className="mt-2 text-[16px] font-light leading-[1.75]" style={{ color: muted }}>
              The automotive parts industry is <Em>evolving rapidly</Em>, with changing consumer
              demands, technology advancements, and competitive pressures.{' '}
              <Em>Traditional offline stores often struggle to keep up</Em>, lacking tools to manage
              inventory, streamline transactions, and enhance customer experiences. Without a modern
              POS system, they risk falling behind competitors and{' '}
              <Em>failing to meet customer needs</Em>.
            </p>
          </div>
        </div>

        <div className="flex max-w-[560px] gap-4 sm:ml-[2%]">
          <ScopeIcon />
          <div>
            <h2 className="text-[22px] font-medium" style={{ color: accent }}>
              Scope:
            </h2>
            <p className="mt-2 text-[16px] font-light leading-[1.75]" style={{ color: muted }}>
              This project targets the challenges faced by urban offline{' '}
              <Em>auto parts stores, particularly in Abbottabad, Pakistan</Em>. Through thorough
              research and interviews in the region, we aim to understand the specific needs and
              pain points of local retailers. These insights will guide the creation of a customized
              POS solution, offering a roadmap to enhance operational efficiency,{' '}
              <Em>improve customer satisfaction</Em>, and{' '}
              <Em>foster business growth in this sector</Em>.
            </p>
          </div>
        </div>
      </section>

      {/* Design Process — one stadium/pill, thick orange border, no arrows */}
      <section className="mx-auto max-w-[920px] px-5 py-14 text-center sm:px-8">
        <AccentHeading>Design Process</AccentHeading>
        <nav
          className="mt-8 rounded-full border-[3px] bg-white px-3 py-6 sm:px-6 sm:py-8"
          style={{ borderColor: accent }}
          aria-label="Design process"
        >
          <ol className="grid grid-cols-2 gap-5 sm:grid-cols-5 sm:gap-2">
            {processSteps.map((step) => (
              <li key={step.label}>
                <a
                  href={step.href}
                  className="flex h-full flex-col items-center justify-center gap-2.5 rounded-full px-2 py-2 transition-colors hover:bg-[#FFF8F0]"
                >
                  <span className="flex h-12 w-12 items-center justify-center">{step.icon}</span>
                  <span className="text-[13px] font-semibold sm:text-[14px]" style={{ color: accent }}>
                    {step.label}
                  </span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      {/* Primary Research — Empathize */}
      <section
        id="empathize"
        className="mx-auto max-w-[920px] scroll-mt-[80px] px-5 py-12 sm:px-8"
      >
        <PillTitle before="Primary" highlight="Research" />
        <p
          className="mx-auto mt-6 max-w-[720px] text-center text-[16px] font-light leading-[1.75]"
          style={{ color: muted }}
        >
          I conducted interviews with some <Em>20 auto spare part shop owners and employees</Em> for
          primary research, to gain insights into their challenges, obstacles, and strategies. The
          aim was to gather firsthand information directly from stakeholders in the industry to
          inform the development of a more effective point of sale (POS) software tailored to their
          needs.
        </p>

        <div className="relative mx-auto mt-14 max-w-[920px]">
          <FloatingQuestionMark
            size={64}
            className="pointer-events-none absolute -left-1 top-8 opacity-90 sm:left-6 sm:top-4"
          />
          <FloatingQuestionMark
            size={48}
            className="pointer-events-none absolute right-2 top-28 opacity-80 sm:right-10 sm:top-16"
          />
          <FloatingQuestionMark
            size={56}
            className="pointer-events-none absolute bottom-24 left-[42%] hidden opacity-85 sm:block"
          />

          <div className="mb-12 flex justify-center">
            <InterviewQAMark />
          </div>

          <div className="grid gap-12 sm:grid-cols-2 sm:gap-x-16 sm:gap-y-16">
            {interviewQs.map((item, index) => (
              <article
                key={item.question}
                className={`relative text-left ${
                  index === 0
                    ? 'sm:pr-4'
                    : index === 1
                      ? 'sm:mt-16 sm:pl-2'
                      : 'sm:col-span-2 sm:mx-auto sm:mt-2 sm:max-w-[560px]'
                }`}
              >
                <p className="text-[15px] font-semibold leading-[1.55]" style={{ color: ink }}>
                  {item.question}
                </p>
                <blockquote className="mt-4 text-[14px] font-light leading-[1.75]" style={{ color: muted }}>
                  <span className="mr-1 text-[22px] font-semibold leading-none" style={{ color: accent }}>
                    “
                  </span>
                  {item.quote}
                  <span className="ml-1 text-[22px] font-semibold leading-none" style={{ color: accent }}>
                    ”
                  </span>
                </blockquote>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Findings */}
      <section className="mx-auto max-w-[920px] px-5 py-14 sm:px-8">
        <AccentHeading>Findings</AccentHeading>
        <p
          className="mx-auto mt-5 max-w-[720px] text-center text-[16px] font-light leading-[1.75]"
          style={{ color: muted }}
        >
          Based on the interviews conducted with auto spare part shop owners and employees, several
          key findings and outcomes emerged:
        </p>
        <div className="mx-auto mt-10 max-w-[720px] space-y-6">
          {findings.map((item) => (
            <article key={item.title}>
              <h3 className="text-[16px] font-semibold" style={{ color: accent }}>
                {item.title}:
              </h3>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-[15px] font-light leading-[1.7]" style={{ color: muted }}>
                {item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
              </ul>
            </article>
          ))}
          <p className="pt-2 text-[15px] font-light leading-[1.75]" style={{ color: muted }}>
            In summary, the primary research findings reveal a challenging business environment for
            local auto spare part shops, marked by intense competition and inventory management
            issues. Nevertheless, there is notable openness to technological adoption, provided that
            solutions are user-friendly, accessible, and easy to learn.
          </p>
        </div>
      </section>

      {/* Personas — Define */}
      <section
        id="define"
        className="mx-auto max-w-[1000px] scroll-mt-[80px] px-5 py-14 sm:px-8"
      >
        <PillTitle before="User" highlight="Personas" />
        <h3 className="mx-auto mt-10 max-w-[720px] text-[18px] font-semibold" style={{ color: accent }}>
          User Persona
        </h3>
        <p
          className="mx-auto mt-3 max-w-[720px] text-[15px] font-light leading-[1.7]"
          style={{ color: muted }}
        >
          By crafting user personas, we gain invaluable insights into the diverse needs,
          motivations, and frustrations of our target audience. These detailed profiles allow us to
          empathize with our users, tailor our products and services to their specific requirements,
          and ultimately deliver a more satisfying and effective user experience.
        </p>

        <div className="mt-12 space-y-14">
          {personas.map((persona) => {
            const Portrait = persona.Portrait
            return (
              <div
                key={persona.name}
                className="grid gap-5 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-start lg:gap-6"
              >
                <article className="rounded-[22px] border border-black/5 bg-white p-6 shadow-sm">
                  <div
                    className="mx-auto overflow-hidden rounded-full"
                    style={{ boxShadow: `0 0 0 4px ${peach}`, width: 120, height: 120 }}
                    aria-label={persona.name}
                  >
                    <Portrait size={120} />
                  </div>
                  <h3 className="mt-5 text-center text-[22px] font-semibold" style={{ color: accent }}>
                    {persona.name}
                  </h3>
                  <p
                    className="mt-3 text-center text-[13px] font-light italic leading-[1.55]"
                    style={{ color: '#E8A05A' }}
                  >
                    “{persona.quote}”
                  </p>
                  <dl className="mt-5 space-y-2.5 text-[14px]">
                    {persona.meta.map(([label, value]) => (
                      <div key={label} className="flex items-baseline justify-between gap-3">
                        <dt className="font-medium" style={{ color: accent }}>
                          {label}
                        </dt>
                        <dd className="text-right font-light" style={{ color: muted }}>
                          {value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-5 flex flex-wrap justify-center gap-2">
                    {persona.traits.map((trait) => (
                      <span
                        key={trait}
                        className="rounded-full px-3.5 py-1.5 text-[12px] font-medium"
                        style={{ background: peach, color: accent }}
                      >
                        {trait}
                      </span>
                    ))}
                  </div>
                  <div className="mt-5 border-t border-black/5 pt-4">
                    <p className="text-[13px] font-semibold" style={{ color: accent }}>
                      Background
                    </p>
                    <p className="mt-2 text-[13px] font-light leading-[1.65]" style={{ color: muted }}>
                      {persona.background}
                    </p>
                  </div>
                </article>

                <div className="flex flex-col gap-4">
                  {persona.panels.map((panel) => (
                    <div
                      key={panel.title}
                      className="rounded-[18px] px-5 py-4 sm:px-6 sm:py-5"
                      style={{ background: soft }}
                    >
                      <h4 className="text-[16px] font-semibold" style={{ color: accent }}>
                        {panel.title}
                      </h4>
                      <ul
                        className="mt-2 list-disc space-y-2 pl-5 text-[14px] font-light leading-[1.65]"
                        style={{ color: muted }}
                      >
                        {panel.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <PosEmpathyMaps />

      <UserJourneyMap />

      {/* Information Architecture */}
      <section className="mx-auto max-w-[1100px] px-5 py-14 sm:px-8">
        <PillTitle before="Information" highlight="Architecture" />
        <InformationArchitectureMap />
      </section>

      {/* User flows */}
      <section
        id="ideate"
        className="mx-auto max-w-[1000px] scroll-mt-[80px] px-5 py-14 sm:px-8"
      >
        <PillTitle before="User" highlight="Flow" />
        <p
          className="mx-auto mt-4 max-w-[640px] text-center text-[15px] font-light leading-[1.7]"
          style={{ color: muted }}
        >
          These flows map the core tasks completed by store employees and customers, from
          locating parts through billing and payment.
        </p>

        <div className="mt-12 space-y-20">
          <figure className="mx-auto max-w-[760px]">
            <figcaption className="mb-6 text-center">
              <h3 className="text-[24px] font-semibold" style={{ color: accent }}>
                Employee Flow
              </h3>
              <p className="mx-auto mt-2 max-w-[420px] text-[14px] font-light leading-[1.65]" style={{ color: muted }}>
                To assist customers in finding desired objects and facilitating seamless payments on
                our platform, without encountering any issues.
              </p>
            </figcaption>
            <EmployeeFlowMap />
          </figure>

          <figure className="mx-auto max-w-[760px]">
            <figcaption className="mb-6 text-center">
              <h3 className="text-[24px] font-semibold" style={{ color: accent }}>
                Customer Flow
              </h3>
              <p className="mx-auto mt-2 max-w-[420px] text-[14px] font-light leading-[1.65]" style={{ color: muted }}>
                To find desired objects and seamlessly make purchases using this platform, hassle-free.
              </p>
            </figcaption>
            <CustomerFlowMap />
          </figure>
        </div>
      </section>

      {/* Style guide — Colors → Typography (Aa cards) → Grid → Spacing */}
      <section className="mx-auto max-w-[1000px] px-5 py-14 sm:px-8">
        <PillTitle before="Style" highlight="Guide" />

        <div className="mt-12 space-y-10">
          <article className="w-full rounded-[18px] border border-black/5 bg-white p-6 shadow-sm sm:p-8">
            <GuideHeading number="01" title="Colors" />

            <div className="mt-8 flex flex-wrap gap-6">
              {brandColors.map((swatch) => (
                <div key={swatch.hex} className="text-center">
                  <div
                    className="h-28 w-[120px] rounded-[10px] border border-black/10 sm:w-[140px]"
                    style={{ background: swatch.hex }}
                  />
                  <p className="mt-2 text-[12px] font-semibold" style={{ color: swatch.name === 'Secondary' ? navy : ink }}>
                    {swatch.name}
                  </p>
                  <p className="text-[11px] font-light text-[#888]">{swatch.hex}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-5">
              {blackColors.map((swatch) => (
                <div key={swatch.hex} className="text-center">
                  <div
                    className="mx-auto h-14 w-14 rounded-[8px] border border-black/10"
                    style={{ background: swatch.hex }}
                  />
                  <p className="mt-2 text-[11px] font-semibold" style={{ color: ink }}>
                    {swatch.name}
                  </p>
                  <p className="text-[10px] font-light text-[#888]">{swatch.hex}</p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-5">
              {greyColors.map((swatch) => (
                <div key={swatch.hex} className="text-center">
                  <div
                    className="mx-auto h-14 w-14 rounded-[8px] border border-black/10"
                    style={{ background: swatch.hex }}
                  />
                  <p className="mt-2 text-[11px] font-semibold" style={{ color: ink }}>
                    {swatch.name}
                  </p>
                  <p className="text-[10px] font-light text-[#888]">{swatch.hex}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-6">
              {systemColors.map((swatch) => (
                <div key={swatch.hex} className="flex items-center gap-2">
                  <span
                    className="inline-block h-8 w-8 rounded-full border border-black/10"
                    style={{ background: swatch.hex }}
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-[11px] font-semibold" style={{ color: ink }}>
                      {swatch.name}
                    </p>
                    <p className="text-[10px] font-light text-[#888]">{swatch.hex}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <TypeSpecCard
            kind="Heading"
            note="Line height and paragraph spacing for heading is 1.1 × font size"
            rows={typeScale}
          />
          <TypeSpecCard
            kind="Body"
            note="Line height and paragraph spacing for body text is 1.4 × font size"
            rows={bodyTypeScale}
          />

          <article className="w-full rounded-[18px] border border-black/5 bg-white p-6 shadow-sm sm:p-8">
            <GuideHeading number="03" title="Grid Systems" />
            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              {[
                { label: 'DEKSTOP HD', frame: 'Desktop 1440', columns: '12', column: '65 px', gutter: '30 px', cols: 12 },
                { label: 'DEKSTOP MD', frame: 'Desktop 1024', columns: '12', column: '50 px', gutter: '30 px', cols: 12 },
              ].map((grid) => (
                <figure
                  key={grid.frame}
                  className="relative overflow-hidden rounded-[14px] border border-black/5 bg-[#FAFAFA] p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-[12px] font-semibold tracking-[0.08em] text-[#888]">{grid.label}</p>
                      <p className="mt-4 text-[12px] text-[#888]">Grid options</p>
                      <dl className="mt-2 space-y-1.5 text-[13px]">
                        <div className="flex gap-2">
                          <dt className="text-[#888]">Frame:</dt>
                          <dd className="font-semibold" style={{ color: navy }}>
                            {grid.frame}
                          </dd>
                        </div>
                        <div className="flex gap-2">
                          <dt className="text-[#888]">Number of columns:</dt>
                          <dd className="font-semibold" style={{ color: navy }}>
                            {grid.columns}
                          </dd>
                        </div>
                        <div className="flex gap-2">
                          <dt className="text-[#888]">Column width:</dt>
                          <dd className="font-semibold" style={{ color: navy }}>
                            {grid.column}
                          </dd>
                        </div>
                        <div className="flex gap-2">
                          <dt className="text-[#888]">Gutter width:</dt>
                          <dd className="font-semibold" style={{ color: navy }}>
                            {grid.gutter}
                          </dd>
                        </div>
                      </dl>
                    </div>
                    <MonitorIconGuide />
                  </div>
                  <div
                    className="mt-5 grid h-[88px] gap-1 overflow-hidden rounded-[8px] bg-white p-2"
                    style={{ gridTemplateColumns: `repeat(${grid.cols}, minmax(0, 1fr))` }}
                    aria-label={`${grid.frame} column grid`}
                  >
                    {Array.from({ length: grid.cols }, (_, index) => (
                      <span key={index} className="h-full rounded-[2px]" style={{ background: 'rgba(240,146,76,0.22)' }} />
                    ))}
                  </div>
                </figure>
              ))}
            </div>
          </article>

          <article className="w-full rounded-[18px] border border-black/5 bg-white p-6 shadow-sm sm:p-8">
            <GuideHeading number="04" title="Spacing" />
            <p className="mt-2 text-[12px] font-light text-[#9a9a9a]">Levels</p>
            <div className="mt-7 overflow-x-auto">
              <div className="flex min-w-[760px] items-end justify-between gap-4">
                {spacingScale.map((size) => (
                  <div key={size} className="flex flex-col items-center gap-2">
                    <div className="bg-[#C4C4C4]" style={{ width: size, height: size }} aria-hidden="true" />
                    <span className="text-[11px] font-medium text-[#555]">{size} px</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>

        <ComponentsKit />
      </section>

      <PosLofiWireframes />

      {/* High-fidelity — Prototyping */}
      <div id="prototype" className="scroll-mt-[80px]">
        <PosHifiDesign />
      </div>

      {/* Testing jump target — Appearance / dark mode lives in Hi-Fi */}
      <div id="testing" className="scroll-mt-[80px]" aria-hidden="true" />
      </div>

      {/* Figma end plate — full-bleed Thank You */}
      <section
        className="flex min-h-[260px] w-full items-center justify-center px-6 py-20 sm:min-h-[320px] sm:py-24"
        style={{ background: accent }}
        aria-label="Thank you"
      >
        <p className="text-center text-[clamp(2.75rem,9vw,5rem)] font-semibold tracking-[-0.03em] text-white">
          Thank You
        </p>
      </section>

      {nextProject ? (
        <NextProjectCard project={nextProject} from={backTo} tone="orange" />
      ) : null}

      <CaseStudyFloatControls tone={isDark ? 'dark' : 'orange'} />
    </div>
  )
}
