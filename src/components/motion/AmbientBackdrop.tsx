/**
 * Non-fixed, GPU-lightweight atmospheric header tint.
 * Avoids fixed full-viewport mask-image/gradient layers that cause per-frame
 * scroll repaints on macOS/Chromium.
 */
export function AmbientBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] overflow-hidden"
      style={{
        background:
          'radial-gradient(58% 65% at 84% 12%, rgba(29, 78, 216, 0.08) 0%, rgba(29, 78, 216, 0.02) 48%, transparent 76%), radial-gradient(48% 55% at 10% 42%, rgba(180, 145, 95, 0.08) 0%, transparent 72%)',
      }}
    />
  );
}
