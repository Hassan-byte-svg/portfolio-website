/**
 * Native HTML phone screens for the AI Reply case study.
 * Android device chrome matches the Figma mockups (bezel + side buttons).
 */

import type { ReactNode } from 'react'

const blue = '#0A84FF'
const blueSoft = '#2F80FF'
const screenBg = '#0E0E10'
const barBg = '#1A1B1F'
const cardBg = '#222328'
const line = 'rgba(255,255,255,0.55)'
const muted = 'rgba(255,255,255,0.55)'
const dim = 'rgba(255,255,255,0.38)'
const chassis = '#2C2C30'
const chassisEdge = '#3A3A40'

const contacts = [
  { name: 'Waleed khan', phone: '03329236705', color: '#E08A3C' },
  { name: 'Kevin', phone: '03329236705', color: '#3D9A6A' },
  { name: 'Waleed Ahmed', phone: '03329236705', color: '#4AA3A8' },
  { name: 'Kevin James', phone: '03329236705', color: '#3B82F6' },
  { name: 'Waleed Ali', phone: '03329236705', color: '#E25555' },
  { name: 'Kevin Smith', phone: '03329236705', color: '#D46AA8' },
  { name: 'Waleed Khan', phone: '03314567890', color: '#8B5CF6' },
  { name: 'Kevin Brown', phone: '03319876543', color: '#14B8A6' },
] as const

function PersonSilhouette() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#111" aria-hidden="true">
      <circle cx="12" cy="9" r="4" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7H4Z" />
    </svg>
  )
}

function Toggle({ on }: { on: boolean }) {
  return (
    <span
      className="relative inline-flex h-[22px] w-[40px] shrink-0 items-center rounded-full transition-colors"
      style={{ background: on ? blue : '#5A5A5E' }}
      aria-hidden="true"
    >
      <span
        className="absolute h-[18px] w-[18px] rounded-full bg-white shadow-sm transition-[left]"
        style={{ left: on ? 20 : 2 }}
      />
    </span>
  )
}

function MinsPill() {
  return (
    <span
      className="inline-flex shrink-0 items-center rounded-full border px-2.5 py-[3px] text-[10px] font-medium text-white"
      style={{ borderColor: 'rgba(255,255,255,0.7)' }}
    >
      3 mins
    </span>
  )
}

function SearchIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
      <path d="M16.5 16.5L21 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

function ChevronDown() {
  return (
    <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function PhoneIconSvg() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11 11 0 0 0 3.5.56 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.56 3.5a1 1 0 0 1-.25 1l-2.2 2.3Z"
        fill="currentColor"
      />
    </svg>
  )
}

/**
 * Android phone chrome matching Figma AI Reply mockups —
 * dark chassis, thin bezel, volume + power side buttons.
 */
function PhoneDevice({
  children,
  className = '',
  height = 560,
}: {
  children: ReactNode
  className?: string
  height?: number
}) {
  return (
    <div className={`case-study-screen relative mx-auto w-full max-w-[300px] ${className}`}>
      {/* Mute / volume (left) */}
      <span
        className="absolute -left-[3px] top-[15%] z-10 h-[14px] w-[3px] rounded-l-[2px]"
        style={{ background: chassisEdge }}
        aria-hidden="true"
      />
      <span
        className="absolute -left-[3px] top-[22%] z-10 h-[34px] w-[3px] rounded-l-[2px]"
        style={{ background: chassisEdge }}
        aria-hidden="true"
      />
      <span
        className="absolute -left-[3px] top-[32%] z-10 h-[34px] w-[3px] rounded-l-[2px]"
        style={{ background: chassisEdge }}
        aria-hidden="true"
      />
      {/* Power (right) */}
      <span
        className="absolute -right-[3px] top-[26%] z-10 h-[54px] w-[3px] rounded-r-[2px]"
        style={{ background: chassisEdge }}
        aria-hidden="true"
      />

      <div
        className="relative overflow-hidden rounded-[42px] p-[11px]"
        style={{
          background: `linear-gradient(165deg, #4a4a50 0%, ${chassis} 28%, #1a1a1e 72%, #121214 100%)`,
          boxShadow:
            '0 28px 56px rgba(0,0,0,0.55), 0 0 0 1px rgba(255,255,255,0.06), inset 0 1px 0 rgba(255,255,255,0.12)',
        }}
      >
        {/* Earpiece / camera strip */}
        <div
          className="pointer-events-none absolute left-1/2 top-[18px] z-20 flex -translate-x-1/2 items-center gap-2"
          aria-hidden="true"
        >
          <span className="h-[5px] w-[42px] rounded-full bg-black/70" />
          <span className="h-[6px] w-[6px] rounded-full bg-[#1a2230] ring-1 ring-black/40" />
        </div>

        <div
          className="relative flex flex-col overflow-hidden rounded-[32px]"
          style={{ height, background: screenBg }}
        >
          {children}
        </div>

        {/* Home indicator */}
        <div
          className="pointer-events-none absolute bottom-[18px] left-1/2 z-20 h-[3px] w-[34%] -translate-x-1/2 rounded-full bg-white/25"
          aria-hidden="true"
        />
      </div>
    </div>
  )
}

