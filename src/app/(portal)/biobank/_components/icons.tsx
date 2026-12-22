const PATHS = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronLeft: <path d="m15 6-6 6 6 6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  check: <path d="m5 12 5 5 9-10" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
  download: <path d="M12 4v11m-5-5 5 5 5-5M5 20h14" />,
  list: (
    <>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="M4.5 6h.5M4.5 12h.5M4.5 18h.5" />
    </>
  ),
  flask: (
    <>
      <path d="M9 3h6M10 3v6.5L4.8 18a2 2 0 0 0 1.7 3h11a2 2 0 0 0 1.7-3L14 9.500V3" />
      <path d="M7.500 15h9" />
    </>
  ),
  plate: (
    <>
      <rect height="14" rx="2" width="18" x="3" y="5" />
      <circle cx="8" cy="10" r="1.4" />
      <circle cx="12" cy="10" r="1.4" />
      <circle cx="16" cy="10" r="1.4" />
      <circle cx="8" cy="14.5" r="1.4" />
      <circle cx="12" cy="14.5" r="1.4" />
      <circle cx="16" cy="14.5" r="1.4" />
    </>
  ),
  microscope: (
    <>
      <path d="M6 21h12M9 21v-3M14 6l-4 7M12.500 4.500l3 1.700-1 1.800-3-1.700zM9.500 13.500l2.500 1.500" />
      <path d="M15 10a6 6 0 0 1 0 8H9" />
    </>
  ),
  dna: (
    <path d="M7 3c0 6 10 6 10 12 0 3-2 5-2 6M17 3c0 6-10 6-10 12 0 3 2 5 2 6M8.500 7h7M8.500 17h7M9.500 12h5" />
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="8.500" />
      <circle cx="12" cy="12" r="4.500" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({
  name,
  size = 20,
  strokeWidth = 1.75,
  className,
}: {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      height={size}
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={strokeWidth}
      viewBox="0 0 24 24"
      width={size}
    >
      {PATHS[name]}
    </svg>
  );
}
