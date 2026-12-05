import type { ReactElement } from 'react'

const accent = '#F0924C'
const peach = '#FFF3E0'

type Bubble = { text: string }

type EmpathyPersona = {
  name: string
  pronoun: 'she' | 'he'
  Portrait: (props: { size?: number; className?: string }) => ReactElement
  think: Bubble[]
  feel: Bubble[]
  say: Bubble[]
  do: Bubble[]
}

/** Illustrated Sara portrait — auburn hair, yellow top, orange circle. */
export function SaraPortrait({ size = 148, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      className={className}
      aria-hidden="true"
    >
      <circle cx="80" cy="80" r="80" fill={accent} />
      {/* shoulders / top */}
      <ellipse cx="80" cy="148" rx="54" ry="28" fill="#F5C518" />
      <path d="M42 138c8-14 22-22 38-22s30 8 38 22" fill="#F5C518" />
      {/* flower pin */}
      <circle cx="108" cy="132" r="5" fill="#F8B4C4" />
      <circle cx="108" cy="132" r="2" fill="#fff" />
      {/* neck */}
      <rect x="70" y="98" width="20" height="22" rx="8" fill="#F3C7AE" />
      {/* head */}
      <ellipse cx="80" cy="72" rx="34" ry="40" fill="#F3C7AE" />
      {/* ears */}
      <ellipse cx="46" cy="74" rx="7" ry="9" fill="#E8B39A" />
      <ellipse cx="114" cy="74" rx="7" ry="9" fill="#E8B39A" />
      {/* hair back / ponytail */}
      <path
        d="M52 48c4-22 22-34 40-32 16 2 28 14 30 32 1 10-2 18-8 24-2-16-12-26-26-28-16-2-30 8-34 24-4-6-5-12-2-20Z"
        fill="#A84B3A"
      />
      <path
        d="M108 70c8 4 14 18 12 34-1 10-6 18-14 22-2-14 0-28 2-40Z"
        fill="#8E3D30"
      />
      {/* bangs */}
      <path
        d="M48 68c2-24 18-38 36-38s32 12 36 34c-8-10-20-16-36-14-12 1-24 8-36 18Z"
        fill="#B55442"
      />
      {/* face */}
      <ellipse cx="68" cy="74" rx="3.2" ry="4.2" fill="#2A1A14" />
      <ellipse cx="92" cy="74" rx="3.2" ry="4.2" fill="#2A1A14" />
      <ellipse cx="80" cy="84" rx="4" ry="3" fill="#E0A890" />
      <path d="M74 94c3 3 9 3 12 0" stroke="#2A1A14" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  )
}

/** Illustrated Ahmed portrait — dark skin, teal collar, red shirt. */
export function AhmedPortrait({ size = 148, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 160 160"
      className={className}
      aria-hidden="true"
    >
      <circle cx="80" cy="80" r="80" fill={accent} />
      {/* shirt */}
      <ellipse cx="80" cy="150" rx="56" ry="30" fill="#D64545" />
      <path d="M38 138c10-18 26-28 42-28s32 10 42 28" fill="#D64545" />
      {/* collar */}
      <path d="M58 118c8 10 16 14 22 14s14-4 22-14c-8 4-14 6-22 6s-14-2-22-6Z" fill="#2FA4A0" />
      <path d="M58 118c6-2 14-4 22-4s16 2 22 4l-8 10c-4 3-10 4-14 4s-10-1-14-4l-8-10Z" fill="#3BB5B1" />
      {/* neck */}
      <rect x="68" y="100" width="24" height="22" rx="10" fill="#6B3F2A" />
      {/* head */}
      <ellipse cx="80" cy="70" rx="32" ry="38" fill="#6B3F2A" />
      {/* ears */}
      <ellipse cx="48" cy="72" rx="7" ry="9" fill="#5A3422" />
      <ellipse cx="112" cy="72" rx="7" ry="9" fill="#5A3422" />
      {/* hair / flat top */}
      <path
        d="M50 58c2-22 16-34 30-34s28 12 30 34c-6-8-16-12-30-12s-24 4-30 12Z"
        fill="#1A1210"
      />
      <ellipse cx="80" cy="42" rx="28" ry="12" fill="#1A1210" />
      {/* brows */}
      <path d="M58 60c6-4 14-4 18 0" stroke="#1A1210" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      <path d="M84 60c6-4 14-4 18 0" stroke="#1A1210" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      {/* eyes */}
      <ellipse cx="68" cy="72" rx="3" ry="4" fill="#1A1210" />
      <ellipse cx="92" cy="72" rx="3" ry="4" fill="#1A1210" />
      {/* nose */}
      <ellipse cx="80" cy="82" rx="3.5" ry="4.5" fill="#5A3422" />
      {/* mouth */}
      <path d="M74 92c3.5 3.5 8.5 3.5 12 0" stroke="#1A1210" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    </svg>
  )
}