export function AutoReplyContactsScreen({ allOn }: { allOn: boolean }) {
  return (
    <PhoneDevice>
      <div className="flex items-start gap-2 px-3.5 pb-2 pt-5" style={{ background: barBg }}>
        <span className="pt-0.5 text-[16px] leading-none text-white" aria-hidden="true">
          ←
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold leading-tight text-white">AutoReply Contacts</p>
          <p className="mt-0.5 text-[10px]" style={{ color: muted }}>
            Version: 1.6.0
          </p>
        </div>
      </div>

      <div className="px-3.5 pt-3" style={{ background: barBg }}>
        <div
          className="flex items-center gap-2 rounded-[10px] border px-3 py-2.5 text-[11px] text-white"
          style={{ borderColor: line, background: '#141518' }}
        >
          <span style={{ color: muted }}>
            <SearchIcon />
          </span>
          <span>Type names or phone numbers</span>
        </div>
        <div className="mt-3 flex items-center gap-4 pb-3 text-[12px] text-white">
          <button type="button" className="font-medium">
            All
          </button>
          <button type="button" className="font-medium" style={{ color: muted }}>
            None
          </button>
          <button
            type="button"
            className="ml-auto inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px]"
            style={{ borderColor: line }}
          >
            3 mins
            <ChevronDown />
          </button>
        </div>
      </div>

      <div className="px-3 pb-2 pt-2">
        <div
          className="flex items-center gap-3 rounded-[12px] px-3 py-2.5"
          style={{ background: cardBg }}
        >
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-semibold text-white">Reply to Non Contacts</p>
            <p className="mt-0.5 text-[9px] leading-snug" style={{ color: muted }}>
              Reply to those who are not in your contacts
            </p>
          </div>
          <Toggle on={allOn} />
        </div>
      </div>

      <div className="flex items-center justify-between px-4 pb-1 pt-1 text-[10px]" style={{ color: dim }}>
        <span>Contacts</span>
        <span className="pr-[52px]">Reply Delay</span>
      </div>

      <ul className="flex-1 space-y-0 overflow-hidden px-1.5 pb-5">
        {contacts.map((c) => (
          <li key={c.name} className="flex items-center gap-2 px-2 py-2.5">
            <span
              className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-full"
              style={{ background: c.color }}
              aria-hidden="true"
            >
              <PersonSilhouette />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12px] font-semibold text-white">{c.name}</p>
              <p className="text-[10px]" style={{ color: muted }}>
                {c.phone}
              </p>
            </div>
            <MinsPill />
            <Toggle on={allOn} />
          </li>
        ))}
      </ul>
    </PhoneDevice>
  )
}

export function AiReplySettingsScreen({ compact = false }: { compact?: boolean }) {
  return (
    <PhoneDevice height={compact ? 520 : 560}>
      <div className="flex items-start gap-2 px-3.5 pb-3 pt-5" style={{ background: barBg }}>
        <span className="pt-0.5 text-[16px] leading-none text-white" aria-hidden="true">
          ←
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-semibold leading-tight text-white">AI Reply Settings</p>
          <p className="mt-0.5 text-[10px]" style={{ color: muted }}>
            Version: 1.6.0
          </p>
        </div>
        <div className="flex flex-col items-end gap-1 pt-0.5">
          <div className="flex items-center gap-1.5">
            <span className="text-[9px] text-white">Bot Active</span>
            <Toggle on={false} />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 overflow-hidden px-3 pb-6 pt-3">
        <div className="rounded-[14px] px-3 py-3" style={{ background: cardBg }}>
          <p className="text-center text-[13px] font-semibold text-white">AI Configuration</p>
          <p className="mt-1 text-center text-[9px] leading-snug" style={{ color: muted }}>
            Set your chatbot instructions and any information it needs on how to reply for you.
          </p>
          <div className="relative mt-3 rounded-[10px] border px-2.5 pb-2.5 pt-3" style={{ borderColor: line }}>
            <span
              className="absolute -top-2 left-2 px-1 text-[8px]"
              style={{ background: cardBg, color: muted }}
            >
              Prompt 108/5000
            </span>
            <p className="text-[10px] font-medium leading-[1.45] text-white">
              Hey this is waleed khan. i will be busy from 9:00am to 5:00pm so if i get the message
              during this time please ask them that i am busy with work and if they have any urgent
              work they can share it by email.
            </p>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <span
              className="rounded-full border py-2 text-center text-[10px] font-medium text-white"
              style={{ borderColor: 'rgba(255,255,255,0.35)', background: '#1a1b1f' }}
            >
              Clear Prompt
            </span>
            <span
              className="rounded-full py-2 text-center text-[10px] font-medium text-white"
              style={{ background: blue }}
            >
              Save Prompt
            </span>
          </div>
        </div>

        <div>
          <p className="mb-2 text-[13px] font-semibold text-white">Select Contacts</p>
          <div className="grid grid-cols-2 gap-2">
            <div
              className="flex flex-col items-center rounded-[12px] border-2 px-2 py-3 text-center"
              style={{ borderColor: blueSoft, background: '#152238' }}
            >
              <span className="mb-2 flex -space-x-2" aria-hidden="true">
                {['#E08A3C', '#3D9A6A', '#3B82F6'].map((c) => (
                  <span
                    key={c}
                    className="flex h-6 w-6 items-center justify-center rounded-full border-2"
                    style={{ background: c, borderColor: screenBg }}
                  >
                    <PersonSilhouette />
                  </span>
                ))}
              </span>
              <p className="text-[10px] font-semibold leading-snug text-white">Reply to all Users</p>
            </div>
            <div
              className="flex flex-col items-center rounded-[12px] px-2 py-3 text-center"
              style={{ background: cardBg }}
            >
              <span
                className="mb-2 flex h-7 w-7 items-center justify-center rounded-full"
                style={{ background: '#5B8DEF' }}
                aria-hidden="true"
              >
                <PersonSilhouette />
              </span>
              <p className="text-[10px] font-semibold leading-snug text-white">
                Choose Contacts
                <br />
                <span style={{ color: muted }}>(200 Selected)</span>
              </p>
            </div>
          </div>
        </div>

        <div
          className="mt-auto flex items-center justify-between rounded-[12px] px-3 py-3"
          style={{ background: cardBg }}
        >
          <span className="text-[11px] font-medium text-white">Reply Delay (Default)</span>
          <span className="inline-flex items-center gap-1 text-[11px] text-white">
            Instant
            <ChevronDown />
          </span>
        </div>
      </div>
    </PhoneDevice>
  )
}

