import type { ComponentPropsWithoutRef, ReactNode } from "react";
import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
};

type ButtonAsButton = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & {
    href?: never;
  };

type ButtonAsLink = CommonProps & {
  href: string;
} & Omit<ComponentPropsWithoutRef<"a">, keyof CommonProps | "href">;

type ButtonProps = ButtonAsButton | ButtonAsLink;

const base =
  "inline-flex items-center justify-center font-semibold rounded-pill transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-surface focus-visible:ring-brand disabled:opacity-60 disabled:cursor-not-allowed";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand text-surface hover:bg-brand-hover",
  secondary:
    "bg-surface-raised text-fg border border-border hover:border-border-strong",
  ghost: "bg-transparent text-fg hover:text-brand",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-7 text-base",
};

function buildClasses({
  variant = "primary",
  size = "md",
  className = "",
}: Pick<CommonProps, "variant" | "size" | "className">) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className}`;
}

export function Button(props: ButtonProps) {
  if ("href" in props && props.href !== undefined) {
    const { href, variant, size, className, children, ...rest } = props;
    return (
      <Link
        href={href}
        className={buildClasses({ variant, size, className })}
        {...rest}
      >
        {children}
      </Link>
    );
  }

  const { variant, size, className, children, ...rest } =
    props as ButtonAsButton;
  return (
    <button
      className={buildClasses({ variant, size, className })}
      {...rest}
    >
      {children}
    </button>
  );
}
