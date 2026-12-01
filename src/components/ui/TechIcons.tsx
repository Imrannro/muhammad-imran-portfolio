import React from 'react';

interface TechIconProps {
  name: string;
  className?: string;
}

/**
 * Authentic, high-precision SVG brand vectors for all 21 technologies in the
 * Core Technologies ecosystem. Each icon uses recognizable brand colors calibrated
 * for deep obsidian charcoal surfaces (#090A08 / #111310).
 */
export const TechIcon: React.FC<TechIconProps> = ({
  name,
  className = 'w-6 h-6',
}) => {
  switch (name) {
    case 'React':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <circle cx="12" cy="12" r="2.05" fill="#61DAFB" />
          <g stroke="#61DAFB" strokeWidth="1.45">
            <ellipse cx="12" cy="12" rx="10" ry="3.85" />
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="3.85"
              transform="rotate(60 12 12)"
            />
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="3.85"
              transform="rotate(120 12 12)"
            />
          </g>
        </svg>
      );

    case 'Next.js':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <circle
            cx="12"
            cy="12"
            r="10"
            fill="#0A0A0A"
            stroke="#F5F7F2"
            strokeWidth="1.4"
          />
          <path
            d="M8.7 16V8.3h1.35l6.8 9.65a9.9 9.9 0 0 1-1.15.8L9.9 10.6V16H8.7Z"
            fill="#F5F7F2"
          />
          <rect x="14.55" y="8.3" width="1.3" height="5.3" fill="#F5F7F2" />
        </svg>
      );

    case 'JavaScript':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#F7DF1E" />
          <path
            d="M12.35 16.95c0 1.45-.85 2.15-2.1 2.15-1.1 0-1.75-.55-2.08-1.25l1.15-.7c.22.4.45.72.92.72.48 0 .78-.2.78-.94V11.8h1.33v5.15Zm4.65 2.15c-1.45 0-2.38-.7-2.83-1.58l1.15-.67c.32.52.73.92 1.5.92.65 0 1.05-.32 1.05-.77 0-.54-.42-.73-1.15-1.05l-.4-.17c-1.15-.49-1.92-1.1-1.92-2.4 0-1.2.92-2.1 2.34-2.1 1.02 0 1.75.35 2.28 1.28l-1.12.72c-.25-.45-.52-.62-.95-.62-.45 0-.74.28-.74.66 0 .46.29.65.98.95l.4.17c1.35.58 2.12 1.17 2.12 2.5 0 1.43-1.12 2.16-2.71 2.16Z"
            fill="#090A08"
          />
        </svg>
      );

    case 'TypeScript':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect x="2.5" y="2.5" width="19" height="19" rx="3" fill="#3178C6" />
          <path
            d="M10.45 12.95H8.55V19H7.1v-6.05H5.2v-1.22h5.25v1.22Zm4.78 6.17c-1.35 0-2.32-.62-2.77-1.48l1.12-.68c.3.48.72.85 1.48.85.64 0 1.05-.3 1.05-.75 0-.52-.4-.7-1.14-1.02l-.4-.17c-1.14-.48-1.9-1.08-1.9-2.34 0-1.18.9-2.06 2.32-2.06 1 0 1.72.34 2.24 1.24l-1.1.7c-.24-.42-.5-.6-.94-.6-.44 0-.72.27-.72.64 0 .45.28.64.96.93l.4.17c1.33.56 2.1 1.14 2.1 2.44 0 1.4-1.1 2.13-2.7 2.13Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'HTML5':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M4.2 3h15.6l-1.42 15.9L12 21l-6.38-2.1L4.2 3Z"
            fill="#E34F26"
          />
          <path d="M12 4.3v15.2l5.15-1.7L18.3 4.3H12Z" fill="#EF652A" />
          <path
            d="M12 10.3H8.9l-.22-2.3H12V5.8H6.42l.62 6.8H12v-2.3Zm0 5.65-.02.01-2.5-.68-.16-1.8H7.03l.32 3.55L12 18.35v-2.4Z"
            fill="#EBEBEB"
          />
          <path
            d="M12 10.3v2.3h2.82l-.27 2.67-2.55.69v2.39l4.66-1.32.63-6.73H12Zm0-4.5V8h5.35l.2-2.2H12Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'CSS3':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M4.2 3h15.6l-1.42 15.9L12 21l-6.38-2.1L4.2 3Z"
            fill="#1572B6"
          />
          <path d="M12 4.3v15.2l5.15-1.7L18.3 4.3H12Z" fill="#33A9DC" />
          <path
            d="M12 10.2H8.45l.2 2.25H12v-2.25Zm0-4.4H6.42l.2 2.25H12V5.8Zm0 10.15-.02.01-2.5-.68-.16-1.8H7.03l.32 3.55L12 18.35v-2.4Z"
            fill="#EBEBEB"
          />
          <path
            d="M12 10.2v2.25h2.82l-.27 2.82-2.55.69v2.39l4.66-1.32.85-9.03H12v2.2h3.15l-.2 2H12Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'Tailwind CSS':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M12 6.2c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35-.98-1-2.12-2.15-4.6-2.15ZM7 12.2c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35-.98-1-2.12-2.15-4.6-2.15Z"
            fill="#38BDF8"
          />
        </svg>
      );

    case 'Vite':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M20.9 4.55 12.5 19.8a.6.6 0 0 1-1.05 0L2.9 4.55a.6.6 0 0 1 .64-.88l8.48 1.52a.6.6 0 0 0 .22 0l8.02-1.52a.6.6 0 0 1 .64.88Z"
            fill="#646CFF"
          />
          <path
            d="M15.8 3.1 9.65 4.3a.35.35 0 0 0-.28.32l-.38 6.42a.35.35 0 0 0 .43.36l1.7-.4a.35.35 0 0 1 .42.41l-.5 2.48a.35.35 0 0 0 .45.41l1.05-.32a.35.35 0 0 1 .44.41l-.8 3.88c-.08.39.43.6.65.26L18 9.2a.35.35 0 0 0-.36-.53l-1.92.37a.35.35 0 0 1-.4-.44l.9-5.06a.35.35 0 0 0-.42-.44Z"
            fill="#FFCA28"
          />
        </svg>
      );

    case 'Node.js':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M11.4 2.55a1.2 1.2 0 0 1 1.2 0l7.4 4.27c.37.21.6.61.6 1.04v8.28c0 .43-.23.83-.6 1.04l-7.4 4.27a1.2 1.2 0 0 1-1.2 0L4 17.18a1.2 1.2 0 0 1-.6-1.04V7.86c0-.43.23-.83.6-1.04l7.4-4.27Z"
            fill="#5FA04E"
            fillOpacity="0.18"
            stroke="#5FA04E"
            strokeWidth="1.5"
          />
          <path
            d="M9.4 15.3V8.9l5.3 6.2V8.9"
            stroke="#68B953"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'PHP':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <ellipse
            cx="12"
            cy="12"
            rx="10.2"
            ry="6"
            fill="#777BB4"
            fillOpacity="0.22"
            stroke="#8E93CE"
            strokeWidth="1.45"
          />
          <path
            d="M6.4 14.5 7.2 9.7h2.15c.95 0 1.52.52 1.38 1.42-.15.95-.82 1.48-1.8 1.48H7.65l-.32 1.9H6.4Zm1.42-2.78h.96c.46 0 .8-.22.88-.68.07-.42-.18-.65-.65-.65h-.96l-.23 1.33Zm3.6 2.78.8-4.8h.92l-.3 1.8h1.32c.84 0 1.22.42 1.08 1.25l-.3 1.75h-.93l.27-1.6c.07-.4-.08-.6-.48-.6h-1.1l-.36 2.2h-.92Zm4.78 0 .8-4.8h2.15c.95 0 1.52.52 1.38 1.42-.15.95-.82 1.48-1.8 1.48h-1.28l-.32 1.9h-.93Zm1.42-2.78h.96c.46 0 .8-.22.88-.68.07-.42-.18-.65-.65-.65h-.96l-.23 1.33Z"
            fill="#C7CBEF"
          />
        </svg>
      );

    case 'Laravel':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M3.8 5.6 7.9 3.5 12 5.6v7.9l4.7-2.45 3.6 1.85v4.55L11.6 21.5 3.8 17.3V5.6Z"
            fill="#FF2D20"
            fillOpacity="0.14"
            stroke="#FF2D20"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M7.9 15.4V3.5M12 13.5l-4.1 1.9M16.7 11.05v4.55M11.6 21.5v-5.8L20.3 12.9"
            stroke="#FF2D20"
            strokeWidth="1.45"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'REST APIs':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="2.5"
            y="4.5"
            width="19"
            height="15"
            rx="3"
            fill="#B8FF00"
            fillOpacity="0.1"
            stroke="#B8FF00"
            strokeWidth="1.45"
          />
          <path
            d="M8.2 9.2 5.2 12l3 2.8M15.8 9.2l3 2.8-3 2.8"
            stroke="#B8FF00"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M13.2 8.2 10.8 15.8"
            stroke="#F5F7F2"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'MySQL':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <ellipse
            cx="12"
            cy="6.2"
            rx="7.5"
            ry="2.8"
            fill="#00758F"
            fillOpacity="0.22"
            stroke="#38A3C0"
            strokeWidth="1.5"
          />
          <path
            d="M4.5 6.2v11.6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6.2"
            stroke="#38A3C0"
            strokeWidth="1.5"
          />
          <path
            d="M4.5 12c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8"
            stroke="#F29111"
            strokeWidth="1.55"
          />
        </svg>
      );

    case 'PostgreSQL':
    case 'SQL':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <ellipse
            cx="12"
            cy="6.2"
            rx="7.5"
            ry="2.8"
            fill="#336791"
            fillOpacity="0.26"
            stroke="#5C97CA"
            strokeWidth="1.5"
          />
          <path
            d="M4.5 6.2v5.8c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6.2"
            stroke="#5C97CA"
            strokeWidth="1.5"
          />
          <path
            d="M4.5 12v5.8c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V12"
            stroke="#79B4E8"
            strokeWidth="1.5"
          />
          <circle cx="15.8" cy="11.2" r="1" fill="#79B4E8" />
          <circle cx="15.8" cy="17" r="1" fill="#79B4E8" />
        </svg>
      );

    case 'Docker':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <g fill="#2496ED">
            <rect x="6" y="9.2" width="2.4" height="2.2" rx="0.35" />
            <rect x="9" y="9.2" width="2.4" height="2.2" rx="0.35" />
            <rect x="12" y="9.2" width="2.4" height="2.2" rx="0.35" />
            <rect x="9" y="6.4" width="2.4" height="2.2" rx="0.35" />
            <rect x="12" y="6.4" width="2.4" height="2.2" rx="0.35" />
            <rect x="12" y="3.6" width="2.4" height="2.2" rx="0.35" />
            <rect x="15" y="9.2" width="2.4" height="2.2" rx="0.35" />
          </g>
          <path
            d="M2.6 12.6h15.2c.9 0 1.7-.52 2.2-1.38.55.34 1.25.88 1.25 1.72 0 2.95-3.1 5.66-8.95 5.66-5.55 0-9.7-2.22-9.7-6Z"
            fill="#2496ED"
            fillOpacity="0.22"
            stroke="#2496ED"
            strokeWidth="1.45"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'Linux':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M12 3.2c-2.6 0-4.2 1.85-4.2 4.7 0 1.4-.45 2.45-1.15 3.65-.8 1.38-1.45 2.92-1.45 4.55 0 2.65 2.15 4.7 6.8 4.7s6.8-2.05 6.8-4.7c0-1.63-.65-3.17-1.45-4.55-.7-1.2-1.15-2.25-1.15-3.65 0-2.85-1.6-4.7-4.2-4.7Z"
            fill="#1A1D17"
            stroke="#F5F7F2"
            strokeWidth="1.45"
          />
          <ellipse cx="12" cy="14.9" rx="3.7" ry="4" fill="#F5F7F2" />
          <circle cx="10.6" cy="7.4" r="0.85" fill="#F5F7F2" />
          <circle cx="13.4" cy="7.4" r="0.85" fill="#F5F7F2" />
          <path
            d="M10.4 9.55c.95.65 2.25.65 3.2 0L12 11.1l-1.6-1.55Z"
            fill="#FCC624"
          />
          <ellipse cx="8.7" cy="20.1" rx="2.1" ry="1.05" fill="#FCC624" />
          <ellipse cx="15.3" cy="20.1" rx="2.1" ry="1.05" fill="#FCC624" />
        </svg>
      );

    case 'Git':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M20.7 11.15 12.85 3.3a1.2 1.2 0 0 0-1.7 0L9.5 4.95l2.1 2.1a1.45 1.45 0 0 1 1.84 1.85l2.02 2.02a1.45 1.45 0 1 1-.87.87L12.7 9.9v5.02a1.45 1.45 0 1 1-1.2-.04V9.78a1.45 1.45 0 0 1-.78-1.9L8.62 5.8l-5.32 5.33a1.2 1.2 0 0 0 0 1.7l7.85 7.85a1.2 1.2 0 0 0 1.7 0l7.85-7.85a1.2 1.2 0 0 0 0-1.68Z"
            fill="#F05032"
          />
        </svg>
      );

    case 'GitHub':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.2C6.48 2.2 2 6.68 2 12.2c0 4.42 2.87 8.17 6.84 9.5.5.08.68-.22.68-.48 0-.24-.01-.87-.01-1.71-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02A9.58 9.58 0 0 1 12 6.84c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85 0 1.34-.01 2.42-.01 2.75 0 .27.18.58.69.48A10.01 10.01 0 0 0 22 12.2C22 6.68 17.52 2.2 12 2.2Z"
            fill="#F5F7F2"
          />
        </svg>
      );

    case 'GitHub Actions':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <circle
            cx="7"
            cy="7"
            r="3.2"
            fill="#2088FF"
            fillOpacity="0.22"
            stroke="#2088FF"
            strokeWidth="1.55"
          />
          <circle cx="7" cy="7" r="1.2" fill="#2088FF" />
          <circle
            cx="7"
            cy="17"
            r="3.2"
            fill="#2088FF"
            fillOpacity="0.22"
            stroke="#2088FF"
            strokeWidth="1.55"
          />
          <circle
            cx="17"
            cy="12"
            r="3.5"
            fill="#2088FF"
            fillOpacity="0.25"
            stroke="#2088FF"
            strokeWidth="1.55"
          />
          <path d="m16.1 10.6 2.4 1.4-2.4 1.4v-2.8Z" fill="#58A6FF" />
          <path
            d="M7 10.2v3.6M10.2 7h1.6c1.5 0 2.4.9 2.4 2.3v.4c0 1.3.8 2.3 2.1 2.3"
            stroke="#58A6FF"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'Bash':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="2.5"
            y="4"
            width="19"
            height="16"
            rx="3"
            fill="#151813"
            stroke="#4EAA25"
            strokeWidth="1.45"
          />
          <path
            d="m6.8 9.2 3.1 2.6-3.1 2.6"
            stroke="#B8FF00"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M11.8 14.8h5"
            stroke="#F5F7F2"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'CI/CD':
    default:
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M19.5 12a7.5 7.5 0 0 1-13 5.1"
            stroke="#B8FF00"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M4.5 12a7.5 7.5 0 0 1 13-5.1"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M17.5 4.1v3.1h-3.1"
            stroke="#38BDF8"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 19.9v-3.1h3.1"
            stroke="#B8FF00"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.1" fill="#B8FF00" />
        </svg>
      );
  }
};
