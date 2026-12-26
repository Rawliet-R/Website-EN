// components/Icon.js
// Kumpulan ikon SVG inline supaya tidak menambah dependency & tetap ringan.

const paths = {
  instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10 9.5l5 2.5-5 2.5z" fill="currentColor" />
    </>
  ),
  tiktok: (
    <path d="M14 3v9.6a3.4 3.4 0 1 1-2.4-3.26V6.2a6 6 0 1 0 5.4 5.97V9.4a5.6 5.6 0 0 0 3 .87V7.1a3.6 3.6 0 0 1-3-1.6A3.7 3.7 0 0 1 16.4 3H14Z" />
  ),
  facebook: (
    <path d="M14 22v-8h2.7l.4-3.2H14V8.7c0-.92.26-1.55 1.58-1.55H17.2V4.27C16.9 4.23 15.93 4.14 14.8 4.14c-2.34 0-3.94 1.43-3.94 4.05v2.61H8.2V14h2.66v8H14Z" fill="currentColor" stroke="none" />
  ),
  mail: (
    <>
      <rect x="3.5" y="5" width="17" height="14" rx="2.2" />
      <path d="M4.2 6.4 12 12.4l7.8-6" />
    </>
  ),
  whatsapp: (
    <path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.65-1.18A9 9 0 1 0 12 3Zm0 1.8a7.2 7.2 0 0 1 6.06 11.07l-.21.34.84 3.05-3.1-.8-.34.2A7.2 7.2 0 1 1 12 4.8Zm-2.7 3.36c-.18 0-.47.07-.72.34-.24.27-.94.91-.94 2.23 0 1.31.96 2.58 1.1 2.76.13.18 1.86 2.92 4.6 4 2.27.9 2.73.72 3.22.68.5-.04 1.6-.65 1.83-1.29.22-.63.22-1.17.16-1.29-.07-.12-.25-.19-.5-.32-.27-.13-1.6-.79-1.85-.88-.25-.09-.43-.13-.6.13-.18.27-.7.88-.86 1.06-.16.18-.31.2-.58.07-.27-.13-1.13-.42-2.16-1.34-.8-.71-1.34-1.6-1.5-1.86-.16-.27-.02-.42.12-.55.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.34-.02-.47-.07-.13-.6-1.47-.83-2-.21-.51-.43-.45-.6-.45Z" fill="currentColor" stroke="none" />
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3" />
      <path d="M3.5 19c0-3 2.5-5 5.5-5s5.5 2 5.5 5" />
      <circle cx="17" cy="9" r="2.4" />
      <path d="M15.5 14.2c2.2.2 4.5 1.7 4.5 4.3" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.2C5.4 4.4 7.2 4 9 4c1.5 0 3 .3 4 .9 1-.6 2.5-.9 4-.9 1.8 0 3.6.4 5 1.2" />
      <path d="M4 5.2v13.6c1.4-.8 3.2-1.2 5-1.2s3.6.4 5 1.2c1.4-.8 3.2-1.2 5-1.2s3.6.4 5 1.2V5.2" />
      <path d="M14 5.9v13.6" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3.5 21 8l-9 4.5L3 8l9-4.5Z" />
      <path d="M3 12.5 12 17l9-4.5" />
      <path d="M3 16.5 12 21l9-4.5" />
    </>
  ),
  cards: (
    <>
      <rect x="6" y="4" width="13" height="16" rx="2" transform="rotate(6 12 12)" opacity="0.35" />
      <rect x="5" y="4" width="13" height="16" rx="2" />
    </>
  ),
  kanji: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 9h8M12 5v14M8 15h8" />
    </>
  ),
  check: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M8.2 12.4 11 15l5-6" />
    </>
  ),
  map: (
    <>
      <path d="M9 5 4 7v12l5-2 6 2 5-2V5l-5 2-6-2Z" />
      <path d="M9 5v12M15 7v12" />
    </>
  ),
  exam: (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="2" />
      <path d="M8.5 8h7M8.5 11.5h7M8.5 15h4.5" />
    </>
  ),
  chart: (
    <>
      <path d="M4 20V4" />
      <path d="M4 20h16" />
      <rect x="7" y="13" width="2.6" height="7" fill="currentColor" stroke="none" />
      <rect x="12" y="9" width="2.6" height="11" fill="currentColor" stroke="none" />
      <rect x="17" y="6" width="2.6" height="14" fill="currentColor" stroke="none" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9s1.3-6.3 3.8-9z" />
    </>
  ),
  android: (
    <path d="M6.5 9.5v6c0 .6.5 1 1 1h9c.55 0 1-.4 1-1v-6h-11Zm.3-1.6 1.4-2.1M16.2 5.8l1.4 2.1M9 8.4V7M15 8.4V7M9 18.2v1.6a1.4 1.4 0 0 0 2.8 0v-1.6M12.2 18.2v1.6a1.4 1.4 0 0 0 2.8 0v-1.6M6 9.5H4.6v5.4H6M18 9.5h1.4v5.4H18" fill="none" />
  ),
  windows: (
    <path d="M3 5.5 10.4 4.4V11H3V5.5ZM11.3 4.3 21 3v8H11.3V4.3ZM3 12h7.4v6.6L3 17.6V12Zm8.3 0H21v8l-9.7-1.4V12Z" fill="currentColor" stroke="none" />
  ),
  apple: (
    <path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.8-3.5.8-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.2 0 2-1.1 2.8-2.2.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-1-2.5-3.8ZM14 5.7c.7-.8 1.1-2 1-3.1-1 .1-2.1.6-2.8 1.4-.6.7-1.1 1.9-1 3 1.1.1 2.1-.5 2.8-1.3Z" fill="currentColor" stroke="none" />
  ),
  download: (
    <>
      <path d="M12 3v12" />
      <path d="M7 10l5 5 5-5" />
      <path d="M5 20h14" />
    </>
  ),
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  star: (
    <path d="M12 3.3 14.6 8.7 20.5 9.6 16.2 13.7 17.3 19.6 12 16.7 6.7 19.6 7.8 13.7 3.5 9.6 9.4 8.7 12 3.3Z" />
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  chevronLeft: <path d="M15 6l-6 6 6 6" />,
  chevronRight: <path d="M9 6l6 6-6 6" />,
  chevronDown: <path d="M6 9l6 6 6-6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M21 21l-4.3-4.3" />
    </>
  )
};

export default function Icon({ name, className = "w-5 h-5", strokeWidth = 1.7 }) {
  const content = paths[name];
  if (!content) return null;
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {content}
    </svg>
  );
}
