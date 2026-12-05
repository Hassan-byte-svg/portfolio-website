import type { ReactNode } from 'react'
import type { Project } from '../data/content'
import { useTheme } from '../theme/ThemeProvider'
import { CaseStudyFloatControls } from './CaseStudyFloatControls'
import { CaseStudyTopBar } from './CaseStudyTopBar'
import { NextProjectCard } from './NextProjectCard'
import { ComponentsKit, PosHifiDesign } from './PosHifiDesign'
import { PosEmpathyMaps } from './PosEmpathyMaps'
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

function IaNode({
  label,
  solid = false,
  className = '',
}: {
  label: string
  solid?: boolean
  className?: string
}) {
  return (
    <div
      className={`inline-flex min-w-[108px] items-center justify-center rounded-[4px] border px-3 py-2 text-center text-[12px] font-medium leading-tight sm:min-w-[120px] sm:text-[13px] ${className}`}
      style={
        solid
          ? { background: accent, borderColor: accent, color: '#fff' }
          : { background: peach, borderColor: accent, color: ink }
      }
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

function FlowCircle({ label }: { label: ReactNode }) {
  return (
    <div
      className="flex h-[72px] w-[72px] items-center justify-center rounded-full text-center text-[12px] font-semibold leading-tight text-white sm:h-[84px] sm:w-[84px] sm:text-[13px]"
      style={{ background: accent }}
    >
      {label}
    </div>
  )
}

function FlowRect({ label, className = '' }: { label: string; className?: string }) {
  return (
    <div
      className={`inline-flex min-w-[160px] max-w-[220px] items-center justify-center rounded-[6px] border-2 bg-white px-3 py-2.5 text-center text-[12px] font-medium leading-snug sm:min-w-[190px] sm:text-[13px] ${className}`}
      style={{ borderColor: accent, color: ink }}
    >
      {label}
    </div>
  )
}

function FlowDiamond({ label }: { label: string }) {
  return (
    <div className="relative flex h-[108px] w-[108px] items-center justify-center sm:h-[120px] sm:w-[120px]">
      <div
        className="absolute inset-[14px] rotate-45 rounded-[4px] border-2 bg-white"
        style={{ borderColor: accent }}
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

function FlowDown() {
  return (
    <div className="flex flex-col items-center py-0.5" aria-hidden="true">
      <span className="h-3 w-px" style={{ background: '#C9C9C9' }} />
      <span className="text-[9px] leading-none" style={{ color: '#C9C9C9' }}>
        ▼
      </span>
    </div>
  )
}

function FlowRight() {
  return (
    <div className="flex items-center px-1" aria-hidden="true">
      <span className="h-px w-8 bg-[#C9C9C9]" />
      <span className="text-[9px] leading-none text-[#C9C9C9]">▶</span>
    </div>
  )
}

function QuestionMark() {
  return (
    <svg viewBox="0 0 42 56" className="h-10 w-8 shrink-0" fill="none" aria-hidden="true">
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

/** Customer purchase flow — Start → search → cart → checkout → pay → End. */
export function CustomerFlowMap() {
  return (
    <div className="mx-auto mt-10 w-full max-w-[760px] overflow-x-auto pb-2">
      <div className="mx-auto flex min-w-[680px] flex-col items-center">
        <FlowCircle label="Start" />
        <FlowDown />
        <FlowRect label="Search for Auto Spare Parts" />
        <FlowDown />

        <FlowDiamond label="Is the desired part available?" />
        <div className="grid w-[500px] grid-cols-2 gap-16">
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-semibold text-[#27AE60]">Yes</span>
            <FlowDown />
            <FlowRect label="Add parts to cart" className="min-w-[170px]" />
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-semibold text-[#EB5757]">No</span>
            <FlowDown />
            <FlowRect label="Search for alternative part" className="min-w-[170px]" />
            <p className="mt-2 text-[10px] text-[#888]">Return to search</p>
          </div>
        </div>
        <FlowDown />

        <FlowDiamond label="Is the cart complete?" />
        <div className="grid w-[500px] grid-cols-2 gap-16">
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-semibold text-[#EB5757]">No</span>
            <FlowDown />
            <FlowRect label="Continue Shopping" className="min-w-[170px]" />
            <p className="mt-2 text-[10px] text-[#888]">Return to search</p>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-semibold text-[#27AE60]">Yes</span>
            <FlowDown />
            <FlowRect label="Proceed to checkout" className="min-w-[170px]" />
          </div>
        </div>
        <FlowDown />

        <FlowRect label="Enter your personal details" />
        <FlowDown />

        <FlowDiamond label="Are the details correct?" />
        <div className="grid w-[500px] grid-cols-2 gap-16">
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-semibold text-[#EB5757]">No</span>
            <FlowDown />
            <FlowRect label="Re-enter your details" className="min-w-[170px]" />
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-semibold text-[#27AE60]">Yes</span>
            <FlowDown />
            <FlowRect label="Pay the Bill" className="min-w-[170px]" />
          </div>
        </div>
        <FlowDown />

        <div className="relative w-full max-w-[520px]">
          <div className="flex justify-center">
            <FlowDiamond label="Payment Method" />
          </div>

          <div className="mt-2 grid grid-cols-2 gap-6 px-2">
            <div className="flex flex-col items-center">
              <span className="text-[11px] font-semibold" style={{ color: accent }}>Cash</span>
              <FlowDown />
              <FlowRect label="Pays the bill" className="min-w-[150px]" />
            </div>
            <div className="flex flex-col items-center gap-1">
              <span className="text-[11px] font-semibold" style={{ color: accent }}>Online</span>
              <FlowDown />
              <FlowRect label="Add Card Details" className="min-w-[150px]" />
              <FlowDown />
              <FlowRect label="Pays the bill" className="min-w-[150px]" />
            </div>
          </div>

          <div className="mt-2 flex flex-col items-center" aria-hidden="true">
            <div className="flex w-[55%] justify-between">
              <span className="h-4 w-px" style={{ background: '#C9C9C9' }} />
              <span className="h-4 w-px" style={{ background: '#C9C9C9' }} />
            </div>
            <span className="h-px w-[55%]" style={{ background: '#C9C9C9' }} />
            <span className="h-3 w-px" style={{ background: '#C9C9C9' }} />
            <span className="text-[9px] leading-none" style={{ color: '#C9C9C9' }}>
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
    <div className="mx-auto mt-10 w-full max-w-[760px] overflow-x-auto pb-2">
      <div className="mx-auto flex min-w-[700px] flex-col items-center">
        <div className="flex items-center">
          <FlowCircle label="Start" />
          <FlowRight />
          <FlowRect label="Receive customer order" />
          <FlowRight />
          <FlowRect label="Check Inventory" />
        </div>
        <FlowDown />

        <FlowDiamond label="Is the part in stock?" />
        <div className="grid w-[520px] grid-cols-2 gap-20">
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-semibold text-[#27AE60]">Yes</span>
            <FlowDown />
            <FlowRect label="Receive part from inventory" className="min-w-[180px]" />
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-semibold text-[#EB5757]">No</span>
            <FlowDown />
            <FlowRect label="Place order with supplier" className="min-w-[180px]" />
            <FlowDown />
            <FlowRect label="Receive part from supplier" className="min-w-[180px]" />
          </div>
        </div>

        <div className="mt-2 flex w-[260px] flex-col items-center" aria-hidden="true">
          <span className="h-px w-full bg-[#C9C9C9]" />
          <FlowDown />
        </div>
        <FlowRect label="New Bill" />
        <FlowDown />
        <FlowRect label="Customer’s Detail" />
        <FlowDown />
        <FlowRect label="Add Items" />
        <FlowDown />

        <div className="relative w-full max-w-[540px]">
          <div className="flex justify-center">
            <FlowDiamond label="Payment Method" />
          </div>
          <div className="mt-2 grid grid-cols-2 gap-10 px-4">
            <div className="flex flex-col items-center">
              <span className="text-[11px] font-semibold" style={{ color: accent }}>Cash</span>
              <FlowDown />
              <FlowRect label="Confirm Order" className="min-w-[145px]" />
            </div>
            <div className="flex flex-col items-center">
              <span className="text-[11px] font-semibold" style={{ color: accent }}>Online</span>
              <FlowDown />
              <FlowRect label="Add Card Details" className="min-w-[145px]" />
              <FlowDown />
              <FlowRect label="Confirm Order" className="min-w-[145px]" />
            </div>
          </div>
          <div className="mt-2 flex flex-col items-center" aria-hidden="true">
            <div className="flex w-[58%] justify-between">
              <span className="h-4 w-px bg-[#C9C9C9]" />
              <span className="h-4 w-px bg-[#C9C9C9]" />
            </div>
            <span className="h-px w-[58%] bg-[#C9C9C9]" />
            <span className="h-3 w-px bg-[#C9C9C9]" />
            <span className="text-[9px] leading-none text-[#C9C9C9]">▼</span>
          </div>
        </div>

        <FlowRect label="Print Receipt" />
        <FlowDown />
        <FlowCircle label={<>Order<br />Complete</>} />
        <FlowDown />
        <FlowCircle label="End" />
      </div>
    </div>
  )
}

/** Figma-style IA tree — On-boarding → Dashboard → nested product areas. */
export function InformationArchitectureMap() {
  return (
    <div className="mx-auto mt-10 w-full max-w-[1000px] overflow-x-auto pb-2">
      <div className="mx-auto flex min-w-[920px] flex-col items-center">
        <IaNode label="On-boarding" solid />
        <IaArrowDown />
        <IaNode label="Dashboard" solid />

        <div className="relative mt-5 grid w-[880px] grid-cols-[220px_160px_440px] items-start gap-[30px]">
          <svg
            className="pointer-events-none absolute -top-5 left-0 h-[70px] w-full overflow-visible"
            viewBox="0 0 880 70"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="#C9C9C9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M440 0V18H110V46M440 18V46M440 18H660V46" />
            </g>
          </svg>

          <div className="relative z-[1] flex flex-col items-center gap-5">
            <IaNode label="New Bill" />
            <div className="flex flex-col items-center">
              <IaNode label="Settings" />
              {['Profile', 'Appearance', 'Notification'].map((label) => (
                <div key={label} className="flex flex-col items-center">
                  <IaArrowDown />
                  <IaNode label={label} />
                </div>
              ))}
            </div>
          </div>

          <div className="relative z-[1] flex flex-col items-center">
            <IaNode label="Messages" />
            {['Live Chat', 'Emails', 'Leads'].map((label) => (
              <div key={label} className="flex flex-col items-center">
                <IaArrowDown />
                <IaNode label={label} />
              </div>
            ))}
          </div>

          <div className="relative z-[1] flex flex-col items-start">
            <div className="ml-[30px] flex flex-col items-center">
              <IaNode label="Bills" />
              {['List', 'Current Bill'].map((label) => (
                <div key={label} className="flex flex-col items-center">
                  <IaArrowDown />
                  <IaNode label={label} />
                </div>
              ))}
            </div>

            <div className="mt-5 ml-[30px] flex flex-col items-center">
              <div className="flex items-center gap-7">
                <IaNode label="Items" />
                <div className="flex items-center gap-2">
                  <span className="h-px w-5 bg-[#C9C9C9]" aria-hidden="true" />
                  <IaNode label="Items Category" />
                </div>
              </div>
              <div className="mt-4 grid grid-cols-[120px_28px_120px] items-center">
                <IaNode label="Add Item" />
                <span className="h-px w-7 bg-[#C9C9C9]" aria-hidden="true" />
                <IaNode label="New Category" />
              </div>
              <IaArrowDown />
              <div className="grid grid-cols-[120px_28px_120px] items-center">
                <IaNode label="Item List" />
                <span className="h-px w-7 bg-[#C9C9C9]" aria-hidden="true" />
                <IaNode label="Update Stock" />
              </div>
            </div>

            <div className="ml-[30px] mt-5 flex flex-col items-center">
              <IaNode label="Customers" />
              <IaArrowDown />
              <IaNode label="Sales" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** Stick figure planting an orange flag on a hill — before Aim. */
export function FlagIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true" className="shrink-0">
      <path d="M6 46c7-7 16-11 22-11s15 4 22 11" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
      <circle cx="28" cy="14" r="4.2" stroke="#1a1a1a" strokeWidth="2" fill="none" />
      <path d="M28 18.5v9.5" stroke="#1a1a1a" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M22 36l6-8 6 8" stroke="#1a1a1a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M28 20h13l-2.4 4.8L41 29.5H28" fill={accent} stroke={accent} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M28 20v16" stroke="#1a1a1a" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

/** Stressed stick figure with scribble cloud — before Problem Statement. */
export function ProblemIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="28" cy="16" r="4.2" stroke="#1a1a1a" strokeWidth="2" fill="none" />
      <path d="M28 20.5v10" stroke="#1a1a1a" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M20 40l8-9.5 8 9.5" stroke="#1a1a1a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 26h-6M34 26h6" stroke="#1a1a1a" strokeWidth="2" strokeLinecap="round" />
      <path
        d="M34 10c1.2-2.2 3.2-3.2 5.2-2.8M40 8.5c1.4.4 2.6 1.6 2.4 3.2"
        stroke="#1a1a1a"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M37 7.5l1.5-3M41 9l2.5-1.2" stroke="#1a1a1a" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

/** Target / crosshair — before Scope. */
export function ScopeIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" aria-hidden="true" className="shrink-0">
      <circle cx="28" cy="28" r="15" stroke="#1a1a1a" strokeWidth="2.2" fill="none" />
      <circle cx="28" cy="28" r="7.5" stroke="#1a1a1a" strokeWidth="2.2" fill="none" />
      <circle cx="28" cy="28" r="2.8" fill={accent} />
      <path
        d="M28 8v5M28 43v5M8 28h5M43 28h5"
        stroke="#1a1a1a"
        strokeWidth="2.2"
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
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <circle cx="20" cy="14" r="7" stroke={accent} strokeWidth="2" />
        <path
          d="M8 34c2-8 7-12 12-12s10 4 12 12"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M15 18c1.5 2 3.5 3 5 3s3.5-1 5-3"
          stroke={accent}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: 'Define',
    href: '#define',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect x="10" y="8" width="16" height="22" rx="2" stroke={accent} strokeWidth="2" />
        <circle cx="26" cy="26" r="7" stroke={accent} strokeWidth="2" />
        <path d="M31 31l4 4" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Ideate',
    href: '#ideate',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M20 6c-5.5 0-10 4-10 9 0 3.5 2 6 4.5 7.5V28h11v-5.5C28 21 30 18.5 30 15c0-5-4.5-9-10-9Z"
          stroke={accent}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M16 32h8M17 36h6" stroke={accent} strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    label: 'Prototyping',
    href: '#prototype',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <rect x="12" y="6" width="16" height="28" rx="3" stroke={accent} strokeWidth="2" />
        <rect x="15" y="10" width="10" height="16" rx="1" stroke={accent} strokeWidth="1.5" />
        <circle cx="20" cy="30" r="1.5" fill={accent} />
      </svg>
    ),
  },
  {
    label: 'Testing',
    href: '#testing',
    icon: (
      <svg width="40" height="40" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <path
          d="M8 14c0-3 2.5-5.5 6-5.5 2 0 3.5 1 4.5 2.2C19.5 9.5 21 8.5 23 8.5c3.5 0 6 2.5 6 5.5 0 5.5-9 12-9 12S8 19.5 8 14Z"
          stroke={accent}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M17 13v6M14 16h6" stroke={accent} strokeWidth="1.8" strokeLinecap="round" />
        <path
          d="M26 22c1.2-.2 2.4.2 3.2 1.1.7.8.9 1.9.6 2.9-.5 1.8-3.2 4.2-3.8 4.8-.6-.6-3.3-3-3.8-4.8-.3-1 .0-2.1.6-2.9.7-.8 1.8-1.2 3.2-1.1Z"
          stroke={accent}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M26 25v4" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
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
    initials: 'SA',
    quote:
      'I strive for excellence in every repair, but sourcing specific parts promptly is crucial; delays in availability hinder my efficiency.',
    meta: [
      ['Age', '28'],
      ['Education', 'BE Engineer'],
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
    initials: 'AH',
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

const colors = [
  { name: 'Primary', hex: '#F0924C' },
  { name: 'Secondary', hex: '#1F394A' },
  { name: 'Black 1', hex: '#000000' },
  { name: 'Black 2', hex: '#1D1D1D' },
  { name: 'Black 3', hex: '#282828' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Grey 1', hex: '#333333' },
  { name: 'Grey 2', hex: '#4F4F4F' },
  { name: 'Grey 3', hex: '#828282' },
  { name: 'Grey 4', hex: '#BDBDBD' },
  { name: 'Grey 5', hex: '#E0E0E0' },
  { name: 'Info', hex: '#2F80ED' },
  { name: 'Success', hex: '#27AE60' },
  { name: 'Warning', hex: '#E2B93B' },
  { name: 'Error', hex: '#EB5757' },
] as const

const typeScale = [
  { name: 'Heading 1', size: '56px', lh: '61.6px' },
  { name: 'Heading 2', size: '48px', lh: '52.8px' },
  { name: 'Heading 3', size: '40px', lh: '44px' },
  { name: 'Heading 4', size: '32px', lh: '35.2px' },
  { name: 'Heading 5', size: '24px', lh: '26.4px' },
  { name: 'Heading 6', size: '20px', lh: '22px' },
] as const

const bodyTypeScale = [
  { name: 'Large Text', size: '20px', lh: '28px' },
  { name: 'Medium Text', size: '18px', lh: '25.2px' },
  { name: 'Normal Text', size: '16px', lh: '22.4px' },
  { name: 'Small Text', size: '14px', lh: '19.6px' },
] as const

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
        <h1 className="text-[42px] font-light tracking-[-0.03em] sm:text-[56px]">
          UX UI{' '}
          <span className="relative inline-block px-1 font-semibold" style={{ color: accent }}>
            <span className="absolute inset-x-0 bottom-[0.08em] h-[0.34em] rounded-[3px]" style={{ background: peach }} aria-hidden="true" />
            <span className="relative">Project</span>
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

      {/* Design Process */}
      <section className="mx-auto max-w-[920px] px-5 py-14 text-center sm:px-8">
        <AccentHeading>Design Process</AccentHeading>
        <nav
          className="mt-8 rounded-[22px] border-2 bg-white px-4 py-7 sm:px-7"
          style={{ borderColor: accent }}
          aria-label="Design process"
        >
          <ol className="grid gap-4 sm:grid-cols-5">
            {processSteps.map((step, index) => (
              <li key={step.label} className="relative">
                <a
                  href={step.href}
                  className="flex h-full flex-col items-center justify-center gap-3 rounded-[14px] px-3 py-4 transition-colors hover:bg-[#FFF8F0]"
                >
                  <span className="flex h-12 w-12 items-center justify-center">{step.icon}</span>
                  <span className="text-[13px] font-semibold" style={{ color: ink }}>
                    {step.label}
                  </span>
                </a>
                {index < processSteps.length - 1 ? (
                  <span
                    className="absolute -right-3 top-1/2 hidden -translate-y-1/2 text-[18px] sm:block"
                    style={{ color: accent }}
                    aria-hidden="true"
                  >
                    →
                  </span>
                ) : null}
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

        <div className="relative mx-auto mt-14 max-w-[900px]">
          <div className="mb-10 flex justify-center">
            <div
              className="relative flex h-24 w-24 items-center justify-center rounded-full border-2 bg-white"
              style={{ borderColor: accent }}
            >
              <span className="text-[22px] font-medium" style={{ color: accent }}>
                Q&amp;A
              </span>
            </div>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-12">
            {interviewQs.map((item, index) => (
              <article
                key={item.question}
                className={`relative text-left ${index === 2 ? 'sm:col-span-2 sm:mx-auto sm:max-w-[540px]' : ''}`}
              >
                <div className="flex items-start gap-3">
                  <QuestionMark />
                  <p className="pt-1 text-[15px] font-medium leading-[1.55]" style={{ color: ink }}>
                    {item.question}
                  </p>
                </div>
                <blockquote
                  className="ml-11 mt-4 border-l-2 pl-4 text-[14px] font-light leading-[1.7]"
                  style={{ borderColor: accent, color: muted }}
                >
                  “{item.quote}”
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
          {personas.map((persona) => (
            <div
              key={persona.name}
              className="grid gap-5 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-start lg:gap-6"
            >
              <article className="rounded-[22px] border border-black/5 bg-white p-6 shadow-sm">
                <div
                  className="mx-auto flex h-[120px] w-[120px] items-center justify-center rounded-full text-[32px] font-semibold text-white shadow-sm"
                  style={{ background: accent, boxShadow: `0 0 0 4px ${peach}` }}
                  aria-label={persona.name}
                >
                  {persona.initials}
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
                    <ul className="mt-2 list-disc space-y-2 pl-5 text-[14px] font-light leading-[1.65]" style={{ color: muted }}>
                      {panel.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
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

      {/* Style guide */}
      <section className="mx-auto max-w-[1000px] px-5 py-14 sm:px-8">
        <PillTitle before="Style" highlight="Guide" />

        <div className="mt-12 space-y-10">
          <article className="w-full rounded-[18px] border border-black/5 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-[24px] font-semibold" style={{ color: accent }}>Colors</h3>
            <div className="mt-7 grid grid-cols-3 gap-x-4 gap-y-7 sm:grid-cols-5 lg:grid-cols-7">
              {colors.map((swatch) => (
                <div key={swatch.hex} className="text-center">
                  <div
                    className={`mx-auto border border-black/10 ${swatch.name === 'Primary' || swatch.name === 'Secondary' ? 'h-24 w-full max-w-[112px] rounded-[8px]' : 'h-14 w-14 rounded-[7px]'}`}
                    style={{ background: swatch.hex }}
                  />
                  <p className="mt-2 text-[11px] font-semibold" style={{ color: swatch.name === 'Secondary' ? navy : ink }}>{swatch.name}</p>
                  <p className="text-[10px] font-light text-[#888]">{swatch.hex}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="w-full rounded-[18px] border border-black/5 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-[24px] font-semibold" style={{ color: accent }}>Typography</h3>
            <p className="mt-3 text-[30px] font-semibold" style={{ color: navy }}>Poppins</p>
            <div className="mt-6 grid gap-8 lg:grid-cols-2">
              <div className="overflow-x-auto">
                <h4 className="mb-3 text-[15px] font-semibold" style={{ color: navy }}>Heading styles</h4>
                <table className="w-full min-w-[320px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-black/10 text-[#888]">
                    <th className="py-2 font-medium">Name</th>
                    <th className="py-2 font-medium">Size</th>
                    <th className="py-2 font-medium">Line height</th>
                  </tr>
                </thead>
                <tbody>
                  {typeScale.map((row) => (
                    <tr key={row.name} className="border-b border-black/5">
                      <td className="py-2 font-medium">{row.name}</td>
                      <td className="py-2 font-light">{row.size}</td>
                      <td className="py-2 font-light">{row.lh}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
              <div className="overflow-x-auto">
                <h4 className="mb-3 text-[15px] font-semibold" style={{ color: navy }}>Body styles</h4>
                <table className="w-full min-w-[320px] text-left text-[13px]">
                <thead>
                  <tr className="border-b border-black/10 text-[#888]">
                    <th className="py-2 font-medium">Name</th>
                    <th className="py-2 font-medium">Weights</th>
                    <th className="py-2 font-medium">Size / line height</th>
                  </tr>
                </thead>
                <tbody>
                  {bodyTypeScale.map((row) => (
                    <tr key={row.name} className="border-b border-black/5">
                      <td className="py-2 font-medium">{row.name}</td>
                      <td className="py-2 font-light">Bold + Regular</td>
                      <td className="py-2 font-light">{row.size} / {row.lh}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>
          </article>

          <article className="w-full rounded-[18px] border border-black/5 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-[24px] font-semibold" style={{ color: accent }}>Grid Systems</h3>
            <div className="mt-7 grid gap-6 sm:grid-cols-2">
              {[
                { label: 'Desktop 1440', columns: 12, column: '65px', gutter: '30px' },
                { label: 'Desktop 1024', columns: 12, column: '50px', gutter: '30px' },
              ].map((grid) => (
                <figure key={grid.label} className="bg-[#F7F7F7] p-5 text-center">
                  <div
                    className="grid h-[230px] gap-1.5 overflow-hidden bg-white p-4"
                    style={{ gridTemplateColumns: `repeat(${grid.columns}, minmax(0, 1fr))` }}
                    aria-label={`${grid.label} column grid`}
                  >
                    {Array.from({ length: grid.columns }, (_, index) => (
                      <span key={index} className="h-full" style={{ background: 'rgba(240,146,76,0.22)' }} />
                    ))}
                  </div>
                  <figcaption className="mt-4 text-[14px] font-semibold" style={{ color: navy }}>{grid.label}</figcaption>
                  <p className="mt-1 text-[11px] text-[#777]">
                    {grid.columns} columns · {grid.column} column · {grid.gutter} gutter
                  </p>
                </figure>
              ))}
            </div>
          </article>

          <article className="w-full rounded-[18px] border border-black/5 bg-white p-6 shadow-sm sm:p-8">
            <h3 className="text-[24px] font-semibold" style={{ color: accent }}>Spacing</h3>
            <div className="mt-7 overflow-x-auto">
              <div className="flex min-w-[760px] items-end justify-between gap-4">
                {[8, 16, 24, 32, 40, 56, 72, 80, 96, 120].map((size) => (
                  <div key={size} className="flex flex-col items-center gap-2">
                    <div className="bg-[#BDBDBD]" style={{ width: size, height: size }} aria-hidden="true" />
                    <span className="text-[11px] font-medium text-[#777]">{size}px</span>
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

      {/* Figma end plate — Thank You */}
      <section
        className="flex min-h-[220px] w-full items-center justify-center px-6 py-16 sm:min-h-[280px] sm:py-20"
        style={{ background: accent }}
        aria-label="Thank you"
      >
        <p className="text-center text-[clamp(2.5rem,8vw,4.5rem)] font-semibold tracking-[-0.02em] text-white">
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