const personas: EmpathyPersona[] = [
  {
    name: 'Sara',
    pronoun: 'she',
    Portrait: SaraPortrait,
    think: [
      { text: 'Thinks about delivering top-notch service and ensuring customer satisfaction.' },
      { text: 'Considers ways to streamline workshop operations for better efficiency.' },
    ],
    feel: [
      { text: 'Feels motivated by the opportunity to continuously improve her skills and advance her career.' },
      { text: 'Feels empathetic towards customers’ concerns and strives to address them promptly and effectively.' },
    ],
    say: [
      { text: 'Offers explanations or recommendations to customers regarding repair options or necessary parts.' },
      { text: 'Provides instructions or guidance to colleagues during repair tasks.' },
    ],
    do: [
      { text: 'Takes proactive steps to streamline workflow processes and improve efficiency in the workshop.' },
      { text: 'Actively manages inventory and ensures that necessary spare parts are available for repair orders.' },
    ],
  },
  {
    name: 'Ahmed',
    pronoun: 'he',
    Portrait: AhmedPortrait,
    think: [
      {
        text: 'Considers the reputation and reliability of different auto repair shops when seeking maintenance and repair services.',
      },
      {
        text: 'Weighs the costs and benefits of various service options, considering factors such as quality, convenience, and transparency.',
      },
    ],
    feel: [
      { text: 'Feels a strong attachment to his sports car and takes pride in its appearance and performance.' },
      {
        text: 'Feels reassured and satisfied when he receives transparent communication and high-quality service from auto repair professionals.',
      },
    ],
    say: [
      {
        text: 'Expresses concerns or frustrations when encountering delays or difficulties in sourcing specific parts for repairs.',
      },
      {
        text: 'Shares his positive experiences with reliable and trustworthy auto repair shops with friends and fellow car enthusiasts.',
      },
    ],
    do: [
      {
        text: 'Takes proactive steps to schedule regular maintenance and address any issues promptly to ensure his car remains in top condition.',
      },
      {
        text: 'Evaluates different auto repair shops and service providers, seeking those with a strong reputation for quality and reliability.',
      },
    ],
  },
]

function BubbleStack({ items, align = 'start' }: { items: Bubble[]; align?: 'start' | 'end' | 'center' }) {
  const alignCls =
    align === 'end' ? 'items-end' : align === 'center' ? 'items-center' : 'items-start'
  return (
    <div className={`flex w-full flex-col gap-2 ${alignCls}`}>
      {items.map((item, i) => (
        <p
          key={item.text}
          className={`max-w-[300px] rounded-[10px] px-3.5 py-2.5 text-[12px] font-medium leading-[1.45] text-white sm:text-[13px] ${
            i === 1 && align !== 'center' ? (align === 'end' ? 'mr-3' : 'ml-3') : ''
          }`}
          style={{ background: accent }}
        >
          {item.text}
        </p>
      ))}
    </div>
  )
}

function QuadrantLabel({
  pronoun,
  word,
  className = '',
}: {
  pronoun: 'she' | 'he'
  word: string
  className?: string
}) {
  return (
    <p className={`text-[14px] font-medium leading-tight sm:text-[15px] ${className}`}>
      What does {pronoun}{' '}
      <span className="text-[18px] font-semibold sm:text-[20px]" style={{ color: accent }}>
        {word}?
      </span>
    </p>
  )
}

