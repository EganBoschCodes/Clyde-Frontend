export type ChatIconName = 'attach' | 'send' | 'stop' | 'newChat' | 'history' | 'search' | 'close' | 'clock';

const PROPS = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

function paths(name: ChatIconName) {
  switch (name) {
    case 'attach':
      return <path d="m20.5 11.5-8.3 8.3a5 5 0 0 1-7-7l8.6-8.6a3.3 3.3 0 0 1 4.7 4.7l-8.6 8.6a1.7 1.7 0 0 1-2.4-2.4l7.9-7.9" />;
    case 'send':
      return (
        <>
          <path d="M12 19V5" />
          <path d="m5.5 11.5 6.5-6.5 6.5 6.5" />
        </>
      );
    case 'stop':
      return <rect x="7" y="7" width="10" height="10" rx="1.5" fill="currentColor" stroke="none" />;
    case 'newChat':
      return (
        <>
          <path d="M12 4H6.5A2.5 2.5 0 0 0 4 6.5v11A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5V12" />
          <path d="M17.6 3.6a2 2 0 0 1 2.8 2.8L12.5 14.3 9 15l.7-3.5z" />
        </>
      );
    case 'history':
      return (
        <>
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h10" />
        </>
      );
    case 'search':
      return (
        <>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m20 20-4.4-4.4" />
        </>
      );
    case 'close':
      return (
        <>
          <path d="M6 6l12 12" />
          <path d="M18 6 6 18" />
        </>
      );
    case 'clock':
      return (
        <>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4.5l3 1.5" />
        </>
      );
    default: {
      const _exhaustive: never = name;
      throw new Error(`Unknown chat icon: ${String(_exhaustive)}`);
    }
  }
}

interface ChatIconProps {
  name: ChatIconName;
  size?: number;
}

export default function ChatIcon({ name, size = 20 }: ChatIconProps) {
  return (
    <svg width={size} height={size} {...PROPS}>
      {paths(name)}
    </svg>
  );
}
