import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type LinkButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "dark" | "outline";
  className?: string;
};

export function LinkButton({ href, children, variant = "primary", className = "" }: LinkButtonProps) {
  return (
    <Link className={`button button-${variant} ${className}`} href={href}>
      <span>{children}</span>
      <ArrowUpRight aria-hidden="true" />
    </Link>
  );
}
