import Image from "next/image";

type LogoProps = {
  className?: string;
  /** Show the full wordmark lockup (default) or the compact icon only. */
  showText?: boolean;
  /** Rendered height in pixels. */
  size?: number;
};

// Intrinsic dimensions of the trimmed logo asset (public/logo/bena-logo.jpg).
const LOGO_RATIO = 920 / 383;

export function BenaLogo({ className, showText = true, size = 34 }: LogoProps) {
  if (!showText) {
    return (
      <Image
        src="/logo/bena-icon.png"
        alt="BENA"
        width={size}
        height={size}
        priority
        className={`h-auto w-auto rounded-lg ${className ?? ""}`}
        style={{ height: size, width: size }}
      />
    );
  }

  return (
    <Image
      src="/logo/bena-logo.jpg"
      alt="BENA — Plateforme numérique agricole"
      width={Math.round(size * LOGO_RATIO)}
      height={size}
      priority
      className={`w-auto ${className ?? ""}`}
      style={{ height: size, width: "auto" }}
    />
  );
}
