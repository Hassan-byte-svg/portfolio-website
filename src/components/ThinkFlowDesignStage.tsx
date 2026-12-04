/**
 * ThinkFlow mid-case-study block — ported from Downloads/case-study.html.
 * Fixed 1050×3200 design canvas, scaled to container width (same technique as the HTML).
 */

const W = 1050
const H = 3200

function VsGlyph() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
      <path
        d="M29 4 L33 6 V34 L29 36 L11 21 L5 26 L2 24 V16 L5 14 L11 19 Z M29 12 L18 20.5 L29 29 Z"
        fill="#1f6fd0"
      />
    </svg>
  )
}

function FigmaGlyph() {
  return (
    <svg width="32" height="44" viewBox="0 0 32 44" aria-hidden="true">
      <circle cx="21" cy="22" r="8" fill="#1abcfe" />
      <path d="M8 0h8v16H8a8 8 0 010-16z" fill="#f24e1e" />
      <path d="M16 0h8a8 8 0 010 16h-8z" fill="#ff7262" />
      <path d="M8 16h8v16H8a8 8 0 010-16z" fill="#a259ff" />
      <path d="M8 32h8v4a8 8 0 11-8-8z" fill="#0acf83" />
    </svg>
  )
}

function ToolCard({
  left,
  top,
  title,
  badge,
  badgeClass,
  sub,
  live,
  tags,
  icon,
}: {
  left: number
  top: number
  title: string
  badge?: string
  badgeClass?: string
  sub?: string
  live?: string
  tags?: Array<{ label: string; className: string; left: number; top: number }>
  icon: 'vs' | 'figma'
}) {
  return (
    <div
      className="absolute rounded-[26px] border border-[#eee] bg-white"
      style={{ left, top, width: 410, height: 222 }}
    >
      {badge ? (
        <span
          className={`absolute right-[22px] top-[36px] h-7 rounded-full px-3 text-[13px] leading-7 ${badgeClass}`}
        >
          {badge}
        </span>
      ) : null}
      <div
        className="absolute left-[25px] top-[34px] grid h-[92px] w-[92px] place-items-center rounded-full"
        style={{ background: '#e4f0fb' }}
      >
        {icon === 'vs' ? <VsGlyph /> : <FigmaGlyph />}
      </div>
      <h5 className="absolute left-[28px] top-[136px] text-[18px] font-semibold text-[#111]">{title}</h5>
      {sub ? (
        <span className="absolute left-[28px] top-[162px] whitespace-nowrap text-[13px] text-[#999]">
          {sub}
        </span>
      ) : null}
      {live ? (
        <span className="absolute left-[190px] top-[161px] whitespace-nowrap text-[13px] font-medium text-[#1fb15c]">
          {live}
        </span>
      ) : null}
      {tags?.map((t) => (
        <span
          key={`${t.label}-${t.left}`}
          className={`absolute h-7 rounded-full px-3 text-[13px] leading-7 ${t.className}`}
          style={{ left: t.left, top: t.top }}
        >
          {t.label}
        </span>
      ))}
    </div>
  )
}

