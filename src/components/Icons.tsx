interface IconProps {
  className?: string;
}

<<<<<<< Updated upstream
export function HomeIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M3 9.2L10 3L17 9.2V16.5C17 16.8 16.8 17 16.5 17H12.5V12H7.5V17H3.5C3.2 17 3 16.8 3 16.5V9.2Z" strokeLinejoin="round" />
=======
export function LycusMark({ className = "h-8 w-8" }: IconProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      width="36"
      height="36"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M6 1L30 1L35 6L35 30L30 35L6 35L1 30L1 6L6 1Z"
        fill="#061d12"
        stroke="#10b981"
        strokeWidth="1.5"
      />
      <path d="M10 10V25H18" stroke="#e8f5ee" strokeWidth="2.4" strokeLinecap="square" strokeLinejoin="miter" />
      <path d="M20 10L24 18L28 10M24 18V25" stroke="#00ff88" strokeWidth="2.2" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function HomeIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M3 9.5L10 3L17 9.5V17H12.5V12H7.5V17H3V9.5Z" strokeLinejoin="miter" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function FolderIndexIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
<<<<<<< Updated upstream
      <path d="M2.5 6C2.5 5.2 3.2 4.5 4 4.5H7.8L9.6 6.5H16C16.8 6.5 17.5 7.2 17.5 8V14.5C17.5 15.3 16.8 16 16 16H4C3.2 16 2.5 15.3 2.5 14.5V6Z" strokeLinejoin="round" />
=======
      <path d="M2.5 5H8L10 7H17.5V16H2.5V5Z" strokeLinejoin="miter" />
      <path d="M6 11H14M6 13.5H11" strokeLinecap="square" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function GitBranchIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <circle cx="5.5" cy="4.5" r="2" />
      <circle cx="5.5" cy="15.5" r="2" />
      <circle cx="14.5" cy="6.5" r="2" />
<<<<<<< Updated upstream
      <path d="M5.5 6.5V13.5M14.5 8.5V9.8C14.5 11.6 13.1 13 11.3 13H5.5" strokeLinecap="round" />
=======
      <path d="M5.5 6.5V13.5M14.5 8.5V10C14.5 11.7 13.2 13 11.5 13H5.5" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function GlobeIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <circle cx="10" cy="10" r="7" />
      <path d="M3 10H17M10 3C12 5.3 13 7.6 13 10C13 12.4 12 14.7 10 17C8 14.7 7 12.4 7 10C7 7.6 8 5.3 10 3Z" />
    </svg>
  );
}

<<<<<<< Updated upstream
export function KeyIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <circle cx="7" cy="10" r="3.5" />
      <path d="M10.5 10H17.5M15 10V13M17.5 10V12.5" strokeLinecap="round" />
    </svg>
  );
}

export function ServerIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <rect x="3" y="3.5" width="14" height="5" rx="1.5" />
      <rect x="3" y="11.5" width="14" height="5" rx="1.5" />
      <circle cx="6.2" cy="6" r="0.6" fill="currentColor" />
      <circle cx="6.2" cy="14" r="0.6" fill="currentColor" />
    </svg>
  );
}

export function EyeIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M2.2 10C3.9 6.6 6.7 5 10 5C13.3 5 16.1 6.6 17.8 10C16.1 13.4 13.3 15 10 15C6.7 15 3.9 13.4 2.2 10Z" strokeLinejoin="round" />
      <circle cx="10" cy="10" r="2.2" />
    </svg>
  );
}

export function EyeOffIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M3 3L17 17" strokeLinecap="round" />
      <path d="M8.4 5.2C8.9 5.1 9.5 5 10 5C13.3 5 16.1 6.6 17.8 10C17.1 11.4 16.1 12.6 15 13.4M6 6.4C4.4 7.3 3.1 8.5 2.2 10C3.9 13.4 6.7 15 10 15C11.1 15 12.2 14.8 13.2 14.4" strokeLinecap="round" strokeLinejoin="round" />
=======
export function SlidersIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M3 5H7M11 5H17M3 10H12M16 10H17M3 15H6M10 15H17" strokeLinecap="square" />
      <rect x="7" y="3.5" width="4" height="3" />
      <rect x="12" y="8.5" width="4" height="3" />
      <rect x="6" y="13.5" width="4" height="3" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function SearchIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className={className}>
      <circle cx="8.75" cy="8.75" r="5.25" />
<<<<<<< Updated upstream
      <path d="M13 13L17 17" strokeLinecap="round" />
=======
      <path d="M13 13L17 17" strokeLinecap="square" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function PaperclipIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
<<<<<<< Updated upstream
      <path d="M14.5 9.5L8.6 15.4C7.2 16.8 4.9 16.8 3.5 15.4C2.1 14 2.1 11.7 3.5 10.3L10.7 3.1C11.6 2.2 13.1 2.2 14 3.1C14.9 4 14.9 5.5 14 6.4L7.2 13.2C6.7 13.7 5.9 13.7 5.4 13.2C4.9 12.7 4.9 11.9 5.4 11.4L11.2 5.6" strokeLinecap="round" />
=======
      <path d="M14.5 9.5L8.6 15.4C7.2 16.8 4.9 16.8 3.5 15.4C2.1 14 2.1 11.7 3.5 10.3L10.7 3.1C11.6 2.2 13.1 2.2 14 3.1C14.9 4 14.9 5.5 14 6.4L7.2 13.2C6.7 13.7 5.9 13.7 5.4 13.2C4.9 12.7 4.9 11.9 5.4 11.4L11.2 5.6" strokeLinecap="square" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function MicIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <rect x="7.2" y="2.5" width="5.6" height="9" rx="2.8" />
