"use client";
import { ArrowRight } from "@phosphor-icons/react";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary";
  showArrow?: boolean;
  className?: string;
}

export default function Button({ children, href, onClick, variant = "primary", showArrow, className = "" }: ButtonProps) {
  const base = "inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-sm font-medium transition-all duration-200";
  const styles = {
    primary: "bg-zinc-950 text-white hover:bg-zinc-800",
    secondary: "bg-white text-zinc-900 border border-zinc-200 hover:bg-zinc-50",
  };

  const content = (
    <>
      {children}
      {showArrow && <ArrowRight size={14} weight="bold" />}
    </>
  );

  if (href) return <a href={href} className={`${base} ${styles[variant]} ${className}`}>{content}</a>;
  return <button onClick={onClick} className={`${base} ${styles[variant]} ${className}`}>{content}</button>;
}
