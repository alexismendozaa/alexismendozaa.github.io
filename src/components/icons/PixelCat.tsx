interface PixelCatProps {
  className?: string;
  blinking?: boolean;
}

/**
 * Exact 29x32 vector pixel-art reconstruction of the user's cat icon.
 * Infinite HD resolution at any display scale with zero blur.
 */
export function PixelCat({ className = 'h-11 w-11', blinking = false }: PixelCatProps) {
  return (
    <svg
      viewBox="0 0 29 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      <rect x="6" y="0" width="3" height="1" fill="currentColor" />
      <rect x="5" y="1" width="4" height="1" fill="currentColor" />
      <rect x="4" y="2" width="4" height="1" fill="currentColor" />
      <rect x="4" y="3" width="4" height="1" fill="currentColor" />
      <rect x="14" y="3" width="3" height="1" fill="currentColor" />
      <rect x="4" y="4" width="4" height="1" fill="currentColor" />
      <rect x="13" y="4" width="5" height="1" fill="currentColor" />
      <rect x="23" y="4" width="3" height="1" fill="currentColor" />
      <rect x="4" y="5" width="5" height="1" fill="currentColor" />
      <rect x="13" y="5" width="5" height="1" fill="currentColor" />
      <rect x="22" y="5" width="4" height="1" fill="currentColor" />
      <rect x="5" y="6" width="5" height="1" fill="currentColor" />
      <rect x="12" y="6" width="14" height="1" fill="currentColor" />
      <rect x="5" y="7" width="5" height="1" fill="currentColor" />
      <rect x="12" y="7" width="14" height="1" fill="currentColor" />
      <rect x="6" y="8" width="5" height="1" fill="currentColor" />
      <rect x="12" y="8" width="14" height="1" fill="currentColor" />
      <rect x="6" y="9" width="5" height="1" fill="currentColor" />
      <rect x="12" y="9" width="14" height="1" fill="currentColor" />
      <rect x="6" y="10" width="20" height="1" fill="currentColor" />
      <rect x="5" y="11" width="22" height="1" fill="currentColor" />
      <rect x="4" y="12" width="23" height="1" fill="currentColor" />
      <rect x="4" y="13" width="23" height="1" fill="currentColor" />
      <rect x="3" y="14" width="24" height="1" fill="currentColor" />
      <rect x="3" y="15" width="24" height="1" fill="currentColor" />
      <rect x="2" y="16" width="25" height="1" fill="currentColor" />
      <rect x="2" y="17" width="25" height="1" fill="currentColor" />
      <rect x="2" y="18" width="24" height="1" fill="currentColor" />
      <rect x="2" y="19" width="23" height="1" fill="currentColor" />
      <rect x="1" y="20" width="25" height="1" fill="currentColor" />
      <rect x="1" y="21" width="25" height="1" fill="currentColor" />
      <rect x="1" y="22" width="26" height="1" fill="currentColor" />
      <rect x="0" y="23" width="6" height="1" fill="currentColor" />
      <rect x="7" y="23" width="20" height="1" fill="currentColor" />
      <rect x="0" y="24" width="5" height="1" fill="currentColor" />
      <rect x="9" y="24" width="19" height="1" fill="currentColor" />
      <rect x="0" y="25" width="5" height="1" fill="currentColor" />
      <rect x="10" y="25" width="9" height="1" fill="currentColor" />
      <rect x="22" y="25" width="6" height="1" fill="currentColor" />
      <rect x="0" y="26" width="4" height="1" fill="currentColor" />
      <rect x="10" y="26" width="6" height="1" fill="currentColor" />
      <rect x="23" y="26" width="6" height="1" fill="currentColor" />
      <rect x="0" y="27" width="4" height="1" fill="currentColor" />
      <rect x="10" y="27" width="6" height="1" fill="currentColor" />
      <rect x="24" y="27" width="5" height="1" fill="currentColor" />
      <rect x="1" y="28" width="2" height="1" fill="currentColor" />
      <rect x="10" y="28" width="5" height="1" fill="currentColor" />
      <rect x="26" y="28" width="2" height="1" fill="currentColor" />
      <rect x="10" y="29" width="5" height="1" fill="currentColor" />
      <rect x="10" y="30" width="5" height="1" fill="currentColor" />
      <rect x="11" y="31" width="3" height="1" fill="currentColor" />
      {!blinking && (
        <>
        <rect x="18" y="11" width="1" height="1" fill="#FFFFFF" />
        <rect x="23" y="11" width="1" height="1" fill="#FFFFFF" />
        <rect x="18" y="12" width="1" height="1" fill="#FFFFFF" />
        <rect x="23" y="12" width="1" height="1" fill="#FFFFFF" />
        <rect x="18" y="13" width="1" height="1" fill="#FFFFFF" />
        <rect x="23" y="13" width="1" height="1" fill="#FFFFFF" />
        </>
      )}
    </svg>
  );
}
