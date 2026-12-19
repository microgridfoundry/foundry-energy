/** The Foundry mark (bolt) and wordmark, for dark backgrounds. */
export default function Logo({ small = false }: { small?: boolean }) {
  return (
    <a
      href="/"
      className={`inline-flex items-center gap-3 font-display font-bold text-white ${
        small ? "text-xl" : "text-2xl"
      }`}
    >
      <svg
        viewBox="0 0 76 76"
        aria-hidden="true"
        className={small ? "w-8 h-8 flex-none" : "w-9 h-9 flex-none"}
      >
        <rect width="76" height="76" rx="16" fill="#f5b83d" />
        <path d="M42 12 L24 42 H37 L32 66 L52 34 H39 Z" fill="#0f1e3d" />
      </svg>
      The Foundry
    </a>
  );
}
