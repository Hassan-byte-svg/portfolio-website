/**
 * AI assistant robot mark — dual antennae, tip wiggle like the designed motion.
 */
export function AiAssistantBot({ className = '' }: { className?: string }) {
  return (
    <div
      className={`flex h-14 w-14 items-center justify-center rounded-full bg-[#d9d9d9] ${className}`}
      aria-hidden="true"
    >
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <g className="ai-bot-antenna">
          <path
            d="M11.2 8.2V4.2"
            stroke="#1a2744"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="11.2" cy="3.2" r="1.35" fill="#1a2744" />
          <path
            d="M16.8 8.2V4.2"
            stroke="#1a2744"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle cx="16.8" cy="3.2" r="1.35" fill="#1a2744" />
        </g>
        <rect
          x="7"
          y="8.5"
          width="14"
          height="12"
          rx="3.5"
          stroke="#1a2744"
          strokeWidth="2"
        />
        <circle cx="11.5" cy="14.2" r="1.4" fill="#1a2744" />
        <circle cx="16.5" cy="14.2" r="1.4" fill="#1a2744" />
        <path d="M7 13.5H4.5M23.5 13.5H21" stroke="#1a2744" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  )
}
