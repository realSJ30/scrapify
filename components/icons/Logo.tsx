import Image from "next/image";

type LogoProps = {
  className?: string;
  priority?: boolean;
};

export function LogoMark({ className = "" }: LogoProps) {
  return (
    <Image
      src="/brand/scrapify-icon.svg"
      alt="Scrapify icon"
      width={64}
      height={64}
      className={className}
    />
  );
}

export function Wordmark({ className = "", priority = false }: LogoProps) {
  return (
    <Image
      src="/brand/scrapify-logo-dark.svg"
      alt="Scrapify"
      width={560}
      height={160}
      priority={priority}
      className={`h-10 w-auto ${className}`}
    />
  );
}
