interface LogoProps {
  className?: string;
}

export default function Logo({ className = "w-8 h-8" }: LogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Food bowl icon */}
      <path d="M16 2C8.268 2 2 8.268 2 16s6.268 14 14 14 14-6.268 14-14S23.732 2 16 2zm0 26C9.373 28 4 22.627 4 16h24c0 6.627-5.373 12-12 12z" />
      <circle cx="9" cy="11" r="2" />
      <circle cx="16" cy="9" r="2" />
      <circle cx="23" cy="11" r="2" />
    </svg>
  );
}
