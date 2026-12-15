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
        @keyframes rabbitTruckDrive {
          0%, 100% {
            transform: translateX(0px);
          }
          50% {
            transform: translateX(50px);
          }
        }
        .rabbit-truck-animate {
          animation: rabbitTruckDrive 4s ease-in-out infinite;
          transform-box: fill-box;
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
          stroke="#C2C7C9"
          strokeWidth="6.5"
          strokeLinecap="round"
        />

        {/* ==================== HOUSE ==================== */}
        <g id="house">
          {/* House Main Body (White fill with Dark Teal outline) */}
          <path
            d="M119 102 L198 37 L277 102 V226 H119 V102 Z"
            fill="#FFFFFF"
            stroke="#164A58"
            strokeWidth="6"
            strokeLinejoin="round"
          />

          {/* Roof (Vibrant Orange with rounded caps) */}
          <path
            d="M103 111 L198 32 L293 111"
            stroke="#F4511E"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Window (Light icy-blue background + dark teal crossbars) */}
          <g id="window">
            <rect x="145" y="124" width="42" height="42" rx="4" fill="#DCECF2" />
            <line x1="166" y1="124" x2="166" y2="166" stroke="#164A58" strokeWidth="3.2" />
            <line x1="145" y1="145" x2="187" y2="145" stroke="#164A58" strokeWidth="3.2" />
          </g>

          {/* Door (Dark Teal with rounded top corners & white doorknob) */}
          <g id="door">
            <path
              d="M212 153 C212 149.134 215.134 146 219 146 H245 C248.866 146 252 149.134 252 153 V226 H212 V153 Z"
              fill="#164A58"
            />
            <circle cx="239" cy="189" r="3.2" fill="#FFFFFF" />
          </g>
        </g>

        {/* ==================== CLOCK & LABEL ==================== */}
        <g id="clock-badge">
          {/* Clock Outer Circle */}
          <circle cx="336" cy="88" r="34" fill="#FFFFFF" stroke="#164A58" strokeWidth="7.5" />

          {/* Clock Hands (Orange) */}
          <path
            d="M336 67 V88 L351 98"
            stroke="#F4511E"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Bengali Text: ২ ঘণ্টা */}
          <text
            x="336"
            y="148"
            textAnchor="middle"
            fill="#164A58"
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
          <path d="M107 154 H136 C149 154 158 164 163 189 H107 V154 Z" fill="#164A58" />

          {/* Cabin Window (Light Blue) */}
          <path d="M113 160 H134 C143 160 150 167 154 184 H113 V160 Z" fill="#DCECF2" />

          {/* Truck Orange Body (Rounded top-left & slanted front hood) */}
          <path
            d="M28 205 C28 194 36 188 47 188 H164 C176 188 184 195 184 206 V232 C184 235 182 237 179 237 H33 C30 237 28 235 28 232 V205 Z"
            fill="#F4511E"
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
            <circle cx="60" cy="236" r="17" fill="#18191B" />
            <circle cx="60" cy="236" r="6" fill="#FFFFFF" />
          </g>

          {/* Front Wheel */}
          <g id="wheel-front">
            <circle cx="158" cy="236" r="17" fill="#18191B" />
            <circle cx="158" cy="236" r="6" fill="#FFFFFF" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export default RabbitServiceHeroGraphic;
