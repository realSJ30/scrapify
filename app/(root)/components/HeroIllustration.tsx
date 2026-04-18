import Image from "next/image";

export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <Image
        src="/assets/hero-illustration.png"
        alt="Scrapyfi harvests structured data from web sources into multiple export formats"
        width={1536}
        height={1024}
        priority
        className="h-auto w-full"
      />
    </div>
  );
}
