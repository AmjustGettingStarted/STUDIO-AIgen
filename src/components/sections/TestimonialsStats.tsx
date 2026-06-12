"use client";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import EyebrowBadge from "@/components/ui/EyebrowBadge";

const stats = [
  { value: "120+", label: "Projects shipped" },
  { value: "98%", label: "Client satisfaction" },
  { value: "4.8★", label: "Average rating" },
  { value: "12x", label: "Average ROI" },
];

const testimonials = [
  {
    quote: "The scroll animation they built stopped our bounce rate cold. Visitors who reach the hero stay 3× longer.",
    author: "Alex Chen",
    role: "Head of Product, Versa",
  },
  {
    quote: "Most agencies promise premium and deliver templates. Studio actually delivered something we've never seen before.",
    author: "Sara Kim",
    role: "Founder, Drift Labs",
  },
  {
    quote: "Ship velocity was insane. We went from brief to live in 3 weeks without sacrificing an ounce of quality.",
    author: "Marcus Webb",
    role: "CTO, Forma",
  },
];

export default function TestimonialsStats() {
  return (
    <section className="px-6 py-24 md:px-8 md:py-32 bg-zinc-950">
      <div className="mx-auto max-w-[1400px]">
        <AnimatedSection className="mb-16">
          <AnimatedItem><EyebrowBadge>Social proof</EyebrowBadge></AnimatedItem>
          <AnimatedItem>
            <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tighter text-white max-w-[22ch]">
              Trusted by builders who care about craft
            </h2>
          </AnimatedItem>
        </AnimatedSection>

        {/* Stats */}
        <AnimatedSection className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-12">
          {stats.map((s, i) => (
            <AnimatedItem key={i}>
              <div className="card-surface p-6 text-center">
                <p className="text-3xl font-semibold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">
                  {s.value}
                </p>
                <p className="mt-1 text-xs text-zinc-500">{s.label}</p>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedSection>

        {/* Testimonials */}
        <AnimatedSection className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <AnimatedItem key={i}>
              <div className="card-surface p-7 h-full flex flex-col justify-between gap-6">
                <p className="text-sm text-zinc-600 leading-relaxed">"{t.quote}"</p>
                <div>
                  <p className="text-sm font-semibold text-zinc-900">{t.author}</p>
                  <p className="text-xs text-zinc-400 mt-0.5">{t.role}</p>
                </div>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
