import { LogoMark } from "@/components/icons";

const formats = [
  { label: "CSV", id: "csv" },
  { label: "JSON", id: "json" },
  { label: "API", id: "api" },
  { label: "XLSX", id: "xlsx" },
];

export function HeroIllustration() {
  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-40 [background-image:linear-gradient(var(--color-border)_1px,transparent_1px),linear-gradient(90deg,var(--color-border)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      <div className="grid grid-cols-3 items-center gap-4 sm:gap-8">
        <SourcePanel align="left" />

        <div className="flex items-center justify-center">
          <div className="relative flex h-28 w-28 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-hover shadow-[0_0_60px_var(--color-brand-ring)] sm:h-36 sm:w-36">
            <LogoMark className="h-14 w-14 sm:h-20 sm:w-20" />
          </div>
        </div>

        <SourcePanel align="right" />
      </div>

      <ul className="mt-10 flex items-center justify-center gap-3 sm:gap-4">
        {formats.map((format) => (
          <li
            key={format.id}
            className="flex h-14 w-14 flex-col items-center justify-center gap-0.5 rounded-lg border border-border bg-surface-raised text-[10px] font-semibold uppercase tracking-wider text-fg-muted sm:h-16 sm:w-16"
          >
            <FormatIcon />
            <span>{format.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SourcePanel({ align }: { align: "left" | "right" }) {
  return (
    <div
      className={`rounded-lg border border-border bg-surface-raised/80 p-3 shadow-lg ${
        align === "left" ? "rotate-[-4deg]" : "rotate-[4deg]"
      }`}
    >
      <div className="mb-2 flex gap-1">
        <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
        <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
        <span className="h-1.5 w-1.5 rounded-full bg-border-strong" />
      </div>
      <div className="space-y-1.5">
        <span className="block h-1.5 w-3/4 rounded-full bg-border-strong" />
        <span className="block h-1.5 w-1/2 rounded-full bg-border-strong" />
        <span className="block h-1.5 w-5/6 rounded-full bg-brand/60" />
        <span className="block h-1.5 w-2/3 rounded-full bg-border-strong" />
      </div>
    </div>
  );
}

function FormatIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      className="h-4 w-4"
      aria-hidden
    >
      <path d="M7 3h7l4 4v14H7z" strokeLinejoin="round" />
      <path d="M14 3v4h4" strokeLinejoin="round" />
    </svg>
  );
}
