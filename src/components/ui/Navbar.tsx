"use client";
import { useEffect, useState } from "react";
import Button from "./Button";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 flex items-center justify-between gap-8 rounded-2xl px-5 py-3 transition-all duration-300 w-[calc(100%-2rem)] max-w-5xl ${
      scrolled
        ? "bg-black/70 backdrop-blur-xl border border-white/15 shadow-lg"
        : "bg-white/40 backdrop-blur-2xl border border-white/30"
    }`}>
      <span className={`text-sm font-semibold tracking-tight ${scrolled ? "text-white" : "text-zinc-900"}`}>
        Studio.
      </span>
      <div className={`hidden md:flex items-center gap-6 text-xs font-medium ${scrolled ? "text-zinc-300" : "text-zinc-600"}`}>
        {["Work", "Services", "Process", "About"].map(link => (
          <a key={link} href="#" className="hover:opacity-70 transition-opacity">{link}</a>
        ))}
      </div>
      <Button variant={scrolled ? "secondary" : "primary"} showArrow>Get in touch</Button>
    </nav>
  );
}
