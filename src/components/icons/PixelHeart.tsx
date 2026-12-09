interface PixelHeartProps {
  className?: string;
}

/**
 * Crisp 7x6 vector pixel-art heart matching the retro pixel aesthetic
 * of the PixelCat header icon.
 */
export function PixelHeart({ className = 'h-4 w-4' }: PixelHeartProps) {
  return (
    <svg
      viewBox="0 0 7 6"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      className={className}
      aria-hidden="true"
    >
      {/* Row 0 */}
      <rect x="1" y="0" width="2" height="1" fill="#EF4444" />
      <rect x="4" y="0" width="2" height="1" fill="#EF4444" />
      {/* Row 1 */}
      <rect x="0" y="1" width="7" height="1" fill="#EF4444" />
      <rect x="1" y="1" width="1" height="1" fill="#FCA5A5" />
      {/* Row 2 */}
      <rect x="0" y="2" width="7" height="1" fill="#EF4444" />
      <rect x="6" y="2" width="1" height="1" fill="#DC2626" />
      {/* Row 3 */}
      <rect x="1" y="3" width="5" height="1" fill="#EF4444" />
      <rect x="5" y="3" width="1" height="1" fill="#DC2626" />
      {/* Row 4 */}
      <rect x="2" y="4" width="3" height="1" fill="#EF4444" />
      <rect x="4" y="4" width="1" height="1" fill="#DC2626" />
      {/* Row 5 */}
      <rect x="3" y="5" width="1" height="1" fill="#DC2626" />
    </svg>
  );
}