export function ControlChatScreen({ compact = false }: { compact?: boolean }) {
  return (
    <PhoneDevice height={compact ? 520 : 560}>
      <div className="flex items-center gap-2 px-3 pb-2.5 pt-5" style={{ background: '#222328' }}>
        <span className="text-[13px] text-white" aria-hidden="true">
          ←
        </span>
        <span
          className="flex h-7 w-7 items-center justify-center rounded-full"
          style={{ background: '#F59E0B' }}
          aria-hidden="true"
        >
          <PersonSilhouette />
        </span>
        <span className="min-w-0 flex-1 text-[11px] font-medium leading-[1.15] text-white">
          Waleed
          <br />
          Khan
        </span>
        <span className="flex flex-col items-center gap-0.5">
          <Toggle on />
          <span className="text-[7px] text-white/80">AI Bot</span>
        </span>
        <span className="text-white" aria-hidden="true">
          <PhoneIconSvg />
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-end gap-3 px-3 pb-3 pt-6">
        <div className="max-w-[90%] self-start rounded-[12px] px-3 py-2.5" style={{ background: '#3a3d49' }}>
          <p className="text-[10px] font-semibold leading-[1.45] text-white">
            Hello How are you? i was just trying to reach out to you but i think there was an issue
            regarding the internet and i was saying to join the party tonight as we are all glad you
            to come over here and be with us.
          </p>
          <p className="mt-1.5 text-[7px]" style={{ color: dim }}>
            Aug 01, 07:25 AM
          </p>
        </div>

        <div className="self-stretch rounded-[12px] px-2.5 pb-2.5 pt-2" style={{ background: '#2c4a86' }}>
          <p className="text-[8px]" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Bot is thinking to reply...
          </p>
          <p className="mt-1 text-[10px] font-semibold leading-[1.45] text-white">
            ‘Hey alex yeah definitely i will come. i hope we will enjoy the party as the last one was
            and no need for the car i will be there.’
          </p>
          <p className="mt-1 text-[8px]" style={{ color: 'rgba(255,255,255,0.6)' }}>
            Sending in 6s
          </p>
          <div className="mt-1.5 flex gap-1.5">
            {['Refresh', 'Cancel', 'Edit', 'Send'].map((b) => (
              <span
                key={b}
                className="flex-1 rounded-full py-1 text-center text-[7.5px] font-medium"
                style={{ background: '#b7c4f7', color: '#14224a' }}
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 px-2.5 pb-5 pt-1">
        <div
          className="flex flex-1 items-center justify-between rounded-full px-3 py-2 text-[9px]"
          style={{ background: '#26282e', color: muted }}
        >
          <span>Text message</span>
          <span aria-hidden="true">▣ ☺</span>
        </div>
        <span
          className="flex h-8 w-8 items-center justify-center rounded-full text-[11px] text-white"
          style={{ background: '#26282e' }}
          aria-hidden="true"
        >
          ➤
        </span>
      </div>
    </PhoneDevice>
  )
}

export function StoryPhonesPair() {
  return (
    <div className="mx-auto flex w-full max-w-[620px] items-end justify-center gap-3 sm:gap-5">
      <div className="w-[48%] max-w-[280px]">
        <AiReplySettingsScreen compact />
      </div>
      <div className="w-[48%] max-w-[280px]">
        <ControlChatScreen compact />
      </div>
    </div>
  )
}
