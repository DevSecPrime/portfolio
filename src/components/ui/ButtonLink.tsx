import Link from "next/link";
import type { ReactNode } from "react";

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "solid" | "outline";
};

const base =
  "inline-flex min-h-12 items-center justify-center border-2 px-6 py-2 font-bold transition-colors duration-200";

const variants = {
  solid: "border-paper bg-paper text-ink hover:border-flame hover:bg-flame",
  outline: "border-paper/60 text-paper hover:border-paper hover:bg-paper hover:text-ink",
};

export function ButtonLink({ href, children, variant = "solid" }: ButtonLinkProps) {
  return (
    <Link href={href} className={`${base} ${variants[variant]}`}>
      {children}
    </Link>
  );
}
