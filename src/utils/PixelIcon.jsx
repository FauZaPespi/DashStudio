const icons = {
  user: (
    <path d="M9 2h6v2H9zm0 8h6v2H9zm6-6h2v6h-2zM7 4h2v6H7zM4 18h2v4H4zm14 0h2v4h-2zM8 14h8v2H8zm-2 2h2v2H6zm10 0h2v2h-2z"/>
  ),
  clipboard: (
    <path d="M4 6h2v14H4zm2 14h12v2H6zM18 6h2v14h-2zM6 4h2v2H6zm10 0h2v2h-2zm-6-2h4v2h-4zm0 4h4v2h-4zM8 2h2v6H8zm6 0h2v6h-2z"/>
  ),
  eye: (
    <path d="M16 20H8v-2h8v2Zm-8-2H4v-2h4v2Zm12 0h-4v-2h4v2ZM4 16H2v-2h2v2Zm10-6h-2v2h2v-2h2v4h-2v2h-4v-2H8v-4h2V8h4v2Zm8 6h-2v-2h2v2ZM2 14H0v-4h2v4Zm22 0h-2v-4h2v4ZM4 10H2V8h2v2Zm18 0h-2V8h2v2ZM8 8H4V6h4v2Zm12 0h-4V6h4v2Zm-4-2H8V4h8v2Z"/>
  ),
  checkbox: (
    <path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zM7 12h2v2H7zm2 2h2v2H9zm2-2h2v2h-2zm2-2h2v2h-2zm2-2h2v2h-2z"/>
  ),
  settings: (
    <>
      <path d="M9 0h6v2H9zm6 24H9v-2h6zM0 15V9h2v6zm24-6v6h-2V9zM9 2h2v4H9zm6 20h-2v-4h2zM2 15v-2h4v2zm20-6v2h-4V9zm-9-7h2v4h-2zm-2 20H9v-4h2zM2 11V9h4v2zm20 2v2h-4v-2zM7 4h2v2H7zm10 0h-2v2h2zm0 16h-2v-2h2zM7 20h2v-2H7zM2 2h5v2H2zm20 0h-5v2h5zm0 20h-5v-2h5zM2 22h5v-2H2z"/>
      <path d="M2 2h2v5H2zm20 0h-2v5h2zm0 20h-2v-5h2zM2 22h2v-5H2zM4 7h2v2H4zm16 0h-2v2h2zm0 10h-2v-2h2zM4 17h2v-2H4zm6-9h4v2h-4zm0 6h4v2h-4zm-2-4h2v4H8zm6 0h2v4h-2z"/>
    </>
  ),
  file: (
    <>
      <path d="M6 4H4v16h2zm10-2H6v2h10zm4 4h-2v14h2zm-2 14H6v2h12zM16 4h2v2h-2zm-4 0h2v6h-2z"/>
      <path d="M12 8h6v2h-6z"/>
    </>
  ),
  terminal: (
    <path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zM6 16h2v2H6zm2-2h2v2H8zm-2-2h2v2H6z"/>
  ),
  chart: (
    <path d="M4 2h16v2H4zm0 18h16v2H4zM2 4h2v16H2zm18 0h2v16h-2zM7 11h2v6H7zm4-4h2v10h-2zm4 6h2v4h-2z"/>
  ),
  search: (
    <path d="M10 2h4v2h-4zm4 2h2v2h-2zm2 2h2v4h-2zm-10 0H6V4h2zm-2-2H4v2H2V4h4zm-4 6H2v4h2zm2 4H4v2h2zm2 2H6v2h4v-2H8zm4 0v2h2v-2h-2zm2-2h2v-2h2v2h-2v2h-2v2h-2v-2h2v-2zm2-2h2v-2h-2v2z"/>
  ),
  close: (
    <path d="M4 4h2v2H4zm2 2h2v2H6zm2 2h2v2H8zm2 2h2v2h-2zm2-2h2v2h-2zm2-2h2v2h-2zm2-2h2v2h-2zM8 14h2v2H8zm-4 4h2v2H4zm2-2h2v2H6zm8 2h2v2h-2zm-2-2h2v2h-2z"/>
  ),
  info: (
    <path d="M9 2h6v2H9zm6 2h2v2h-2zM7 4h2v2H7zM5 6h2v2H5zm14 0h-2v2h2zm-2 2h-2v2h2zm0 8h2v2h-2zM5 16h2v-2H5zm2-6H5v6h2zm12 0h-2v6h2zM9 20h6v2H9zM7 18h2v2H7zm8 0h2v2h-2zM11 8h2v8h-2zm-2 2H7v2h2v-2zm4 0h2v2h-2z"/>
  ),
  warning: (
    <path d="M11 2h2v2h-2zm2 2h2v2h-2zM9 4H7v2h2zm4 4h2V6h-2zm-6 0H7V6H5v2h2zm-4 4H3v2h2zm14-4h-2v4h2zm-2 4h2v2h-2zM3 12H1v2h2zm18 0h-2v2h2zm-2 2h2v2h-2zM1 14h2v2H1zm20 0h-2v4h-2v2h4zm-4 4H3v2h14zm-16 0H1v2h2zM11 6h2v6h-2zm0 8h2v2h-2z"/>
  ),
  check: (
    <path d="M2 12h2v2H2zm2 2h2v2H4zm2 2h2v2H6zm2-2h2v2H8zm2-2h2v2h-2zm2-2h2v2h-2zm2-2h2v2h-2zm2-2h2v2h-2z"/>
  ),
};

export function PixelIcon({ name, className = '', size = 24, style = {} }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      fill="currentColor"
      viewBox="0 0 24 24"
      className={`pixel-icon ${className}`}
      style={{ imageRendering: 'pixelated', ...style }}
    >
      {icons[name] || icons.file}
    </svg>
  );
}
