"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedSection, AnimatedItem } from "@/components/ui/AnimatedSection";
import EyebrowBadge from "@/components/ui/EyebrowBadge";
import { Plus, Minus } from "@phosphor-icons/react";

const faqs = [
  { q: "How long does a typical project take?", a: "Most projects take 3–6 weeks depending on scope. Scroll-animated landing pages are usually 2–3 weeks. Full product builds run 6–12 weeks." },
  { q: "Do I need to provide the 3D frames?", a: "No — we handle the full asset pipeline. We model, animate, and export the frame sequences for canvas animations. You just need to provide brand direction and content." },
  { q: "What's included in a project?", a: "Design, motion direction, full development, performance optimization, responsive testing, and deployment. We also include one round of revisions after delivery." },
  { q: "Do you work with existing codebases?", a: "Yes. We can integrate scroll animations and motion systems into your existing Next.js or React app without a full rebuild." },
  { q: "What does it cost?", a: "Landing pages start at $8k. Full web applications start at $25k. We price per project, not hourly — so you always know what you're getting into." },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="card-surface overflow-hidden">
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between p-6 text-left gap-4"
      >
        <span className="text-sm font-semibold text-zinc-900">{q}</span>
        <span className="shrink-0 text-zinc-400">{open ? <Minus size={16} /> : <Plus size={16} />}</span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 25 }}
            className="overflow-hidden"
          >
            <p className="px-6 pb-6 text-sm text-zinc-500 leading-relaxed">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="px-6 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-3xl">
        <AnimatedSection className="mb-12 text-center">
          <AnimatedItem><EyebrowBadge>FAQ</EyebrowBadge></AnimatedItem>
          <AnimatedItem>
            <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tighter">Common questions</h2>
          </AnimatedItem>
        </AnimatedSection>
        <AnimatedSection className="flex flex-col gap-3">
          {faqs.map((faq, i) => (
            <AnimatedItem key={i}><FAQItem {...faq} /></AnimatedItem>
          ))}
        </AnimatedSection>
      </div>
    </section>
  );
}