function EmpathyDiagram({ persona }: { persona: EmpathyPersona }) {
  const Portrait = persona.Portrait
  return (
    <article className="mx-auto w-full max-w-[960px]">
      {/* Desktop: 3×3 cross */}
      <div className="hidden md:grid md:grid-cols-[1fr_160px_1fr] md:grid-rows-[auto_160px_auto] md:gap-x-6 md:gap-y-5">
        {/* Think */}
        <div className="col-start-2 row-start-1 flex flex-col items-center gap-3">
          <QuadrantLabel pronoun={persona.pronoun} word="Think" className="text-center" />
          <BubbleStack items={persona.think} align="center" />
        </div>

        {/* Do */}
        <div className="col-start-1 row-start-2 flex flex-col items-start justify-center gap-3">
          <QuadrantLabel pronoun={persona.pronoun} word="Do" />
          <BubbleStack items={persona.do} />
        </div>

        {/* Avatar */}
        <div className="col-start-2 row-start-2 flex items-center justify-center">
          <div
            className="overflow-hidden rounded-full"
            style={{ boxShadow: `0 0 0 6px ${peach}` }}
            aria-label={persona.name}
          >
            <Portrait size={148} />
          </div>
        </div>

        {/* Feel */}
        <div className="col-start-3 row-start-2 flex flex-col items-end justify-center gap-3 text-right">
          <QuadrantLabel pronoun={persona.pronoun} word="Feels" className="text-right" />
          <BubbleStack items={persona.feel} align="end" />
        </div>

        {/* Says */}
        <div className="col-start-2 row-start-3 flex flex-col items-center gap-3">
          <QuadrantLabel pronoun={persona.pronoun} word="Says" className="text-center" />
          <BubbleStack items={persona.say} align="center" />
        </div>
      </div>

      {/* Mobile stacked */}
      <div className="space-y-8 md:hidden">
        <div className="flex justify-center">
          <div
            className="overflow-hidden rounded-full"
            style={{ boxShadow: `0 0 0 5px ${peach}` }}
            aria-label={persona.name}
          >
            <Portrait size={120} />
          </div>
        </div>
        {(
          [
            ['Think', persona.think],
            ['Do', persona.do],
            ['Feels', persona.feel],
            ['Says', persona.say],
          ] as const
        ).map(([word, items]) => (
          <div key={word}>
            <QuadrantLabel pronoun={persona.pronoun} word={word} />
            <div className="mt-3">
              <BubbleStack items={items} />
            </div>
          </div>
        ))}
      </div>
    </article>
  )
}

export function PosEmpathyMaps() {
  return (
    <section className="mx-auto max-w-[1000px] px-5 py-14 sm:px-8">
      <h2 className="text-center text-[32px] font-light tracking-[-0.02em] sm:text-[44px]">
        Empathy{' '}
        <span className="relative inline-block px-1 font-normal" style={{ color: accent }}>
          <span
            className="absolute inset-x-0 bottom-[0.08em] h-[0.34em] rounded-[3px]"
            style={{ background: peach }}
            aria-hidden="true"
          />
          <span className="relative">Map</span>
        </span>
      </h2>
      <p className="mt-3 text-center text-[15px] font-medium" style={{ color: accent }}>
        Empathy Map
      </p>
      <p
        className="mx-auto mt-4 max-w-[720px] text-center text-[15px] font-light leading-[1.7]"
        style={{ color: '#555555' }}
      >
        By creating empathy maps for individuals like Sara and Ahmed, we delve into their thoughts,
        feelings, and actions, gaining valuable insights into their needs and frustrations. This
        deeper understanding allows us to tailor our offerings to better meet their preferences and
        enhance their overall experiences.
      </p>

      <div className="mt-14 space-y-20">
        {personas.map((persona) => (
          <EmpathyDiagram key={persona.name} persona={persona} />
        ))}
      </div>
    </section>
  )
}
