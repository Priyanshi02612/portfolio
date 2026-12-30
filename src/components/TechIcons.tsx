import type { SVGProps } from 'react';

interface TechIconProps extends SVGProps<SVGSVGElement> {
  name: string;
  size?: number;
}

export function TechIcon({ name, size = 18, className = '', ...rest }: TechIconProps) {
  const normalized = name.toLowerCase().replace(/[\s.]+/g, '');

  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    className,
    'aria-hidden': true as const,
    ...rest,
  };

  switch (normalized) {
    case 'react':
    case 'reactjs':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="2.2" fill="#00B4D8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#00B4D8" strokeWidth="1.6" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#00B4D8"
            strokeWidth="1.6"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#00B4D8"
            strokeWidth="1.6"
          />
        </svg>
      );

    case 'nextjs':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9.5" fill="currentColor" className="text-slate-900 dark:text-white" />
          <path
            d="M8.5 16V8.5L16.5 18M15.5 8.5V13.5"
            stroke="currentColor"
            className="text-white dark:text-slate-900"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg {...common}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#3178C6" />
          <path
            d="M7 10.5H12.5M9.75 10.5V17M17.2 11.4C16.6 10.8 15.8 10.5 15 10.5C13.8 10.5 13 11.2 13 12.2C13 13.3 13.9 13.7 15.2 14.1C16.5 14.5 17.3 14.9 17.3 16C17.3 17 16.4 17.6 15.1 17.6C14 17.6 13.2 17.2 12.6 16.6"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...common}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#F7DF1E" />
          <path
            d="M10.5 10.5V15.5C10.5 16.7 9.8 17.4 8.7 17.4C7.9 17.4 7.4 17 7 16.4M17.2 11.4C16.6 10.8 15.9 10.5 15.1 10.5C14 10.5 13.2 11.2 13.2 12.1C13.2 13.1 14 13.5 15.3 13.9C16.6 14.3 17.3 14.8 17.3 15.8C17.3 16.9 16.4 17.5 15.1 17.5C14 17.5 13.1 17.1 12.6 16.4"
            stroke="#1E293B"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg {...common}>
          <path
            d="M12 2.5L20 7.1V16.9L12 21.5L4 16.9V7.1L12 2.5Z"
            fill="#339933"
          />
          <path
            d="M9.5 14.8V9.2L14.5 14.8V9.2"
            stroke="#FFFFFF"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'nestjs':
      return (
        <svg {...common}>
          <path
            d="M5 17C5 11.5 8.5 6 13.5 5.2C16.5 4.7 19 6.6 19 9.5C19 12.8 16.2 14.8 13.8 14.8C15.5 16.6 16.2 18.4 14.8 19.6C12 20.5 7 19.5 5 17Z"
            fill="#E0234E"
          />
          <circle cx="14.5" cy="9.5" r="1.4" fill="#FFFFFF" />
        </svg>
      );

    case 'expressjs':
      return (
        <svg {...common}>
          <rect x="2.5" y="4.5" width="19" height="15" rx="4" fill="#334155" />
          <path
            d="M6.5 12H11M6.5 9.5H11M6.5 14.5H11M13.5 9.5L17.5 14.5M17.5 9.5L13.5 14.5"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'redux':
      return (
        <svg {...common}>
          <path
            d="M15.8 16.5C17.8 15 19 12.5 18.4 10.2C17.9 8.4 16.2 7.5 14.5 8M8.2 16.5C6.2 15 5 12.5 5.6 10.2C6.1 8.4 7.8 7.5 9.5 8M12 6C9.5 6 7.5 8.2 7.5 11C7.5 14.2 9.5 17.5 12 18.5C14.5 17.5 16.5 14.2 16.5 11C16.5 8.2 14.5 6 12 6Z"
            stroke="#764ABC"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="12" cy="11" r="1.5" fill="#764ABC" />
        </svg>
      );

    case 'mongodb':
      return (
        <svg {...common}>
          <path
            d="M12 2.5C14.8 6.2 16.8 9.2 16.8 13C16.8 16.5 14.5 18.8 12 20.5C9.5 18.8 7.2 16.5 7.2 13C7.2 9.2 9.2 6.2 12 2.5Z"
            fill="#47A248"
          />
          <path d="M12 7V21.5" stroke="#D1FAE5" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );

    case 'mysql':
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" fill="#00758F" />
          <path
            d="M5 6.5V17.5C5 19 8.1 20.3 12 20.3C15.9 20.3 19 19 19 17.5V6.5"
            stroke="#00758F"
            strokeWidth="1.8"
          />
          <path d="M5 12C5 13.5 8.1 14.8 12 14.8C15.9 14.8 19 13.5 19 12" stroke="#F29111" strokeWidth="1.6" />
        </svg>
      );

    case 'prisma':
      return (
        <svg {...common}>
          <path
            d="M12.3 3L4.5 16.4L12.3 21L19.5 17.4L12.3 3Z"
            fill="#0C344B"
          />
          <path d="M12.3 5.5V19.2L17.6 16.6L12.3 5.5Z" fill="#38BDF8" />
        </svg>
      );

    case 'supabase':
      return (
        <svg {...common}>
          <path
            d="M13.2 2.8L5.2 13.5H12L10.8 21.2L18.8 10.5H12L13.2 2.8Z"
            fill="#3ECF8E"
            stroke="#059669"
            strokeWidth="1"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'html':
      return (
        <svg {...common}>
          <path d="M4.5 3.5H19.5L18.1 18.2L12 20.2L5.9 18.2L4.5 3.5Z" fill="#E34F26" />
          <path
            d="M15.5 7.5H8.8L9.1 11H15L14.5 15L12 15.8L9.5 15L9.3 13.3"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'css':
      return (
        <svg {...common}>
          <path d="M4.5 3.5H19.5L18.1 18.2L12 20.2L5.9 18.2L4.5 3.5Z" fill="#1572B6" />
          <path
            d="M8.5 7.5H15.2L14.8 11H9.5M14.8 11L14.4 15L12 15.8L9.6 15"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'bootstrap':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#7952B3" />
          <path
            d="M9 7.5H13C14.2 7.5 15 8.2 15 9.3C15 10.2 14.4 10.8 13.6 11C14.6 11.2 15.3 12 15.3 13.1C15.3 14.4 14.3 15.3 12.8 15.3H9V7.5ZM10.8 10.6H12.5C13 10.6 13.4 10.2 13.4 9.7C13.4 9.2 13 8.9 12.5 8.9H10.8V10.6ZM10.8 13.9H12.7C13.3 13.9 13.7 13.5 13.7 12.9C13.7 12.3 13.3 12 12.7 12H10.8V13.9Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'chakraui':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9.5" fill="#319795" />
          <path
            d="M13 5.5L7.5 12.5H11.8L10.8 18.5L16.5 11.5H12.2L13 5.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'firebase':
      return (
        <svg {...common}>
          <path d="M5.5 17.5L8.2 4.5L12 10.5L5.5 17.5Z" fill="#FFA000" />
          <path d="M5.5 17.5L14.8 7.5L18.5 17.5L12 21L5.5 17.5Z" fill="#FFCA28" />
        </svg>
      );

    case 'git':
      return (
        <svg {...common}>
          <rect
            x="12"
            y="2.5"
            width="13.4"
            height="13.4"
            rx="2.5"
            transform="rotate(45 12 2.5)"
            fill="#F05032"
          />
          <circle cx="12" cy="9" r="1.4" fill="#FFFFFF" />
          <circle cx="12" cy="15" r="1.4" fill="#FFFFFF" />
          <circle cx="15" cy="12" r="1.4" fill="#FFFFFF" />
          <path d="M12 10.2V13.8M12.8 10L14.4 11.5" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );

    case 'github':
      return (
        <svg {...common}>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 16.2 5.22 19.75 9 21C9.47 21.08 9.65 20.8 9.65 20.55V18.8C7 19.38 6.45 17.65 6.45 17.65C6.02 16.55 5.4 16.26 5.4 16.26C4.54 15.67 5.46 15.68 5.46 15.68C6.41 15.75 6.91 16.66 6.91 16.66C7.75 18.1 9.12 17.68 9.68 17.44C9.76 16.83 10.01 16.41 10.28 16.17C8.16 15.93 5.93 15.11 5.93 11.45C5.93 10.41 6.3 9.56 6.92 8.89C6.82 8.65 6.49 7.67 7.01 6.35C7.01 6.35 7.81 6.09 9.64 7.32C10.41 7.11 11.22 7 12.03 7C12.84 7 13.65 7.11 14.42 7.32C16.24 6.09 17.04 6.35 17.04 6.35C17.56 7.67 17.23 8.65 17.13 8.89C17.75 9.56 18.12 10.41 18.12 11.45C18.12 15.12 15.88 15.93 13.75 16.16C14.1 16.46 14.41 17.05 14.41 17.95V20.55C14.41 20.8 14.58 21.09 15.07 21C18.84 19.74 21.5 16.2 21.5 12C21.5 6.75 17.25 2.5 12 2.5Z"
            fill="currentColor"
            className="text-slate-900 dark:text-white"
          />
        </svg>
      );

    case 'stripe':
      return (
        <svg {...common}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#635BFF" />
          <path
            d="M15.2 9.4C14.4 8.9 13.2 8.6 12.1 8.6C10.3 8.6 9.3 9.4 9.3 10.6C9.3 12.6 14.4 12.2 14.4 14.4C14.4 15.3 13.5 15.8 12.1 15.8C10.8 15.8 9.6 15.4 8.8 14.9"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'jest':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9.5" fill="#99425B" />
          <path
            d="M8.5 8.5H15.5L13.5 13.5L12 16.5L10.5 13.5L8.5 8.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'vercel':
      return (
        <svg {...common}>
          <path
            d="M12 4L20.5 19H3.5L12 4Z"
            fill="currentColor"
            className="text-slate-900 dark:text-white"
          />
        </svg>
      );

    case 'render':
      return (
        <svg {...common}>
          <rect x="3" y="3" width="18" height="18" rx="4.5" fill="#0F172A" />
          <path
            d="M8 16V8H13C14.7 8 16 9.1 16 10.6C16 12.1 14.7 13.2 13 13.2H8M12.5 13.2L15.5 16"
            stroke="#46E3B7"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'netlify':
      return (
        <svg {...common}>
          <rect
            x="12"
            y="2.5"
            width="13.4"
            height="13.4"
            rx="2.5"
            transform="rotate(45 12 2.5)"
            fill="#00C7B7"
          />
          <path d="M8.5 12H15.5M12 8.5V15.5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );

    case 'restapis':
      return (
        <svg {...common}>
          <rect x="2.5" y="4" width="19" height="16" rx="4" fill="#0284C7" />
          <path
            d="M8 9.5L5.8 12L8 14.5M16 9.5L18.2 12L16 14.5M13 8.5L11 15.5"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'jwt':
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9.5" fill="#0F172A" />
          <path
            d="M12 4.5V19.5M5.5 8.2L18.5 15.8M18.5 8.2L5.5 15.8"
            stroke="#00F2E6"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <circle cx="12" cy="12" r="2.2" fill="#D63AFF" />
        </svg>
      );

    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8" fill="#00B4D8" />
        </svg>
      );
  }
}
