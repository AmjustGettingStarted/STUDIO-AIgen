"use client";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import EyebrowBadge from "@/components/ui/EyebrowBadge";
import { motion } from "framer-motion";

const services = [
  {
    icon: "✦",
    title: "Scroll Experiences",
    desc: "Frame-sequence animations that respond to every pixel of scroll. Apple-quality motion, web-native delivery.",
    tags: ["Canvas", "WebGL", "Lenis"],
  },
  {
    icon: "◈",
    title: "Motion Design",
    desc: "Physics-based UI animations with spring curves, stagger reveals, and choreographed micro-interactions.",
    tags: ["Framer Motion", "GSAP", "CSS"],
  },
  {
    icon: "⬡",
    title: "Digital Products",
    desc: "Full-stack applications built with performance and craft in mind — from prototype to production.",
    tags: ["Next.js", "React", "TypeScript"],
  },
];

export default function CoreServices() {
  return (
    <section className="px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1400px]">
        <AnimatedSection className="mb-16">
          <AnimatedItem>
            <EyebrowBadge>What we do</EyebrowBadge>
          </AnimatedItem>
          <AnimatedItem>
            <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tighter max-w-[22ch]">
              The full stack of digital craft
            </h2>
          </AnimatedItem>
          <AnimatedItem>
            <p className="mt-4 text-lg text-zinc-500 max-w-[48ch] leading-relaxed">
              We sit at the intersection of design and engineering — where beautiful things are also well-built.
            </p>
          </AnimatedItem>
        </AnimatedSection>

        <AnimatedSection className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {services.map((svc, i) => (
            <AnimatedItem key={i}>
              <div className="card-surface p-7 h-full flex flex-col gap-5 group hover:-translate-y-1 transition-transform duration-300">
                <div className="w-10 h-10 rounded-xl bg-zinc-950 text-white flex items-center justify-center text-lg">
                  {svc.icon}
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-900">{svc.title}</h3>
                  <p className="mt-2 text-sm text-zinc-500 leading-relaxed">{svc.desc}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {svc.tags.map(tag => (
                    <span key={tag} className="rounded-full bg-zinc-100 px-2.5 py-1 text-[10px] font-medium text-zinc-600">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedItem>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
