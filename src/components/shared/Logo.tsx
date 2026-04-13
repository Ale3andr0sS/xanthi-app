"use client";

export function Logo({ size = 80 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Shield shape */}
      <path
        d="M60 8L15 28V58C15 85 35 108 60 115C85 108 105 85 105 58V28L60 8Z"
        fill="url(#shieldGrad)"
        stroke="#1e3a8a"
        strokeWidth="2"
      />
      {/* Inner shield */}
      <path
        d="M60 16L22 33V58C22 81 39 101 60 107C81 101 98 81 98 58V33L60 16Z"
        fill="url(#innerGrad)"
      />
      {/* Clock tower silhouette - Xanthi landmark */}
      <rect x="54" y="38" width="12" height="35" rx="1" fill="white" opacity="0.95" />
      <rect x="50" y="68" width="20" height="8" rx="1" fill="white" opacity="0.95" />
      <circle cx="60" cy="48" r="4" fill="none" stroke="white" strokeWidth="1.5" opacity="0.9" />
      {/* Clock hands */}
      <line x1="60" y1="48" x2="60" y2="45" stroke="white" strokeWidth="1" opacity="0.9" />
      <line x1="60" y1="48" x2="62" y2="48" stroke="white" strokeWidth="1" opacity="0.9" />
      {/* Tower top */}
      <polygon points="54,38 60,30 66,38" fill="white" opacity="0.95" />
      {/* Stars */}
      <circle cx="38" cy="50" r="2" fill="#06b6d4" opacity="0.8" />
      <circle cx="82" cy="50" r="2" fill="#06b6d4" opacity="0.8" />
      <circle cx="60" cy="86" r="2" fill="#06b6d4" opacity="0.8" />
      {/* Decorative waves - river */}
      <path
        d="M35 95C42 92 48 95 55 92C62 89 68 92 75 89C82 86 88 89 95 86"
        stroke="#06b6d4"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
      />
      <defs>
        <linearGradient id="shieldGrad" x1="60" y1="8" x2="60" y2="115" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1e3a8a" />
          <stop offset="1" stopColor="#1e2756" />
        </linearGradient>
        <linearGradient id="innerGrad" x1="60" y1="16" x2="60" y2="107" gradientUnits="userSpaceOnUse">
          <stop stopColor="#2563eb" />
          <stop offset="1" stopColor="#1e3a8a" />
        </linearGradient>
      </defs>
    </svg>
  );
}
