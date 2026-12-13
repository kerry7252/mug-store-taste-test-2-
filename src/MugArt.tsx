import { useId } from "react";
import { colours, type Colour, type Mug } from "./catalogue";

function series(n: number, item: (i: number) => React.ReactNode) {
  return Array.from({ length: n }, (_, i) => <g key={i}>{item(i)}</g>);
}
export function Flower() {
  return (
    <g>
      {series(8, (i) => (
        <ellipse rx="19" ry="38" cy="-40" transform={`rotate(${45 * i})`} />
      ))}
      <circle r="15" fill="#fff6df" />
    </g>
  );
}
function Print({ id }: { id: string }) {
  switch (id) {
    case "cosmos":
      return (
        <>
          {[
            [236, 222, 1, 12],
            [91, 155, 0.78, 8],
            [385, 153, 0.8, 22],
            [104, 314, 0.83, 24],
            [363, 322, 0.85, 18],
            [214, 397, 0.96, 3],
          ].map(([x, y, s, a]) => (
            <g
              key={x}
              transform={`translate(${x} ${y}) scale(${s * (x === 236 ? 1 : 0.81)} ${s}) rotate(${a})`}
            >
              <Flower />
            </g>
          ))}
        </>
      );
    case "tide":
      return series(6, (i) => (
        <path
          d={`M40 ${130 + i * 45} q35 -34 70 0 t70 0 t70 0 t70 0 t70 0 t70 0`}
          stroke="currentColor"
          fill="none"
          strokeWidth="19"
        />
      ));
    case "check":
      return series(7, (i) => (
        <g transform={`translate(${i % 2 ? 38 : 84},${100 + 42 * i})`}>
          {series(4, (j) => (
            <rect x={j * 92} width="46" height="42" />
          ))}
        </g>
      ));
    case "grove":
      return series(5, (i) => (
        <g
          transform={`translate(${92 + 71 * i} ${360 + (i % 2) * 40}) rotate(${i % 2 ? 6 : -4})`}
        >
          <path
            d="M0 0Q-20 -120 0 -215"
            fill="none"
            stroke="currentColor"
            strokeWidth="4"
          />
          {series(7, (j) => (
            <ellipse
              cx={j % 2 ? 6 : -25}
              cy={-46 - j * 27}
              rx="12"
              ry="29"
              transform={`rotate(${j % 2 ? 36 : -36} ${j % 2 ? 6 : -25} ${-46 - j * 27})`}
            />
          ))}
        </g>
      ));
    case "sunroom":
      return (
        <g transform="translate(230 363)">
          <circle r="96" />
          {series(17, (i) => (
            <path
              d="M-5 -110L0 -236L9 -110Z"
              transform={`rotate(${i * 11 - 88})`}
            />
          ))}
        </g>
      );
    case "confetti":
      return series(30, (i) => (
        <circle
          cx={75 + (i % 6) * 60 + 12 * Math.sin(i)}
          cy={141 + Math.floor(i / 6) * 51 + 9 * Math.cos(i * 5)}
          r={10 + (i % 3) * 3}
        />
      ));
    case "ribbon":
      return [78, 113, 167, 231, 295, 349, 384].map((x, i) => (
        <rect
          key={x}
          x={x}
          width={34 - 6 * Math.abs(i - 3)}
          y="85"
          height="300"
        />
      ));
    default:
      return series(3, (i) => (
        <g transform={`translate(${112 + i * 120} ${i === 1 ? 259 : 177})`}>
          {series(6, (j) => (
            <circle
              r={12 + j * 13}
              stroke="currentColor"
              strokeWidth="5"
              fill="none"
            />
          ))}
        </g>
      ));
  }
}

// All product imagery goes through this component.
export function MugArt({
  mug,
  colour = mug.colours[0],
}: {
  mug: Mug;
  colour?: Colour;
}) {
  const key = useId();
  const ref = (id: string) => "url(#" + key + id + ")";
  const ink = colours[colour];
  const body =
    mug.shape === "round"
      ? "M70 93 C72 285 74 361 167 370 Q230 381 301 370 C392 359 392 272 394 93"
      : mug.shape === "straight"
        ? "M70 93 L77 328 Q77 351 101 357 Q231 385 363 357 Q387 351 387 328 L394 93"
        : "M70 93 L111 345 Q114 365 136 367 Q233 384 329 367 Q351 365 354 345 L394 93";
  const handle = "M373 157 C513 74 556 318 365 310";
  return (
    <svg
      viewBox="0 0 560 440"
      role="img"
      aria-label={mug.name + " mug in " + colour}
      className="block w-full"
    >
      <defs>
        <clipPath id={key + "cut"}>
          <path d={body} />
        </clipPath>
        <linearGradient id={key + "shade"} x2="1" y2="0">
          {[
            [0, 0.18],
            [0.07, 0.04],
            [0.3, 0],
            [0.62, 0.03],
            [0.92, 0.26],
            [1, 0.17],
          ].map(([x, o]) => (
            <stop key={x} offset={x} stopColor="#431d10" stopOpacity={o} />
          ))}
        </linearGradient>
        <linearGradient id={key + "inside"} x2=".25" y2="1">
          <stop stopColor="#927366" />
          <stop offset="1" stopColor="#efe2c9" />
        </linearGradient>
        <linearGradient id={key + "loop"} x2=".35" y2="1">
          <stop stopColor="#fff" stopOpacity=".28" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#2e1504" stopOpacity=".44" />
        </linearGradient>
        <radialGradient id={key + "shadow"}>
          <stop stopColor="#5b2815" stopOpacity=".38" />
          <stop offset="1" stopColor="#733819" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse fill={ref("shadow")} cx="302" cy="375" rx="248" ry="40" />
      <ellipse fill={ref("shadow")} cx="235" cy="370" rx="157" ry="18" />
      <g fill="none" strokeWidth="40">
        <path d={handle} stroke={ink} />
        <path d={handle} stroke={ref("loop")} />
      </g>
      <path d={body} fill="#fff8e6" />
      <g clipPath={ref("cut")} color={ink} fill={ink}>
        <Print id={mug.id} />
        <path d={body} fill={ref("shade")} />
        <path
          fill="white"
          opacity=".18"
          d="M95 94Q96 300 122 318Q110 224 119 90Z"
        />
      </g>
      <ellipse cx="232" cy="93" rx="162" ry="32" fill={ink} />
      <ellipse cx="232" cy="91" rx="156" ry="28" fill="#fff6e1" />
      <ellipse cx="232" cy="92" rx="150" ry="24" fill={ref("inside")} />
    </svg>
  );
}
