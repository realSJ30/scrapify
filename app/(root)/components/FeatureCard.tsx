import type { ReactNode } from "react";

export type FeatureCardProps = {
  title: string;
  highlight: string;
  description: string;
  preview: ReactNode;
};

export function FeatureCard({
  title,
  highlight,
  description,
  preview,
}: FeatureCardProps) {
  return (
    <article className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-12">
      <div className="relative shrink-0 lg:w-1/2">
        <div className="absolute -left-4 top-4 z-0 h-full w-full rotate-[-6deg] rounded-2xl bg-gradient-to-br from-brand to-accent-magenta opacity-90" />

        <div className="relative z-10 rotate-[2deg] rounded-xl bg-surface-raised p-4 shadow-2xl">
          {preview}
        </div>
      </div>

      <div className="lg:w-1/2">
        <h3 className="text-2xl font-bold sm:text-3xl">
          <span className="text-fg">{title} </span>
          <span className="text-brand">{highlight}</span>
        </h3>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-fg-muted sm:text-base">
          {description}
        </p>
      </div>
    </article>
  );
}
