"use client";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import EyebrowBadge from "@/components/ui/EyebrowBadge";

const steps = [
  { num: "01", title: "Discover", desc: "We start by understanding your users, goals, and constraints. No assumptions — just research and listening." },
  { num: "02", title: "Design", desc: "High-fidelity concepts with motion prototypes. You see exactly what you're getting before we write a line of code." },
  { num: "03", title: "Build", desc: "Production-quality code, performance-hardened, responsive across all devices. Ship fast, iterate faster." },
];

export default function ProcessMethodology() {
  return (
    <section className="px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <AnimatedSection className="mb-16">
          <AnimatedItem><EyebrowBadge>How we work</EyebrowBadge></AnimatedItem>
          <AnimatedItem>
            <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tighter max-w-[22ch]">
              A process built for speed without shortcuts
            </h2>
          </AnimatedItem>
        </AnimatedSection>

        <AnimatedSection className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {steps.map((step, i) => (
            <AnimatedItem key={i}>
              <div className="card-surface p-7 h-full">
                <span className="text-4xl font-semibold font-mono text-zinc-100">{step.num}</span>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-zinc-900">{step.title}</h3>
                <p className="mt-3 text-sm text-zinc-500 leading-relaxed">{step.desc}</p>
                <div className="mt-6 h-0.5 w-12 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full" />
              </div>
            </AnimatedItem>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
