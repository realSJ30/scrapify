import { Container } from "@/components/ui";
import { HeroIllustration } from "./HeroIllustration";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32">
      <Container className="flex flex-col items-center text-center">
        <h1 className="max-w-3xl font-sans text-4xl font-black tracking-tight sm:text-5xl lg:text-display-lg">
          <span className="text-brand">Scrape Smarter</span>
          <br />
          <span className="text-fg">Not Harder</span>
        </h1>

        <p className="mt-6 max-w-xl text-base text-fg-muted sm:text-lg">
          Turn websites into structured data. Simple, fast, and reliable scraping in one place.
        </p>

        <div className="mt-16 w-full">
          <HeroIllustration />
        </div>
      </Container>
    </section>
  );
}
