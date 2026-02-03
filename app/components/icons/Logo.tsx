interface LogoProps {
  className?: string;
}

export default function Logo({ className = "w-8 h-8" }: LogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Green rounded background */}
      <rect width="32" height="32" rx="8" fill="#22C55E" />
      {/* White food bowl */}
      <path
        d="M16 6C10.477 6 6 10.477 6 16s4.477 10 10 10 10-4.477 10-10S21.523 6 16 6zm0 18c-4.418 0-8-3.582-8-8h16c0 4.418-3.582 8-8 8z"
        fill="white"
      />
      {/* Three dots representing food */}
      <circle cx="11" cy="12" r="1.5" fill="white" />
      <circle cx="16" cy="10" r="1.5" fill="white" />
      <circle cx="21" cy="12" r="1.5" fill="white" />
    </svg>
  );
}
