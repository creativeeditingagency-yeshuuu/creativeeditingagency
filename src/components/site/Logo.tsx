import logo from "@/assets/logo.png.asset.json";

/**
 * The original uploaded logo, unaltered. It is shown in a 2:1 frame that trims only the
 * empty padding above and below the wordmark, and "darken" blending lets its light
 * backdrop sit naturally on the beige page.
 */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <img
      src={logo.url}
      alt="Creative Editing Agency"
      width={1920}
      height={960}
      className={`aspect-[2/1] object-cover mix-blend-darken ${className}`}
    />
  );
}
