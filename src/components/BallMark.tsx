export default function BallMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="46" />
      <path d="M17.5 17.5 Q40 50 17.5 82.5" />
      <path d="M82.5 17.5 Q60 50 82.5 82.5" />
    </svg>
  );
}
