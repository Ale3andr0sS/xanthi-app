"use client";

export function CityLabLogo({ width = 140 }: { width?: number }) {
  const h = width * 0.45;
  return (
    <svg
      width={width}
      height={h}
      viewBox="0 0 280 126"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Halftone diamond pattern - pink/black */}
      <g transform="translate(20, 10)">
        {/* Pink diamond rotated */}
        {Array.from({ length: 8 }).map((_, row) =>
          Array.from({ length: 8 }).map((_, col) => {
            const cx = col * 7 + 10;
            const cy = row * 7 + 10;
            const dist = Math.sqrt(Math.pow(cx - 38, 2) + Math.pow(cy - 38, 2));
            const r = Math.max(0.5, 3.2 - dist * 0.06);
            const inPink =
              Math.abs(cx - 28 + cy - 28) < 40 &&
              Math.abs(cx - 28 - (cy - 28)) < 40;
            const inBlack =
              Math.abs(cx - 42 + cy - 42) < 30 &&
              Math.abs(cx - 42 - (cy - 42)) < 30;
            if (!inPink && !inBlack) return null;
            return (
              <circle
                key={`${row}-${col}`}
                cx={cx}
                cy={cy}
                r={r}
                fill={inBlack ? "#1a1a1a" : "#e8547c"}
                opacity={inBlack ? 0.9 : 0.65}
              />
            );
          })
        )}
      </g>
      {/* "city lab" text */}
      <text
        x="105"
        y="62"
        fontFamily="'Comfortaa', sans-serif"
        fontWeight="700"
        fontSize="42"
        fill="currentColor"
        letterSpacing="-1"
      >
        city lab
      </text>
      {/* "XANTHI" text */}
      <text
        x="175"
        y="92"
        fontFamily="'Comfortaa', sans-serif"
        fontWeight="600"
        fontSize="22"
        fill="currentColor"
        letterSpacing="4"
      >
        XANTHI
      </text>
    </svg>
  );
}
