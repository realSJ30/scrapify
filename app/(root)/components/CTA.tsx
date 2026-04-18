import { Button, Container } from "@/components/ui";

export function CTA() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-surface-raised px-8 py-16 text-center sm:px-16">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,var(--color-brand-ring),transparent_60%)]"
          />

          <h2 className="mx-auto max-w-2xl text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="text-fg">Start scraping in </span>
            <span className="text-brand">minutes</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base text-fg-muted sm:text-lg">
            Point Scrapyfi at any domain, define your fields, and export clean
            JSON on your schedule. No code required.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/signup" size="lg">
              Sign up for free
            </Button>
            <Button href="#features" variant="secondary" size="lg">
              See features
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
