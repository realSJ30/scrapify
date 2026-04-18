import Link from "next/link";
import { Button, Container } from "@/components/ui";
import { Wordmark } from "@/components/icons";

const primaryLinks = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "About", href: "#about" },
];

const utilityLinks = [
  { label: "Contact", href: "#contact" },
  { label: "Login", href: "/login" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-surface/80 backdrop-blur">
      <Container as="nav" className="flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label="Scrapyfi home">
          <Wordmark />
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {primaryLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm font-medium text-fg-muted transition-colors hover:text-fg"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-6 md:flex">
          {utilityLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-fg-muted transition-colors hover:text-fg"
            >
              {link.label}
            </Link>
          ))}
          <Button href="/signup" size="sm">
            Sign up for free
          </Button>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-fg md:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            className="h-6 w-6"
          >
            <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
          </svg>
        </button>
      </Container>
    </header>
  );
}
