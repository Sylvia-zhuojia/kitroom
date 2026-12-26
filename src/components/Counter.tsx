import { useState, useId } from "react";
import NumberFlow from "@number-flow/react";
import { TrendingUp } from "lucide-react";

export function Counter() {
  const [step, update] = useState(0);
  const id = useId();
  const total = [12840, 14126, 15807, 17852][step];
  const points = [
    [
      0, 9, 6, 16, 11, 19, 12, 15, 28, 21, 25, 18, 24, 34, 31, 42, 36, 44, 41,
      52,
    ],
    [
      3, 12, 5, 13, 15, 8, 12, 20, 16, 25, 20, 26, 31, 24, 35, 30, 38, 48, 41,
      52,
    ],
    [
      5, 2, 8, 16, 9, 13, 18, 16, 23, 32, 28, 34, 24, 26, 39, 32, 44, 38, 50,
      52,
    ],
    [
      0, 9, 14, 8, 9, 21, 15, 23, 20, 14, 23, 36, 27, 31, 37, 44, 35, 42, 49,
      52,
    ],
  ][step];
  const line = points.map((y, x) => x * 10 + "," + (60 - y)).join(" ");
  return (
    <button
      className="kr-counter"
      aria-label="更新数值和趋势"
      onClick={() => update((step + 1) % 4)}
    >
      <span>
        <NumberFlow value={total} locales="en-US" />
        <small>
          <TrendingUp size={15} />+{((total / 10000 - 1) * 100).toFixed(1)}%
        </small>
      </span>
      <svg viewBox="-4 0 198 75" aria-hidden="true">
        <defs>
          <linearGradient id={id} x2="0" y2="1">
            <stop stopColor="currentColor" stopOpacity=".3" />
            <stop offset="1" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon
          points={"0,75 " + line + " 190,75"}
          fill={"url(#" + id + ")"}
        />
        <polyline
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={line}
        />
        <circle cx="190" cy="8" r="5" opacity=".18" fill="currentColor" />
        <circle cx="190" cy="8" r="2.6" fill="currentColor" />
      </svg>
    </button>
  );
}
