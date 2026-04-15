const Logo = ({ theme }) => {
  const isDark = theme === "dark";
  const textColor = isDark ? "#8bc34a" : "#1a3a16";
  const accentColor = isDark ? "#a5d66b" : "#2d5a27";

  return (
    <svg
      width="220"
      height="60"
      viewBox="0 0 600 120"
      xmlns="http://www.w3.org/2000/svg"
      className="h-12 w-auto"
    >
      {/* Icon Container — always white */}
      <rect x="4" y="4" width="112" height="112" rx="16" fill="#ffffff" />

      {/* Open Book */}
      <g transform="translate(60, 60)">
        {/* Left page */}
        <path
          d="M-36,22 L-36,-24 Q-36,-30 -30,-30 L-3,-30 L-3,26 Q-13,20 -26,20 Q-32,20 -36,22 Z"
          fill="#2d5a27"
          opacity="0.85"
        />
        {/* Right page */}
        <path
          d="M36,22 L36,-24 Q36,-30 30,-30 L3,-30 L3,26 Q13,20 26,20 Q32,20 36,22 Z"
          fill="#2d5a27"
        />
        {/* Spine */}
        <rect x="-3" y="-30" width="6" height="56" fill="#1a3a16" />

        {/* Left lines */}
        <line x1="-26" y1="-20" x2="-8"  y2="-20" stroke="#f0f7ee" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        <line x1="-26" y1="-12" x2="-8"  y2="-12" stroke="#f0f7ee" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        <line x1="-26" y1="-4"  x2="-16" y2="-4"  stroke="#f0f7ee" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

        {/* Right lines */}
        <line x1="8"  y1="-20" x2="26" y2="-20" stroke="#f0f7ee" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        <line x1="8"  y1="-12" x2="26" y2="-12" stroke="#f0f7ee" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        <line x1="8"  y1="-4"  x2="18" y2="-4"  stroke="#f0f7ee" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

        {/* Location Pin */}
        <path
          d="M20,2 C15.6,2 12,5.6 12,10 C12,15.8 20,24 20,24 C20,24 28,15.8 28,10 C28,5.6 24.4,2 20,2 Z"
          fill="#f0f7ee"
        />
        <circle cx="20" cy="10" r="3.5" fill="#2d5a27" />
      </g>

      {/* Brand Text */}
      <text
        x="130"
        y="72"
        fontFamily="'Georgia', serif"
        fontSize="48"
        fontWeight="700"
        fill={textColor}
        letterSpacing="-0.5"
      >
        Book<tspan fill={accentColor}>Courier</tspan>
      </text>
    </svg>
  );
};

export default Logo;