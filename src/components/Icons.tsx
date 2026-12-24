interface IconProps {
  className?: string;
}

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
    </svg>
  );
}

export function FolderIndexIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M2.5 5H8L10 7H17.5V16H2.5V5Z" strokeLinejoin="miter" />
      <path d="M6 11H14M6 13.5H11" strokeLinecap="square" />
    </svg>
  );
}

export function GitBranchIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <circle cx="5.5" cy="4.5" r="2" />
      <circle cx="5.5" cy="15.5" r="2" />
      <circle cx="14.5" cy="6.5" r="2" />
      <path d="M5.5 6.5V13.5M14.5 8.5V10C14.5 11.7 13.2 13 11.5 13H5.5" />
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

export function SlidersIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M3 5H7M11 5H17M3 10H12M16 10H17M3 15H6M10 15H17" strokeLinecap="square" />
      <rect x="7" y="3.5" width="4" height="3" />
      <rect x="12" y="8.5" width="4" height="3" />
      <rect x="6" y="13.5" width="4" height="3" />
    </svg>
  );
}

export function SearchIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className={className}>
      <circle cx="8.75" cy="8.75" r="5.25" />
      <path d="M13 13L17 17" strokeLinecap="square" />
    </svg>
  );
}

export function PaperclipIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M14.5 9.5L8.6 15.4C7.2 16.8 4.9 16.8 3.5 15.4C2.1 14 2.1 11.7 3.5 10.3L10.7 3.1C11.6 2.2 13.1 2.2 14 3.1C14.9 4 14.9 5.5 14 6.4L7.2 13.2C6.7 13.7 5.9 13.7 5.4 13.2C4.9 12.7 4.9 11.9 5.4 11.4L11.2 5.6" strokeLinecap="square" />
    </svg>
  );
}

export function MicIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <rect x="7.2" y="2.5" width="5.6" height="9" rx="2.8" />
      <path d="M4.5 9.8C4.5 12.8 7 15.2 10 15.2C13 15.2 15.5 12.8 15.5 9.8M10 15.2V18M7.5 18H12.5" strokeLinecap="square" />
    </svg>
  );
}

export function SendIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className={className}>
      <path d="M17 3L9.5 10.5M17 3L12 17L9.5 10.5L3 8L17 3Z" strokeLinejoin="miter" />
    </svg>
  );
}

export function CopyIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <rect x="7" y="7" width="10" height="10" />
      <path d="M13 7V3H3V13H7" strokeLinejoin="miter" />
    </svg>
  );
}

export function CheckIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" className={className}>
      <path d="M4 10.5L8 14.5L16 6" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function ExternalLinkIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M11 3H17V9M17 3L9 11M14 11V17H3V6H9" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function FileTextIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M4 2.5H12.5L16 6V17.5H4V2.5Z" strokeLinejoin="miter" />
      <path d="M12.5 2.5V6H16M7 10H13M7 13.5H11.5" strokeLinecap="square" />
    </svg>
  );
}

export function LogsIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M4 5H16M4 10H16M4 15H11" strokeLinecap="square" />
    </svg>
  );
}

export function MenuIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
      <path d="M3 5H17M3 10H17M3 15H17" strokeLinecap="square" />
    </svg>
  );
}

export function CloseIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className={className}>
      <path d="M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5" strokeLinecap="square" />
    </svg>
  );
}

export function ActivityIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true" className={className}>
      <path d="M2.5 10H6L8.2 4.5L11.8 15.5L14 10H17.5" strokeLinejoin="miter" strokeLinecap="square" />
    </svg>
  );
}

export function AlertIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M10 3L17.5 16.5H2.5L10 3Z" strokeLinejoin="miter" />
      <path d="M10 8V12M10 14.3V14.5" strokeLinecap="square" />
    </svg>
  );
}

export function TrashIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M3.5 5.5H16.5M7.5 5.5V3.5H12.5V5.5M5.5 5.5L6.3 17H13.7L14.5 5.5" strokeLinejoin="miter" strokeLinecap="square" />
    </svg>
  );
}

export function DownloadIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M10 3V13M10 13L6 9M10 13L14 9M3.5 16.5H16.5" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function RefreshIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <path d="M16 10A6 6 0 1 1 14.2 5.7M16 3V7H12" strokeLinecap="square" strokeLinejoin="miter" />
    </svg>
  );
}

export function HistoryIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" className={className}>
      <circle cx="10" cy="10" r="6.8" />
      <path d="M10 6.2V10.2L12.8 11.8" strokeLinecap="square" />
    </svg>
  );
}
