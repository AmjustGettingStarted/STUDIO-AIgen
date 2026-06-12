"use client";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import EyebrowBadge from "@/components/ui/EyebrowBadge";
import { OrbVisual, BarChartVisual, CubeVisual, TypewriterVisual } from "@/components/ui/NeumorphicAssets";

export default function BentoFeatures() {
  return (
    <section className="px-6 py-24 md:px-8 md:py-32 bg-zinc-950">
      <div className="mx-auto max-w-[1400px]">
        <AnimatedSection className="mb-16">
          <AnimatedItem>
            <EyebrowBadge>Capabilities</EyebrowBadge>
          </AnimatedItem>
          <AnimatedItem>
            <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tighter text-white max-w-[22ch]">
              Everything in one studio
            </h2>
          </AnimatedItem>
        </AnimatedSection>

        <AnimatedSection className="grid grid-cols-1 md:grid-cols-[2fr_3fr] gap-5">
          {/* Tall left */}
          <AnimatedItem className="flex flex-col gap-5">
            <div className="card-surface p-7 flex-1 flex flex-col justify-between min-h-[300px]">
              <div>
                <p className="text-[10px] tracking-widest text-zinc-400 uppercase mb-2">Live system</p>
                <h3 className="text-lg font-semibold tracking-tight text-zinc-900">AI-powered automation</h3>
                <p className="mt-2 text-sm text-zinc-500 leading-relaxed">Intelligent workflows that adapt in real time.</p>
              </div>
              <OrbVisual />
            </div>
          </AnimatedItem>

          {/* Right column: top + bottom */}
          <AnimatedItem className="flex flex-col gap-5">
            <div className="card-surface p-7 flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-1">
                <TypewriterVisual />
              </div>
              <div className="w-full md:w-44 card-surface-nested p-4 rounded-xl">
                <p className="text-[10px] tracking-widest text-zinc-400 uppercase mb-3">Performance</p>
                <BarChartVisual />
                <p className="mt-3 text-xs font-mono text-indigo-500">↑ 94% retention</p>
              </div>
            </div>

            <div className="card-surface p-7 flex flex-col md:flex-row gap-6 items-center">
              <div className="flex-1">
                <p className="text-[10px] tracking-widest text-zinc-400 uppercase mb-2">3D Systems</p>
                <h3 className="text-lg font-semibold tracking-tight text-zinc-900">Physics-aware motion</h3>
                <p className="mt-2 text-sm text-zinc-500 leading-relaxed">
                  From CSS 3D transforms to full WebGL — we pick the right tool for the effect.
                </p>
              </div>
              <div className="w-full md:w-40 h-40 card-surface-nested rounded-xl flex items-center justify-center">
                <CubeVisual />
              </div>
            </div>
          </AnimatedItem>
        </AnimatedSection>
      </div>
    </section>
  );
}
