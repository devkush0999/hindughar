import React from "react";
export function Mark() {
  return (
    <svg width="38" height="42" viewBox="0 0 44 48" aria-hidden>
      <path
        d="M22 11V2l15 3-15 4"
        fill="#ed8b26"
        stroke="#df8013"
        strokeWidth="1.7"
      />
      <path
        d="M2 43V27Q13 24 22 10Q31 24 42 27V43H30V32L22 24 14 32V43Z"
        fill="#772343"
      />
      <path d="M22 29q-10 13 0 14q10-1 0-14" fill="#f39721" />
    </svg>
  );
}
const seq = (count: number) => Array.from({ length: count }, (_, i) => i);
function Spire({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={"translate(" + x + " " + y + ") scale(" + s + ")"}>
      <path d="M0 -126V-93" stroke="#722441" strokeWidth="1.6" />
      <path
        d="M0 -126q10 -6 17 -1t17 -1l-11 7 7 4q-11 3 -16 0t-14 1"
        fill="#de451e"
      />
      <path d="M-29 1Q-27-64 0-97Q27-64 29 1" fill="#aa402d" />
      <path d="M-25 0Q-20-70 0-97Q-8-53-7 0" fill="#ee9250" />
      {seq(13).map((i) => (
        <path
          key={i}
          d={
            "M-" + (7 + i * 1.7) + " " + (-83 + i * 6.4) + "h" + (14 + i * 3.4)
          }
          stroke="#70213a"
          strokeWidth="1"
          opacity=".72"
        />
      ))}
      <path
        d="M0-91L10 1H-11Z"
        fill="#f9ac55"
        stroke="#7f2834"
        strokeWidth="2"
      />
      {seq(8).map((i) => (
        <path
          key={i}
          d={"M-" + (2 + i * 0.82) + " " + (-70 + i * 9) + "h" + (4 + i * 1.64)}
          stroke="#9e4337"
          strokeWidth="2.6"
        />
      ))}
      <path d="M-11-87h22l-3-7h-16Z M-8-96h16l-8-9Z" fill="#74293b" />
      <circle cy="-102" r="3" fill="#ef962c" />
      <path d="M-32 0h64l7 8h-78Z" fill="#732037" />
      <rect x="-31" y="8" width="62" height="35" fill="#c66237" />
      {[-21, 0, 21].map((i) => (
        <path
          key={i}
          d={"M" + (i - 7) + " 43v-17q0-6 7-10 7 4 7 10v17"}
          fill="#6a2138"
        />
      ))}
      <path d="M-36 44h72" stroke="#772343" strokeWidth="5" />
    </g>
  );
}
export function Skyline({ variant = 0 }: { variant?: number }) {
  const uid = React.useId().replace(/[^a-z0-9]/gi, "");
  return (
    <svg
      className="sky"
      viewBox="0 0 400 220"
      preserveAspectRatio="xMidYMin slice"
      aria-hidden
    >
      <defs>
        <linearGradient id={uid + "s"} x2="0" y2="1">
          {(variant
            ? ["#8b4969", "#ee8672", "#ffd486"]
            : ["#ffad6b", "#ffd495", "#ffefb0"]
          ).map((c, i) => (
            <stop key={i} offset={i * 0.5} stopColor={c} />
          ))}
        </linearGradient>
        <linearGradient id={uid + "w"} x2="0" y2="1">
          <stop stopColor="#ec8757" />
          <stop offset="1" stopColor="#9d4552" />
        </linearGradient>
      </defs>
      <rect width="400" height="220" fill={"url(#" + uid + "s)"} />
      <circle cx="128" cy="95" r="41" fill="#fff2be" />
      {seq(12).map((i) => (
        <ellipse
          key={i}
          fill="#ffefc1"
          opacity=".4"
          cx={(i * 73) % 410}
          cy={22 + ((i * 29) % 100)}
          rx={15 + i * 2}
          ry="1.4"
        />
      ))}
      <g opacity=".33" fill="#cd6a4a">
        {seq(22).map((i) => (
          <path
            key={i}
            transform={
              "translate(" + i * 20 + " " + (119 + ((i * 37) % 34)) + ")"
            }
            d="M-10 55V0h4q1-14 7-18 5 5 6 18h6V55Z"
          />
        ))}
      </g>
      <path d="M0 143Q60 135 122 159L400 138V180H0Z" fill="#c06749" />
      <g fill="none" stroke="#61253a" strokeWidth="1.5">
        {seq(5).map((i) => (
          <path
            key={i}
            transform={
              "translate(" +
              (65 + ((i * 31) % 93)) +
              " " +
              (37 + ((i * 37) % 50)) +
              ") scale(" +
              (i % 2 ? 0.7 : 1) +
              ")"
            }
            d="M0 0q6-3 9 2q1-5 7-6"
          />
        ))}
      </g>
      <rect y="163" width="400" height="57" fill={"url(#" + uid + "w)"} />
      {seq(74).map((i) => (
        <rect
          key={i}
          x={(i * 67) % 400}
          y={164 + ((i * 17) % 56)}
          width={6 + (i % 14)}
          height="1.3"
          rx="1"
          fill="#ffc173"
          opacity=".6"
        />
      ))}
      {seq(15).map((i) => (
        <ellipse
          key={i}
          cx={125 + ((i * 17) % 35)}
          cy={165 + i * 4}
          rx={(i % 4) * 7 + 8}
          ry="1.2"
          fill="#ffdc81"
        />
      ))}
      <g transform={variant ? "translate(407 0) scale(-1 1)" : ""}>
        <Spire x={342} y={126} s={0.73} />
        <Spire x={216} y={130} s={0.56} />
        <Spire x={278} y={116} s={0.85} />
        <path d="M225 114h103l22 13H203Z" fill="#74233a" />
        <path d="M212 128h130v29H212Z" fill="#df7941" />
        {seq(9).map((i) => (
          <path
            key={i}
            transform={"translate(" + (215 + i * 14.4) + " 131)"}
            d="M0 27V8Q0 3 5 0Q10 3 10 8V27"
            fill="#7a2836"
          />
        ))}
        {seq(6).map((i) => (
          <rect
            key={i}
            x={185 - 7 * i}
            y={155 + 4 * i}
            width="250"
            height="4"
            fill={i % 2 ? "#7d293b" : "#b54f34"}
          />
        ))}
        <path d="M250 158h53l27 21H223Z" fill="#e6904c" />
        {seq(5).map((i) => (
          <path
            key={i}
            d={"M" + (247 - 5 * i) + " " + (161 + i * 4) + "h" + (60 + 10 * i)}
            stroke="#aa4137"
            strokeWidth="2"
          />
        ))}
      </g>
      <g fill="#612039">
        {seq(24).map((i) => (
          <circle
            key={i}
            cx={i % 2 ? 399 - i * 1.5 : i * 2}
            cy={124 + ((i * 19) % 33)}
            r={12 + (i % 14)}
          />
        ))}
        <path d="M23 182h77q-31 21-77 0M67 151v36h-2Z" />
        <path d="M62 154L32 179H62Z" fill="#f9aa54" />
      </g>
    </svg>
  );
}
export function Toran() {
  return (
    <svg width="100%" viewBox="0 0 340 80" aria-hidden>
      {seq(3).map((i) => (
        <g key={i} transform={"translate(" + i * 113 + " 0)"}>
          {seq(23).map((j) => (
            <circle
              key={j}
              cx={j * 5.15}
              cy={3 + Math.sin((Math.PI * j) / 22) * 28}
              r={4.8}
              fill={j % 3 ? "#f4a51c" : "#da5815"}
            />
          ))}
        </g>
      ))}
      {[15, 113, 226, 325].map((x, i) => (
        <g key={i} transform={"translate(" + x + " 0)"} fill="#b3711b">
          <path d="M0 0v44" stroke="#be7116" />
          <path d="M-10 60q5-2 5-9a5 5 0 0 1 10 0q0 7 5 9Z" />
          <circle r="2.4" cy="63" />
        </g>
      ))}
    </svg>
  );
}
