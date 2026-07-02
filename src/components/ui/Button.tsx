"use client";

import Link from "next/link";
import { ReactNode, useRef } from "react";
import clsx from "clsx";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  external?: boolean;
  icon?: ReactNode;
};

/** Premium CTA button with a very subtle magnetic hover — never aggressive. */
export default function Button({
  href,
  children,
  variant = "primary",
  className,
  external,
  icon,
}: ButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);

  const onMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = ref.current;
    if (!el || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    el.style.transform = `translate(${x * 0.08}px, ${y * 0.16}px)`;
  };
  const onMouseLeave = () => {
    if (ref.current) ref.current.style.transform = "translate(0,0)";
  };

  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[0.95rem] font-semibold tracking-wide transition-[transform,background-color,color,border-color] duration-300 ease-[cubic-bezier(.16,1,.3,1)] will-change-transform";

  const styles = {
    primary:
      "bg-[var(--color-cream-100)] text-[var(--color-ink)] hover:bg-[var(--color-caramel-400)]",
    secondary:
      "border border-[var(--color-latte-300)]/40 text-[var(--color-cream-100)] hover:border-[var(--color-caramel-400)] hover:bg-[var(--color-caramel-400)]/10",
    ghost: "text-[var(--color-cream-100)] underline underline-offset-4 decoration-[var(--color-caramel-400)]/60 hover:decoration-[var(--color-caramel-400)]",
  };

  return (
    <Link
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={clsx(base, styles[variant], className)}
    >
      {icon}
      {children}
    </Link>
  );
}
