const accent = '#F0924C'
const peach = '#FFF3E0'

type Bubble = { text: string }

type EmpathyPersona = {
  name: string
  pronoun: 'she' | 'he'
  initials: string
  think: Bubble[]
  feel: Bubble[]
  say: Bubble[]
  do: Bubble[]
}

const personas: EmpathyPersona[] = [
  {
    name: 'Sara',
    pronoun: 'she',
    initials: 'SA',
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
    initials: 'AH',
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
            className="flex h-[148px] w-[148px] items-center justify-center rounded-full text-[38px] font-semibold text-white"
            style={{ background: accent, boxShadow: `0 0 0 6px ${peach}` }}
            aria-label={persona.name}
          >
            {persona.initials}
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
            className="flex h-[120px] w-[120px] items-center justify-center rounded-full text-[32px] font-semibold text-white"
            style={{ background: accent, boxShadow: `0 0 0 5px ${peach}` }}
            aria-label={persona.name}
          >
            {persona.initials}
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
