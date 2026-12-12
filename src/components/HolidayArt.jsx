import { motion, useReducedMotion } from "framer-motion";

export function Gift({ color = "#b63327" }) {
  return (
    <svg aria-hidden="true" width="36" height="38" viewBox="0 0 40 42">
      <g stroke="#805220" strokeWidth=".8" strokeLinejoin="round">
        <path fill={color} d="M4 15L20 12L36 15V36L20 40L4 36Z" />
        <path fill="#481607" opacity=".34" d="M20 19L36 15V36L20 40Z" />
        <path fill={color} d="M2 12L20 9L38 12V18L20 22L2 18Z" />
        <path fill="#efbf61" d="M9 14L14 15V38L9 37ZM26 15L31 14V37L26 38Z" />
        <path
          fill="none"
          stroke="#f6cd75"
          strokeWidth="3"
          d="M20 13C-5 11 13 -10 20 13C27 -10 45 11 20 13L11 16M20 13L29 16"
        />
        <path stroke="#ffdb89" d="M3 13L20 17L37 13M20 17V39" />
      </g>
    </svg>
  );
}

function Pine({ x, y, scale }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M0 5V116" stroke="#87552a" strokeWidth="4" />
      {Array.from({ length: 9 }, (_, i) => (
        <g
          key={i}
          transform={`translate(0 ${i * 10}) scale(${0.25 + i * 0.094} ${0.52 + i * 0.065})`}
        >
          {[-1, 1].map((side) => (
            <g key={side} transform={`scale(${side} 1)`}>
              <path
                fill="currentColor"
                d="M0 0Q14 19 53 26L43 27L48 31L30 27L34 32L17 26L21 32L0 26Z"
              />
              <path
                fill="none"
                stroke="var(--pine-light)"
                strokeWidth="1.4"
                d="M0 3Q20 23 51 26M7 12L10 21M16 17L23 25M27 20L33 26"
              />
              <path
                fill="none"
                stroke="#fff4d6"
                strokeWidth="1.3"
                d="M3 5Q13 16 35 21"
                opacity=".82"
              />
            </g>
          ))}
        </g>
      ))}
    </g>
  );
}

export default function HolidayArt() {
  const reduce = useReducedMotion();
  return (
    <div className="holiday-art" aria-hidden="true">
      <svg viewBox="0 0 260 178" width="100%" height="100%">
        <ellipse
          cx="130"
          cy="157"
          rx="113"
          ry="5"
          fill="#bc9646"
          opacity=".2"
        />
        <Pine x={58} y={69} scale={0.76} />
        <Pine x={202} y={72} scale={0.73} />
        <Pine x={130} y={32} scale={1.09} />
        <path
          fill="#f2c262"
          stroke="#aa741f"
          d="M130 2L133 16L142 12L137 19L149 21L134 24L139 32L130 26L121 32L126 24L111 21L124 19L118 12L127 16Z"
        />
        {[
          [27, 73],
          [81, 43],
          [178, 49],
          [232, 66],
          [97, 91],
          [164, 107],
        ].map(([x, y], i) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <motion.path
              d="M0 -7L1.6 -1.6L6 0L1.6 1.6L0 7L-1.6 1.6L-6 0L-1.6 -1.6Z"
              fill="#d09b41"
              animate={
                reduce ? {} : { opacity: [1, 0.35, 1], scale: [1, 0.76, 1] }
              }
              transition={{ delay: i * 0.17, duration: 1.9, repeat: Infinity }}
            />
          </g>
        ))}
      </svg>
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-center">
        <Gift color="#c69a42" />
        <Gift />
        <Gift color="#c69a42" />
      </div>
    </div>
  );
}
