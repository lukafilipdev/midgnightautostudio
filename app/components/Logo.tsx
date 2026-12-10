/* eslint-disable @next/next/no-img-element -- SVG logo: next/image adds no value for vector art */
export function Logo({ className, decorative = false }: { className: string; decorative?: boolean }) {
  return (
    <img
      src="/logo.svg"
      alt={decorative ? "" : "Midnight Auto Studio"}
      width={400}
      height={113}
      decoding="async"
      className={className}
      draggable={false}
    />
  );
}
