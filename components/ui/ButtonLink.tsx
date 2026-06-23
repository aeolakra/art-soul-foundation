import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  children: ReactNode;
  href: string;
  icon?: ReactNode;
  variant?: "primary" | "secondary" | "light" | "gold";
  className?: string;
};

const variants = {
  primary: "button-link-primary",
  secondary: "button-link-secondary",
  light: "button-link-light",
  gold: "button-link-gold"
};

export function ButtonLink({
  children,
  href,
  icon,
  variant = "primary",
  className = ""
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-md px-5 text-sm font-bold transition duration-300 focus-visible:outline focus-visible:outline-2 ${variants[variant]} ${className}`}
    >
      <span>{children}</span>
      {icon}
    </Link>
  );
}
