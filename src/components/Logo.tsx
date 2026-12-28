export function PandaMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="31" fill="#17140f" />
      <circle cx="15" cy="16" r="8" fill="#fff" />
      <circle cx="49" cy="16" r="8" fill="#fff" />
      <circle cx="15" cy="16" r="5" fill="#17140f" />
      <circle cx="49" cy="16" r="5" fill="#17140f" />
      <ellipse cx="32" cy="35" rx="21" ry="19" fill="#fff" />
      <ellipse cx="22.5" cy="32" rx="5.5" ry="7.5" fill="#17140f" transform="rotate(18 22.5 32)" />
      <ellipse cx="41.5" cy="32" rx="5.5" ry="7.5" fill="#17140f" transform="rotate(-18 41.5 32)" />
      <circle cx="23.5" cy="32" r="2" fill="#fff" />
      <circle cx="40.5" cy="32" r="2" fill="#fff" />
      <ellipse cx="32" cy="42" rx="3.4" ry="2.4" fill="#17140f" />
      <path d="M26.5 47c2.2 2.6 8.8 2.6 11 0" stroke="#17140f" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="22" y="56" width="20" height="4" rx="2" fill="#e0a233" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3">
      <PandaMark />
      <span className="leading-none">
        <span
          className={`block text-xl font-black tracking-tight ${light ? "text-white" : "text-ink"}`}
          dir="ltr"
        >
          Panda<span className="text-amber"> Arts</span>
        </span>
      </span>
    </span>
  );
}