export function ThinkFlowDesignStage() {
  return (
    <div
      className="relative mx-auto w-full max-w-[1050px] overflow-hidden"
      style={{ containerType: 'inline-size', aspectRatio: `${W} / ${H}` }}
    >
      <div
        className="absolute left-0 top-0 origin-top-left bg-white text-[#111]"
        style={{
          width: W,
          height: H,
          transform: `scale(calc(100cqw / ${W}))`,
          fontFamily: 'inherit',
        }}
      >
        {/* ---------- Problem ---------- */}
        <div
          className="absolute rounded-[4px]"
          style={{ left: 55, top: 60, width: 470, height: 308, background: '#f8f8f8' }}
        >
          <h2
            className="absolute left-5 top-6 text-[28px] font-normal tracking-[-0.02em]"
            style={{ color: '#111' }}
          >
            Problem
          </h2>
          <span
            className="absolute right-5 top-[26px] h-7 w-[23px] rounded-[3px]"
            style={{ background: '#f2000a' }}
            aria-hidden="true"
          />
          <ul className="absolute left-[22px] right-[30px] top-[94px] list-none">
            {[
              <>Users frequently switch between multiple<br />applications and projects.</>,
              <>Important information scattered across different<br />tools.</>,
              <>Constant context switching reduces focus and<br />productivity.</>,
            ].map((line, i) => (
              <li
                key={i}
                className="relative whitespace-nowrap py-0 pl-[17px] text-[15px] font-normal tracking-[-0.01em]"
                style={{ color: '#8e8e8e', lineHeight: '30px' }}
              >
                <span className="absolute left-0" aria-hidden="true">
                  -
                </span>
                {line}
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Solution ---------- */}
        <div
          className="absolute rounded-[4px]"
          style={{ left: 545, top: 215, width: 470, height: 307, background: '#f8f8f8' }}
        >
          <h2
            className="absolute left-5 top-6 text-[28px] font-normal tracking-[-0.02em]"
            style={{ color: '#111' }}
          >
            Solution
          </h2>
          <span
            className="absolute right-5 top-[26px] h-7 w-[23px] rounded-[3px]"
            style={{ background: '#6fbf9c' }}
            aria-hidden="true"
          />
          <ul className="absolute left-[38px] right-[30px] top-[99px] list-none">
            {[
              'Created dedicated workspaces for different projects.',
              <>Designed quick switching between workflows and<br />tools.</>,
              <>Centralized access to tools, resources, and<br />applications.</>,
            ].map((line, i) => (
              <li
                key={i}
                className="relative whitespace-nowrap py-0 pl-[17px] text-[15px] font-normal tracking-[-0.01em]"
                style={{ color: '#8e8e8e', lineHeight: '30px' }}
              >
                <span className="absolute left-0" aria-hidden="true">
                  -
                </span>
                {line}
              </li>
            ))}
          </ul>
        </div>

        {/* ---------- Laptop photo plate ---------- */}
        <div
          className="case-study-screen absolute overflow-hidden"
          style={{
            left: 55,
            top: 628,
            width: 960,
            height: 719,
            background:
              'linear-gradient(172deg,transparent 0 12%,rgba(150,150,140,.18) 12.3%,transparent 12.8%), linear-gradient(8deg,transparent 0 62%,rgba(150,150,140,.18) 62.3%,transparent 62.8%), linear-gradient(#f0f0eb,#ecece7)',
          }}
        >
          <div
            className="absolute"
            style={{
              left: 520,
              top: 0,
              width: 30,
              height: 100,
              background: 'linear-gradient(90deg,transparent,rgba(120,120,110,.18),transparent)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute rounded-t-2xl"
            style={{ left: 125, top: 97, width: 710, height: 470, background: '#050505' }}
            aria-hidden="true"
          />
          <div
            className="absolute overflow-hidden bg-white"
            style={{ left: 135, top: 117, width: 690, height: 450 }}
          >
            <div className="absolute left-0 top-0 h-full w-[128px] border-r border-[#eee]">
              <i
                className="absolute top-2.5 h-[5px] w-[5px] rounded-full"
                style={{ left: 10, background: '#ff5f57' }}
              />
              <i
                className="absolute top-2.5 h-[5px] w-[5px] rounded-full"
                style={{ left: 18, background: '#febc2e' }}
              />
              <i
                className="absolute top-2.5 h-[5px] w-[5px] rounded-full"
                style={{ left: 26, background: '#28c840' }}
              />
              <span className="absolute left-2.5 top-[33px] whitespace-nowrap text-[7px] text-[#999]">
                Workspace
              </span>
              <span className="absolute left-3.5 top-[60px] whitespace-nowrap text-[7px] text-[#999]">
                Product Design &nbsp;&gt;
              </span>
            </div>
            <span
              className="absolute whitespace-nowrap text-[6px] tracking-[6px] text-[#bbb]"
              style={{ left: 548, top: 8 }}
            >
              ▪ ▪ ▪ ▪ ▪
            </span>
            <svg
              className="absolute"
              style={{ left: 380, top: 162 }}
              width="34"
              height="34"
              viewBox="0 0 34 34"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="17" cy="17" r="12" stroke="#3aa6a0" strokeWidth="3" strokeDasharray="40 8" />
              <circle
                cx="17"
                cy="17"
                r="12"
                stroke="#9fd8c0"
                strokeWidth="3"
                strokeDasharray="6 70"
                strokeDashoffset={-44}
              />
            </svg>
            <span
              className="absolute w-full whitespace-nowrap text-center text-[9px] font-semibold"
              style={{ left: 0, top: 204, paddingLeft: 128 }}
            >
              Welcome to ThinkFlow
            </span>
            <span
              className="absolute w-full whitespace-nowrap text-center text-[6px] text-[#999]"
              style={{ left: 0, top: 222, paddingLeft: 128 }}
            >
              Create a new workspace to start organizing your tools and projects
            </span>
            <span
              className="absolute text-center text-[5.5px] leading-[12px] text-white"
              style={{
                left: 355,
                top: 240,
                width: 83,
                height: 12,
                borderRadius: 3,
                background: '#8fcfb0',
              }}
            >
              Create Workspace
            </span>
            <span
              className="absolute w-full whitespace-nowrap text-center text-[5.5px] text-[#aaa]"
              style={{ left: 0, top: 263, paddingLeft: 128 }}
            >
              Join existing workspace &gt;
            </span>
          </div>
          <div
            className="absolute"
            style={{
              left: 0,
              top: 567,
              width: 960,
              height: 80,
              background:
                'linear-gradient(#4a4a4a 0,#2a2a2a 25%,#1d1d1d 55%,#3a3a3a 72%,#8d8d8a 82%,#bdbdb8 100%)',
              borderRadius: '0 0 6px 6px',
              clipPath: 'polygon(5% 0,95% 0,100% 100%,0 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute rounded-b-lg"
            style={{ left: 425, top: 567, width: 110, height: 7, background: '#555' }}
            aria-hidden="true"
          />
          <div
            className="absolute"
            style={{
              left: 0,
              top: 647,
              width: 960,
              height: 72,
              background: 'linear-gradient(#cfcfca,#e9e9e5 40%,#efefea)',
            }}
            aria-hidden="true"
          />
        </div>

        {/* ---------- Mint angled workspace ---------- */}
        <div
          className="case-study-screen absolute overflow-hidden"
          style={{ left: 55, top: 1457, width: 960, height: 1416, background: '#dfece5' }}
        >
          <div
            className="absolute bg-white"
            style={{
              left: 265,
              top: 277,
              width: 1100,
              height: 1081,
              borderRadius: '0 0 0 40px',
              transformOrigin: '0 100%',
              transform: 'rotate(-15deg)',
              boxShadow: '0 20px 60px rgba(40,90,70,.06)',
            }}
          >
            <i
              className="absolute top-7 h-3.5 w-3.5 rounded-full"
              style={{ left: 17, background: '#ff4d4d' }}
            />
            <i
              className="absolute top-7 h-3.5 w-3.5 rounded-full"
              style={{ left: 41, background: '#ffb81c' }}
            />
            <i
              className="absolute top-7 h-3.5 w-3.5 rounded-full"
              style={{ left: 65, background: '#1fc15a' }}
            />
            <div className="absolute top-0 h-full w-px bg-[#efefef]" style={{ left: 305 }} />

            <span className="absolute whitespace-nowrap text-[23px] text-[#7b7b84]" style={{ left: 17, top: 78 }}>
              Workspace
            </span>

            <div
              className="absolute rounded-[14px]"
              style={{ left: 12, top: 124, width: 292, height: 52, background: '#f2f2f7' }}
            />
            <i
              className="absolute h-[9px] w-[9px] rounded-full"
              style={{ left: 33, top: 145, background: '#2a8a6c' }}
            />
            <i
              className="absolute rounded-[5px] border-2 border-[#555]"
              style={{ left: 58, top: 141, width: 18, height: 18 }}
            />
            <span
              className="absolute whitespace-nowrap text-[20px] font-semibold text-[#111]"
              style={{ left: 94, top: 141 }}
            >
              Product Design
            </span>

            <i
              className="absolute h-[9px] w-[9px] rounded-full"
              style={{ left: 33, top: 215, background: '#0e5f6a' }}
            />
            <i
              className="absolute rounded-[5px] border-2 border-[#b8b8c0]"
              style={{ left: 58, top: 211, width: 18, height: 18 }}
            />
            <span className="absolute whitespace-nowrap text-[20px] font-normal text-[#8a8a92]" style={{ left: 94, top: 211 }}>
              Frontend
            </span>

            <i
              className="absolute h-[9px] w-[9px] rounded-full"
              style={{ left: 33, top: 273, background: '#1f7a62' }}
            />
            <i
              className="absolute rounded-[5px] border-2 border-[#b8b8c0]"
              style={{ left: 58, top: 269, width: 18, height: 18 }}
            />
            <span className="absolute whitespace-nowrap text-[20px] font-normal text-[#8a8a92]" style={{ left: 94, top: 269 }}>
              Research
            </span>

            <i
              className="absolute h-[9px] w-[9px] rounded-full"
              style={{ left: 33, top: 331, background: '#f2c200' }}
            />
            <i
              className="absolute rounded-[5px] border-2 border-[#b8b8c0]"
              style={{ left: 58, top: 327, width: 18, height: 18 }}
            />
            <span className="absolute whitespace-nowrap text-[20px] font-normal text-[#8a8a92]" style={{ left: 94, top: 327 }}>
              Marketing
            </span>

            <span className="absolute whitespace-nowrap text-[21px] text-[#777]" style={{ left: 31, top: 972 }}>
              Create Workspace
            </span>
            <span
              className="absolute whitespace-nowrap text-[30px] font-extralight text-[#777]"
              style={{ left: 252, top: 970 }}
            >
              +
            </span>

            <span
              className="absolute whitespace-nowrap text-[27px] font-semibold tracking-[-0.02em]"
              style={{ left: 330, top: 105 }}
            >
              Product Design
            </span>
            <span
              className="absolute h-8 rounded-full px-4 text-[15px] leading-8"
              style={{ left: 342, top: 158, background: '#f0f0f4', color: '#444' }}
            >
              Apps
            </span>
            <span className="absolute h-8 rounded-full px-4 text-[15px] leading-8 text-[#999]" style={{ left: 442, top: 158 }}>
              Layout
            </span>
            <span className="absolute h-8 rounded-full px-4 text-[15px] leading-8 text-[#999]" style={{ left: 545, top: 158 }}>
              Settings
            </span>

            <span className="absolute whitespace-nowrap text-[13px] text-[#999]" style={{ left: 342, top: 222 }}>
              Filter
            </span>
            <span
              className="absolute h-8 rounded-full px-4 text-[15px] leading-8"
              style={{ left: 415, top: 215, background: '#f0f0f4', color: '#555' }}
            >
              Verified
            </span>
            <span className="absolute h-8 rounded-full px-4 text-[15px] leading-8 text-[#999]" style={{ left: 520, top: 215 }}>
              Running
            </span>
            <span className="absolute h-8 rounded-full px-4 text-[15px] leading-8 text-[#999]" style={{ left: 620, top: 215 }}>
              Excluded
            </span>

            <ToolCard
              left={341}
              top={272}
              title="Visual Studio"
              badge="Primary"
              badgeClass="bg-[#e2eefc] text-[#2b7de9]"
              sub="Development · Pipeline"
              live="● Recently Run"
              icon="vs"
              tags={[
                { label: 'Active Use', className: 'bg-[#fdeed8] text-[#e8920e]', left: 300, top: 158 },
                { label: 'Developer', className: 'bg-[#e2eefc] text-[#2b7de9]', left: 28, top: 190 },
                { label: 'Productive', className: 'bg-[#e0f6ea] text-[#1fa75a]', left: 132, top: 190 },
              ]}
            />
            <ToolCard
              left={341}
              top={534}
              title="Visual Studio"
              badge="Not used"
              badgeClass="bg-[#f0f0f4] text-[#888]"
              sub="Development · Pipeline"
              live="● Recently Run"
              icon="vs"
              tags={[
                { label: 'Active Use', className: 'bg-[#fdeed8] text-[#e8920e]', left: 300, top: 158 },
                { label: 'Developer', className: 'bg-[#e2eefc] text-[#2b7de9]', left: 28, top: 190 },
                { label: 'Productive', className: 'bg-[#e0f6ea] text-[#1fa75a]', left: 132, top: 190 },
              ]}
            />
            <ToolCard
              left={770}
              top={272}
              title="Figma"
              sub="Design Tool"
              icon="figma"
              tags={[{ label: 'Designer', className: 'bg-[#e2eefc] text-[#2b7de9]', left: 28, top: 190 }]}
            />
            <ToolCard left={770} top={534} title="Figma" icon="figma" />
          </div>
        </div>

        {/* ---------- Visual identity ---------- */}
        <p className="absolute text-[14px] font-normal text-[#222]" style={{ left: 55, top: 3033 }}>
          Visual Identity
        </p>
        <h2
          className="absolute whitespace-nowrap text-[34px] font-normal leading-[45px] tracking-[-0.025em]"
          style={{ left: 345, top: 3025, width: 640, color: '#8d9099' }}
        >
          Building a Cohesive Experience
          <br />
          Through <b className="font-medium text-[#0d0d0d]">Typography and Color</b>
        </h2>
        <p
          className="absolute whitespace-nowrap text-[14px] font-normal leading-[25px] text-[#555]"
          style={{ left: 345, top: 3132, width: 680 }}
        >
          A carefully crafted typography system and purposeful color palette work together
          <br />
          to establish visual hierarchy, enhance readability and strengthen brand identity.
        </p>
      </div>
    </div>
  )
}
