/**
 * How AI Reply works — zigzag pipeline (Figma). Selectable HTML, white-on-dark
 * so case-study theme invert flips it correctly in light mode.
 */

const steps = [
  {
    title: 'Message Received',
    body: 'New message arrives from contact',
    side: 'above' as const,
    icon: 'message',
  },
  {
    title: 'Context Analysis',
    body: 'AI analyzes previous conversation history',
    side: 'below' as const,
    icon: 'context',
  },
  {
    title: 'Preference Check',
    body: "AI reviews user's settings and preferences",
    side: 'above' as const,
    icon: 'preference',
  },
  {
    title: 'Relationship Analysis',
    body: 'AI considers relationship with contact',
    side: 'below' as const,
    icon: 'relationship',
  },
  {
    title: 'Response Drafted',
    body: 'AI generates a draft response',
    side: 'above' as const,
    icon: 'draft',
  },
  {
    title: 'Preview Shown',
    body: 'User sees a preview of the AI-generated response',
    side: 'below' as const,
    icon: 'preview',
  },
  {
    title: 'Decision Timer',
    body: 'User has a limited time to review and decide',
    side: 'above' as const,
    icon: 'timer',
  },
  {
    title: 'User Chooses',
    body: 'User selects edit, refresh, cancel, or send now',
    side: 'below' as const,
    icon: 'choose',
  },
  {
    title: 'Message Delivered',
    body: 'Final message is sent to the contact',
    side: 'above' as const,
    icon: 'delivered',
  },
] as const

type IconKind = (typeof steps)[number]['icon']

function PipelineIcon({ kind }: { kind: IconKind }) {
  const s = {
    fill: 'none' as const,
    stroke: 'currentColor',
    strokeWidth: 1.45,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  }

  switch (kind) {
    case 'message':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
          <rect x="3.5" y="8" width="17.5" height="12" rx="2" {...s} />
          <path d="M3.5 10.2l8.75 5.8 8.75-5.8" {...s} />
          <circle cx="21.2" cy="7.2" r="3.4" fill="currentColor" />
          <circle cx="20" cy="6.5" r="0.65" fill="#000" />
          <circle cx="22.4" cy="6.5" r="0.65" fill="#000" />
          <path d="M20 8.1c.7.65 1.7.65 2.4 0" stroke="#000" strokeWidth="0.85" fill="none" strokeLinecap="round" />
        </svg>
      )
    case 'context':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
          <path d="M9 21c0-4.2 2.8-7.2 6.5-8.6" {...s} />
          <circle cx="16.8" cy="10.2" r="4.6" {...s} />
          <circle cx="15.2" cy="9.2" r="0.75" fill="currentColor" />
          <circle cx="18.3" cy="8.8" r="0.75" fill="currentColor" />
          <circle cx="16.6" cy="11.8" r="0.75" fill="currentColor" />
          <path d="M15.2 9.2l1.4 2.6M18.3 8.8l-1.7 3M15.2 9.2l3.1-.4" {...s} strokeWidth={1.2} />
          <path d="M7.5 22.5h13" {...s} />
        </svg>
      )
    case 'preference':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
          <rect x="5.5" y="4.5" width="12" height="16.5" rx="1.5" {...s} />
          <circle cx="11.5" cy="9.5" r="2.3" {...s} />
          <path d="M8 15.5h7M8 18h5" {...s} />
          <circle cx="18.8" cy="18" r="4.1" {...s} />
          <circle cx="18.8" cy="18" r="1.45" {...s} />
          <path
            d="M18.8 13.9v1.15M18.8 21v1.15M14.9 18h1.15M21.55 18h1.15M15.9 15.1l.8.8M20.9 20.1l.8.8M15.9 20.9l.8-.8M20.9 15.9l.8-.8"
            {...s}
            strokeWidth={1.15}
          />
        </svg>
      )
    case 'relationship':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
          <circle cx="9.5" cy="9.5" r="2.5" {...s} />
          <path d="M5.8 18.5c0-2.5 1.7-4.2 3.7-4.2s3.7 1.7 3.7 4.2" {...s} />
          <circle cx="18.5" cy="9.5" r="2.5" {...s} />
          <path d="M14.8 18.5c0-2.5 1.7-4.2 3.7-4.2s3.7 1.7 3.7 4.2" {...s} />
          <path
            d="M14 7c.85-1.5 2.7-1.5 3.35 0 .45.95-.05 1.8-1.65 2.95L14 11.8l-1.7-1.85C10.7 8.8 10.2 7.95 10.65 7c.65-1.5 2.5-1.5 3.35 0z"
            {...s}
          />
          <path d="M12.4 8.2l3.2 3.2M15.6 8.2l-3.2 3.2" {...s} strokeWidth={1.25} />
        </svg>
      )
    case 'draft':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
          <rect x="8.5" y="6.5" width="10.5" height="14.5" rx="3.2" {...s} />
          <circle cx="12" cy="12" r="1.05" fill="currentColor" />
          <circle cx="15.5" cy="12" r="1.05" fill="currentColor" />
          <path d="M11.8 15.6h4" {...s} />
          <path d="M18.5 16.2l3.2 1.3-1.6 3.7-3.2-1.3 1.6-3.7z" {...s} />
          <path d="M18.8 16.6l2.7 1.05" {...s} strokeWidth={1.15} />
        </svg>
      )
    case 'preview':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
          <rect x="3.5" y="6.5" width="16.5" height="11.5" rx="2" {...s} />
          <path d="M3.5 8.8l8.25 5.5 8.25-5.5" {...s} />
          <path d="M16.5 17.5l5.8-5.8 2.2 2.2-5.8 5.8H16.5v-2.2z" {...s} />
        </svg>
      )
    case 'timer':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
          <circle cx="14" cy="15.2" r="7.6" {...s} />
          <path d="M14 15.2V10.6M14 15.2l3.6 2.6" {...s} />
          <path d="M11 5.2h6M14 5.2V7.3" {...s} />
          <path d="M21.2 8.8l1.3-1.3M22.8 11.6h1.6M5.8 11.6H4.2M6.8 8.8L5.5 7.5" {...s} strokeWidth={1.25} />
        </svg>
      )
    case 'choose':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
          <rect x="4.5" y="5.5" width="7.2" height="5.2" rx="1" {...s} />
          <rect x="14" y="5.5" width="7.2" height="5.2" rx="1" {...s} />
          <rect x="4.5" y="12.5" width="7.2" height="5.2" rx="1" {...s} />
          <rect x="14" y="12.5" width="7.2" height="5.2" rx="1" {...s} />
          <path
            d="M11.5 20.2s1.6 3.2 3.7 3.2c1.4 0 2.1-1.5 1.2-3.3 2.1.15 3.5-1.1 3.5-2.5 0-1.25-1.05-2.1-2.4-2.1H11.5v4.7z"
            {...s}
          />
        </svg>
      )
    case 'delivered':
      return (
        <svg width="26" height="26" viewBox="0 0 28 28" aria-hidden="true">
          <path d="M4.5 14.2l17.5-7.2-7.2 17.5-2.6-7.7-7.7-2.6z" {...s} />
          <path d="M12.2 16.8L22.5 6.8" {...s} />
          <circle cx="20.2" cy="20.2" r="4.1" {...s} />
          <path d="M18.3 20.3l1.35 1.35 2.55-2.7" {...s} />
        </svg>
      )
    default:
      return null
  }
}

