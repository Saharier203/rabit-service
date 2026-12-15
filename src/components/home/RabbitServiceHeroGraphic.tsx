interface RabbitServiceHeroGraphicProps {
  className?: string;
  hoursLabel?: string;
}

export function RabbitServiceHeroGraphic({
  className = "",
  hoursLabel = "২ ঘণ্টা",
}: RabbitServiceHeroGraphicProps) {
  return (
    <div
      className={`relative aspect-[420/275] w-full max-w-[420px] select-none overflow-visible ${className}`}
    >
      <style>{`
        /* Entrance only: on every page load the truck rolls in from the
           left toward the house, settles with a tiny overshoot, then parks. */
        @keyframes rabbitTruckArrive {
          0% {
            transform: translateX(-64px);
            opacity: 0;
          }
          12% {
            opacity: 1;
          }
          70% {
            transform: translateX(3px);
          }
          85% {
            transform: translateX(-1px);
          }
          100% {
            transform: translateX(0px);
            opacity: 1;
          }
        }
        .rabbit-truck-animate {
          animation: rabbitTruckArrive 1.8s cubic-bezier(0.22, 1, 0.36, 1) 0.25s backwards;
          transform-box: fill-box;
        }
        @media (prefers-reduced-motion: reduce) {
          .rabbit-truck-animate { animation: none; }
        }
      `}</style>

      <svg
        viewBox="0 0 420 275"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full overflow-visible"
        role="img"
        aria-label="Rabbit Service 2 Hour Delivery Illustration"
      >
        {/* Ground Shadow Line */}
        <line
          x1="34"
          y1="238"
          x2="386"
          y2="238"
          stroke="#C4B5FD"
          strokeWidth="6.5"
          strokeLinecap="round"
        />

        {/* ==================== HOUSE ==================== */}
        <g id="house">
          {/* House Main Body (White fill with Dark Teal outline) */}
          <path
            d="M119 102 L198 37 L277 102 V226 H119 V102 Z"
            fill="#FFFFFF"
            stroke="var(--bg-dark)"
            strokeWidth="6"
            strokeLinejoin="round"
          />

          {/* Roof (badge violet with rounded caps) */}
          <path
            d="M103 111 L198 32 L293 111"
            stroke="var(--accent-badge)"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Window (Light icy-blue background + dark teal crossbars) */}
          <g id="window">
            <rect x="145" y="124" width="42" height="42" rx="4" fill="var(--bg-tint)" />
            <line x1="166" y1="124" x2="166" y2="166" stroke="var(--bg-dark)" strokeWidth="3.2" />
            <line x1="145" y1="145" x2="187" y2="145" stroke="var(--bg-dark)" strokeWidth="3.2" />
          </g>

          {/* Door (Dark Teal with rounded top corners & white doorknob) */}
          <g id="door">
            <path
              d="M212 153 C212 149.134 215.134 146 219 146 H245 C248.866 146 252 149.134 252 153 V226 H212 V153 Z"
              fill="var(--bg-dark)"
            />
            <circle cx="239" cy="189" r="3.2" fill="#FFFFFF" />
          </g>
        </g>

        {/* ==================== CLOCK & LABEL ==================== */}
        <g id="clock-badge">
          {/* Clock Outer Circle */}
          <circle cx="336" cy="88" r="34" fill="#FFFFFF" stroke="var(--bg-dark)" strokeWidth="7.5" />

          {/* Clock Hands (Orange) */}
          <path
            d="M336 67 V88 L351 98"
            stroke="var(--accent-cta)"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Bengali Text: ২ ঘণ্টা */}
          <text
            x="336"
            y="148"
            textAnchor="middle"
            fill="var(--bg-dark)"
            fontSize="18.5"
            fontWeight="700"
            fontFamily="'Hind Siliguri', 'Noto Sans Bengali', sans-serif"
          >
            {hoursLabel}
          </text>
        </g>

        {/* ==================== MOVING TRUCK ==================== */}
        <g id="rabbit-truck" className="rabbit-truck-animate">
          {/* Cabin Outer Frame (Dark Teal) */}
          <path d="M107 154 H136 C149 154 158 164 163 189 H107 V154 Z" fill="var(--bg-dark)" />

          {/* Cabin Window (Light Blue) */}
          <path d="M113 160 H134 C143 160 150 167 154 184 H113 V160 Z" fill="var(--bg-tint)" />

          {/* Truck Orange Body (Rounded top-left & slanted front hood) */}
          <path
            d="M28 205 C28 194 36 188 47 188 H164 C176 188 184 195 184 206 V232 C184 235 182 237 179 237 H33 C30 237 28 235 28 232 V205 Z"
            fill="var(--accent-cta)"
          />

          {/* Brand Text inside Truck */}
          <text
            x="47"
            y="216"
            fill="#FFFFFF"
            fontSize="14.5"
            fontWeight="700"
            fontFamily="Inter, system-ui, -apple-system, sans-serif"
            letterSpacing="-0.2px"
          >
            Rabbit Service
          </text>

          {/* Rear Wheel */}
          <g id="wheel-rear">
            <circle cx="60" cy="236" r="17" fill="var(--text-main)" />
            <circle cx="60" cy="236" r="6" fill="#FFFFFF" />
          </g>

          {/* Front Wheel */}
          <g id="wheel-front">
            <circle cx="158" cy="236" r="17" fill="var(--text-main)" />
            <circle cx="158" cy="236" r="6" fill="#FFFFFF" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default RabbitServiceHeroGraphic;
