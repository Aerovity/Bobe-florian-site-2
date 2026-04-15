interface FlagProps {
  className?: string;
  width?: number;
  height?: number;
}

export function FlagFR({ className = "", width = 22, height = 16 }: FlagProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 30 20"
      fill="none"
      className={`rounded-[1px] ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="10" height="20" fill="#002395" />
      <rect x="10" width="10" height="20" fill="#FFFFFF" />
      <rect x="20" width="10" height="20" fill="#ED2939" />
    </svg>
  );
}

export function FlagEN({ className = "", width = 22, height = 16 }: FlagProps) {
  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 30 20"
      fill="none"
      className={`rounded-[1px] ${className}`}
      xmlns="http://www.w3.org/2000/svg"
    >
      <clipPath id="flag-en-clip"><rect width="30" height="20" /></clipPath>
      <g clipPath="url(#flag-en-clip)">
        <rect width="30" height="20" fill="#012169" />
        <path d="M0 0L30 20M30 0L0 20" stroke="#FFF" strokeWidth="4" />
        <path d="M0 0L30 20" stroke="#C8102E" strokeWidth="1.5" />
        <path d="M30 0L0 20" stroke="#C8102E" strokeWidth="1.5" />
        <path d="M15 0V20M0 10H30" stroke="#FFF" strokeWidth="6" />
        <path d="M15 0V20M0 10H30" stroke="#C8102E" strokeWidth="3.5" />
      </g>
    </svg>
  );
}
