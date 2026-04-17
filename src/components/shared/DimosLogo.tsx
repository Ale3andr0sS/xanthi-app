"use client";

export function DimosLogo({ size = 40, color = "white" }: { size?: number; color?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Circular border */}
      <circle cx="50" cy="50" r="47" stroke={color} strokeWidth="2" fill="none" opacity="0.3" />
      <circle cx="50" cy="50" r="44" stroke={color} strokeWidth="1" fill="none" opacity="0.15" />

      {/* Horse head silhouette */}
      <path
        d="M62 22C62 22 68 24 70 30C72 36 70 40 68 44C66 48 62 50 60 52L58 56C58 56 64 54 66 50C68 46 72 38 70 30C68 24 64 20 62 22Z"
        fill={color}
        opacity="0.85"
      />
      {/* Horse neck and body */}
      <path
        d="M60 52C58 54 56 58 54 60C52 62 48 64 46 64L50 68C52 66 56 62 58 58C60 54 60 52 60 52Z"
        fill={color}
        opacity="0.7"
      />
      {/* Horse ear */}
      <path d="M63 22L66 16L68 22" fill={color} opacity="0.8" />

      {/* Rider silhouette - ancient Greek warrior */}
      <path
        d="M44 36C46 34 48 32 48 28C48 24 46 22 44 22C42 22 40 24 40 28C40 32 42 34 44 36Z"
        fill={color}
        opacity="0.85"
      />
      {/* Rider body */}
      <path
        d="M44 36C44 36 42 42 42 48C42 52 44 56 46 60C44 62 42 64 40 64L44 68C46 66 48 62 48 58C48 52 46 44 44 36Z"
        fill={color}
        opacity="0.75"
      />
      {/* Spear/lance */}
      <line x1="50" y1="18" x2="46" y2="62" stroke={color} strokeWidth="1.5" opacity="0.6" />
      {/* Spear tip */}
      <path d="M50 18L48 14L52 14Z" fill={color} opacity="0.7" />

      {/* Text: ΔΗΜΟΣ */}
      <text
        x="50"
        y="78"
        textAnchor="middle"
        fontFamily="'Comfortaa', serif"
        fontWeight="700"
        fontSize="10"
        fill={color}
        opacity="0.9"
        letterSpacing="2"
      >
        ΔΗΜΟΣ
      </text>
      {/* Text: ΞΑΝΘΗΣ */}
      <text
        x="50"
        y="90"
        textAnchor="middle"
        fontFamily="'Comfortaa', serif"
        fontWeight="700"
        fontSize="10"
        fill={color}
        opacity="0.9"
        letterSpacing="2"
      >
        ΞΑΝΘΗΣ
      </text>
    </svg>
  );
}
