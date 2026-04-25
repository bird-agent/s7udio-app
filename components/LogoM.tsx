export function LogoM({ className = "h-5 w-5" }: { className?: string }) {
  // M estilizado, com pernas internas curvadas — leitura cursiva, peso bold
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Logo"
    >
      <path
        d="M5 26 L5 8 C5 6.5 6.7 5.7 7.9 6.5 L13.5 10.3 C14.7 11.1 14.7 12.9 13.5 13.7 L7.9 17.5 C6.7 18.3 5 17.5 5 16 M16 8 L16 26 M27 6 L27 24 C27 25.5 25.3 26.3 24.1 25.5 L18.5 21.7 C17.3 20.9 17.3 19.1 18.5 18.3 L24.1 14.5 C25.3 13.7 27 14.5 27 16"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
