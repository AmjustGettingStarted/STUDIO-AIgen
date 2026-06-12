"use client";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import Button from "@/components/ui/Button";
import CpuArchitecture from "@/components/ui/CpuArchitecture";

export default function FinalCTA() {
  return (
    <section className="px-6 py-32 md:px-8 md:py-40 bg-zinc-950 overflow-hidden relative">
      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[600px] rounded-full bg-indigo-500/5 blur-3xl" />
      </div>

      <div className="mx-auto max-w-[1400px] relative">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <AnimatedItem>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-[10px] font-medium tracking-wider text-zinc-400 uppercase mb-6">
                ✦ Let's build something
              </span>
            </AnimatedItem>
            <AnimatedItem>
              <h2 className="text-4xl md:text-6xl font-semibold tracking-tighter text-white leading-[1.05] max-w-[18ch]">
                Ready to make something that moves?
              </h2>
            </AnimatedItem>
            <AnimatedItem>
              <p className="mt-6 text-lg text-zinc-400 leading-relaxed max-w-[42ch]">
                Tell us what you're building. We'll tell you how we'd make it unforgettable.
              </p>
            </AnimatedItem>
            <AnimatedItem>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button showArrow>Start a project</Button>
                <Button variant="secondary">See our work</Button>
              </div>
            </AnimatedItem>
          </AnimatedSection>

          <AnimatedSection>
            <AnimatedItem>
              <div className="card-surface p-10 flex flex-col items-center gap-6">
                <p className="text-xs font-mono text-zinc-400 tracking-widest uppercase">System architecture</p>
                <CpuArchitecture />
                <div className="flex gap-3 flex-wrap justify-center">
                  {["Next.js", "Framer Motion", "Lenis", "Canvas API"].map(tag => (
                    <span key={tag} className="rounded-full bg-zinc-100 px-2.5 py-1 text-[10px] font-medium text-zinc-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedItem>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