<<<<<<< Updated upstream
      <path d="M4.5 9.8C4.5 12.8 7 15.2 10 15.2C13 15.2 15.5 12.8 15.5 9.8M10 15.2V18M7.5 18H12.5" strokeLinecap="round" />
=======
      <path d="M4.5 9.8C4.5 12.8 7 15.2 10 15.2C13 15.2 15.5 12.8 15.5 9.8M10 15.2V18M7.5 18H12.5" strokeLinecap="square" />
>>>>>>> Stashed changes
    </svg>
  );
}

<<<<<<< Updated upstream
export function ArrowUpIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={className}>
      <path d="M10 16V4M5 9L10 4L15 9" strokeLinecap="round" strokeLinejoin="round" />
=======
export function SendIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className={className}>
      <path d="M17 3L9.5 10.5M17 3L12 17L9.5 10.5L3 8L17 3Z" strokeLinejoin="miter" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function CopyIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
<<<<<<< Updated upstream
      <rect x="7" y="7" width="10" height="10" rx="2" />
      <path d="M13 7V4.5C13 3.7 12.3 3 11.5 3H4.5C3.7 3 3 3.7 3 4.5V11.5C3 12.3 3.7 13 4.5 13H7" strokeLinecap="round" />
=======
      <rect x="7" y="7" width="10" height="10" />
      <path d="M13 7V3H3V13H7" strokeLinejoin="miter" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function CheckIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={className}>
<<<<<<< Updated upstream
      <path d="M4 10.5L8 14.5L16 6" strokeLinecap="round" strokeLinejoin="round" />
=======
      <path d="M4 10.5L8 14.5L16 6" strokeLinecap="square" strokeLinejoin="miter" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function ExternalLinkIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
<<<<<<< Updated upstream
      <path d="M11 3H17V9M17 3L9 11M14 11V15.5C14 16.3 13.3 17 12.5 17H4.5C3.7 17 3 16.3 3 15.5V7.5C3 6.7 3.7 6 4.5 6H9" strokeLinecap="round" strokeLinejoin="round" />
=======
      <path d="M11 3H17V9M17 3L9 11M14 11V17H3V6H9" strokeLinecap="square" strokeLinejoin="miter" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function FileTextIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
<<<<<<< Updated upstream
      <path d="M5.5 2.5H12.5L16 6V16C16 16.8 15.3 17.5 14.5 17.5H5.5C4.7 17.5 4 16.8 4 16V4C4 3.2 4.7 2.5 5.5 2.5Z" strokeLinejoin="round" />
      <path d="M12.5 2.5V6H16M7 10H13M7 13.5H11" strokeLinecap="round" />
=======
      <path d="M4 2.5H12.5L16 6V17.5H4V2.5Z" strokeLinejoin="miter" />
      <path d="M12.5 2.5V6H16M7 10H13M7 13.5H11.5" strokeLinecap="square" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function LogsIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
<<<<<<< Updated upstream
      <path d="M4 5H16M4 10H16M4 15H11" strokeLinecap="round" />
=======
      <path d="M4 5H16M4 10H16M4 15H11" strokeLinecap="square" />
    </svg>
  );
}

export function MenuIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
      <path d="M3 5H17M3 10H17M3 15H17" strokeLinecap="square" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function CloseIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
<<<<<<< Updated upstream
      <path d="M5 5L15 15M15 5L5 15" strokeLinecap="round" />
=======
      <path d="M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5" strokeLinecap="square" />
    </svg>
  );
}

export function ActivityIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className={className}>
      <path d="M2.5 10H6L8.2 4.5L11.8 15.5L14 10H17.5" strokeLinejoin="miter" strokeLinecap="square" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function AlertIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
<<<<<<< Updated upstream
      <path d="M10 3L17.5 16.5H2.5L10 3Z" strokeLinejoin="round" />
      <path d="M10 8V12M10 14.3V14.5" strokeLinecap="round" />
=======
      <path d="M10 3L17.5 16.5H2.5L10 3Z" strokeLinejoin="miter" />
      <path d="M10 8V12M10 14.3V14.5" strokeLinecap="square" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function TrashIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
<<<<<<< Updated upstream
      <path d="M3.5 5.5H16.5M7.5 5.5V3.5H12.5V5.5M5.5 5.5L6.3 16.2C6.4 16.7 6.8 17 7.3 17H12.7C13.2 17 13.6 16.7 13.7 16.2L14.5 5.5" strokeLinecap="round" strokeLinejoin="round" />
=======
      <path d="M3.5 5.5H16.5M7.5 5.5V3.5H12.5V5.5M5.5 5.5L6.3 17H13.7L14.5 5.5" strokeLinejoin="miter" strokeLinecap="square" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function DownloadIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
<<<<<<< Updated upstream
      <path d="M10 3V13M10 13L6 9M10 13L14 9M3.5 16.5H16.5" strokeLinecap="round" strokeLinejoin="round" />
=======
      <path d="M10 3V13M10 13L6 9M10 13L14 9M3.5 16.5H16.5" strokeLinecap="square" strokeLinejoin="miter" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function RefreshIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
<<<<<<< Updated upstream
      <path d="M16 10A6 6 0 1 1 14.2 5.7M16 3V7H12" strokeLinecap="round" strokeLinejoin="round" />
=======
      <path d="M16 10A6 6 0 1 1 14.2 5.7M16 3V7H12" strokeLinecap="square" strokeLinejoin="miter" />
>>>>>>> Stashed changes
    </svg>
  );
}

export function HistoryIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <circle cx="10" cy="10" r="6.8" />
<<<<<<< Updated upstream
      <path d="M10 6.2V10.2L12.8 11.8" strokeLinecap="round" />
=======
      <path d="M10 6.2V10.2L12.8 11.8" strokeLinecap="square" />
>>>>>>> Stashed changes
    </svg>
  );
}