function StepCopy({ title, body }: { title: string; body: string }) {
  return (
    <div className="w-full max-w-[100px] text-center">
      <p className="text-[11px] font-semibold leading-[1.2] tracking-[-0.01em] text-white">{title}</p>
      <p className="mt-1.5 text-[9px] font-normal leading-[1.35] text-white/72">{body}</p>
    </div>
  )
}

function IconBubble({ kind }: { kind: IconKind }) {
  return (
    <span
      className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border border-white text-white"
      aria-hidden="true"
    >
      <PipelineIcon kind={kind} />
    </span>
  )
}

export function AiReplyPipeline() {
  return (
    <div className="mx-auto mt-14 w-full max-w-[940px] text-white">
      {/* Desktop zigzag */}
      <div className="relative hidden sm:block px-1">
        {/* Axis + arrow */}
        <div
          className="pointer-events-none absolute left-[3%] right-[3.5%] top-1/2 h-px -translate-y-1/2 bg-white"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute right-[2.4%] top-1/2 -translate-y-1/2 text-white"
          aria-hidden="true"
        >
          <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
            <path
              d="M0 5h9.2M6.4 1.2 11 5l-4.6 3.8"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <ol className="relative grid grid-cols-9 gap-x-1">
          {steps.map((step) => {
            const above = step.side === 'above'
            return (
              <li key={step.title} className="flex flex-col items-center">
                {/* Upper half */}
                <div className="flex h-[196px] w-full flex-col items-center justify-end pb-0">
                  {above ? (
                    <>
                      <StepCopy title={step.title} body={step.body} />
                      <div className="mt-3">
                        <IconBubble kind={step.icon} />
                      </div>
                      <span className="h-[18px] w-px bg-white" aria-hidden="true" />
                    </>
                  ) : null}
                </div>

                {/* Axis node — hollow white circle per Figma */}
                <span
                  className="relative z-[1] h-[8px] w-[8px] shrink-0 rounded-full border border-white bg-black"
                  aria-hidden="true"
                />

                {/* Lower half */}
                <div className="flex h-[196px] w-full flex-col items-center justify-start pt-0">
                  {!above ? (
                    <>
                      <span className="h-[18px] w-px bg-white" aria-hidden="true" />
                      <div className="mb-3">
                        <IconBubble kind={step.icon} />
                      </div>
                      <StepCopy title={step.title} body={step.body} />
                    </>
                  ) : null}
                </div>
              </li>
            )
          })}
        </ol>
      </div>

      {/* Mobile stacked */}
      <ol className="relative sm:hidden">
        <span
          className="pointer-events-none absolute bottom-4 left-[22px] top-4 w-px bg-white/75"
          aria-hidden="true"
        />
        {steps.map((step) => (
          <li key={step.title} className="relative flex gap-4 py-3.5">
            <span
              className="relative z-[1] flex h-[44px] w-[44px] shrink-0 items-center justify-center rounded-full border border-white bg-black text-white"
              aria-hidden="true"
            >
              <span className="origin-center scale-[0.82]">
                <PipelineIcon kind={step.icon} />
              </span>
            </span>
            <div className="min-w-0 pt-1.5">
              <p className="text-[14px] font-semibold leading-tight text-white">{step.title}</p>
              <p className="mt-1 text-[12px] font-normal leading-[1.45] text-white/70">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}
