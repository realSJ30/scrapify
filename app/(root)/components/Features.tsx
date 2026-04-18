import { Container } from "@/components/ui";
import { FeatureCard, type FeatureCardProps } from "./FeatureCard";

const features: FeatureCardProps[] = [
  {
    title: "Instagram",
    highlight: "Post",
    description:
      "Pull profiles, captions, engagement counts, and media URLs from any public Instagram account. Build audience datasets in minutes.",
    preview: <InstagramPreview />,
  },
  {
    title: "E-commerce",
    highlight: "Listings",
    description:
      "Monitor prices, stock, and product details across storefronts. Schedule runs and export clean JSON ready for analysis.",
    preview: <ProductPreview />,
  },
  {
    title: "Job",
    highlight: "Boards",
    description:
      "Aggregate open roles across platforms with titles, salaries, locations, and timestamps — filtered the way you need.",
    preview: <JobPreview />,
  },
];

export function Features() {
  return (
    <section id="features" className="py-24 sm:py-32">
      <Container>
        <header className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            <span className="text-fg">Explore Our </span>
            <span className="text-brand">Powerful Scrapers</span>
          </h2>
          <p className="mt-4 text-base text-fg-muted sm:text-lg">
            Discover a range of tools designed to extract accurate and reliable
            data from various sources.
          </p>
        </header>

        <div className="mt-20 space-y-24">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className={index % 2 === 1 ? "lg:[&>article]:flex-row-reverse" : ""}
            >
              <FeatureCard {...feature} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function InstagramPreview() {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <span className="h-8 w-8 rounded-full bg-gradient-to-br from-brand to-accent-pink" />
        <div className="flex flex-col">
          <span className="text-xs font-semibold text-fg">scrapyfi</span>
          <span className="text-[10px] text-fg-subtle">Dublin, Ireland</span>
        </div>
      </div>
      <div className="aspect-square w-full rounded-md bg-gradient-to-br from-surface-muted to-border-strong" />
      <div className="flex gap-3 text-fg-muted">
        <DotIcon />
        <DotIcon />
        <DotIcon />
      </div>
      <p className="text-[10px] leading-relaxed text-fg-subtle">
        22 likes · harvest captions, likes, comments and profile metadata in one
        clean export.
      </p>
    </div>
  );
}

function ProductPreview() {
  return (
    <div className="space-y-2">
      <div className="grid grid-cols-2 gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="space-y-2 rounded-md border border-border bg-surface p-2"
          >
            <div className="aspect-square rounded bg-surface-muted" />
            <div className="h-1.5 w-3/4 rounded-full bg-border-strong" />
            <div className="h-1.5 w-1/2 rounded-full bg-brand/80" />
          </div>
        ))}
      </div>
    </div>
  );
}

function JobPreview() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 rounded-md border border-border bg-surface p-2"
        >
          <div className="h-6 w-6 rounded bg-brand/80" />
          <div className="flex-1 space-y-1">
            <div className="h-1.5 w-2/3 rounded-full bg-border-strong" />
            <div className="h-1.5 w-1/3 rounded-full bg-surface-muted" />
          </div>
          <div className="h-5 w-12 rounded-full bg-surface-muted" />
        </div>
      ))}
    </div>
  );
}

function DotIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.5}>
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}
