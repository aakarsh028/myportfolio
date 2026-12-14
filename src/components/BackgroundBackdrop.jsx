export function BackgroundBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Soft architectural dot-grid fading gently toward viewport edges */}
      <div
        className="absolute inset-0 opacity-65 dark:opacity-35"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgb(100 116 139 / 0.22) 1px, transparent 0)',
          backgroundSize: '26px 26px',
          maskImage:
            'radial-gradient(ellipse 85% 75% at 50% 30%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 75% at 50% 30%, black 35%, transparent 100%)',
        }}
      />

      {/* Subtle hairline diagonal architectural accent lines */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.035] dark:opacity-[0.045]"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id="calm-grid-lines"
            width="96"
            height="96"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 96 0 L 0 0 0 96"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#calm-grid-lines)" />
      </svg>

      {/* Slow-drifting soothing ambient gradient washes */}
      <div
        className="animate-drift-slow absolute -left-32 -top-28 h-[28rem] w-[28rem] rounded-full bg-teal-300/25 blur-3xl dark:bg-teal-500/12"
      />
      <div
        className="animate-drift-reverse absolute -right-28 top-1/4 h-[30rem] w-[30rem] rounded-full bg-sky-200/30 blur-3xl dark:bg-sky-500/10"
      />
      <div
        className="animate-drift-slow absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full bg-emerald-200/20 blur-3xl dark:bg-emerald-500/10"
        style={{ animationDelay: '-10s' }}
      />
    </div>
  );
}
