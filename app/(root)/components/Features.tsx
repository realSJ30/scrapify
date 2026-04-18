import { Container } from "@/components/ui";
import { FeatureCard, type FeatureItem } from "./FeatureCard";

const features: FeatureItem[] = [
  {
    id: "instagram",
    title: "Instagram",
    highlight: "Post Scraper",
    description:
      "Pull profiles, captions, engagement counts, and media URLs from any public Instagram account.",
    specs: [
      { label: "Source", value: "Profiles" },
      { label: "Depth", value: "Posts" },
      { label: "Export", value: "JSON" },
      { label: "Schedule", value: "Live" },
    ],
    preview: <InstagramPreview />,
  },
  {
    id: "ecommerce",
    title: "E-commerce",
    highlight: "Listings",
    description:
      "Monitor prices, stock, and product details across storefronts. Schedule runs and export clean JSON.",
    specs: [
      { label: "Source", value: "Stores" },
      { label: "Fields", value: "Custom" },
      { label: "Export", value: "CSV" },
      { label: "Runs", value: "Cron" },
    ],
    preview: <ProductPreview />,
  },
  {
    id: "jobs",
    title: "Job",
    highlight: "Boards",
    description:
      "Aggregate open roles across platforms with titles, salaries, locations, and timestamps.",
    specs: [
      { label: "Source", value: "Boards" },
      { label: "Depth", value: "Roles" },
      { label: "Export", value: "API" },
      { label: "Filter", value: "Rules" },
    ],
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

        <div className="mt-16">
          <FeatureCard items={features} />
        </div>
      </Container>
    </section>
  );
}

function InstagramPreview() {
  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center gap-2">
        <span className="h-5 w-5 rounded-full bg-gradient-to-br from-brand to-accent-pink" />
        <div className="flex flex-col leading-none">
          <span className="text-[10px] font-semibold text-fg">scrapyfi</span>
          <span className="text-[8px] text-fg-subtle">Dublin, Ireland</span>
        </div>
      </div>
      <div className="flex-1 rounded bg-gradient-to-br from-surface-muted to-border-strong" />
      <div className="flex gap-2 text-fg-muted">
        <DotIcon />
        <DotIcon />
        <DotIcon />
      </div>
    </div>
  );
}

function ProductPreview() {
  return (
    <div className="grid h-full grid-cols-2 gap-2">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col gap-1 rounded border border-border bg-surface-raised p-1.5"
        >
          <div className="aspect-square rounded bg-surface-muted" />
          <div className="h-0.5 w-2/3 rounded-full bg-border-strong" />
          <div className="h-0.5 w-1/2 rounded-full bg-brand/80" />
        </div>
      ))}
    </div>
  );
}

function JobPreview() {
  return (
    <div className="flex h-full flex-col gap-1.5">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-2 rounded border border-border bg-surface-raised p-1.5"
        >
          <div className="h-3 w-3 rounded bg-brand/80" />
          <div className="flex-1 space-y-1">
            <div className="h-0.5 w-2/3 rounded-full bg-border-strong" />
            <div className="h-0.5 w-1/3 rounded-full bg-surface-muted" />
          </div>
          <div className="h-2 w-6 rounded-full bg-surface-muted" />
        </div>
      ))}
    </div>
  );
}

function DotIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-3 w-3"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden
    >
      <circle cx="12" cy="12" r="9" />
    </svg>
  );
}
