import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

const links = {
  Work: ["Scroll Sites", "Motion Design", "Products", "Case Studies"],
  Studio: ["About", "Process", "Careers", "Blog"],
  Connect: ["Twitter", "GitHub", "LinkedIn", "Dribbble"],
};

export default function Footer() {
  return (
    <footer className="px-6 py-16 md:px-8 border-t border-zinc-800 bg-zinc-950">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16">
          <div>
            <p className="text-lg font-semibold text-white mb-3">Studio.</p>
            <p className="text-xs text-zinc-500 leading-relaxed max-w-[22ch]">
              Premium scroll-driven experiences and digital products.
            </p>
          </div>
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <p className="text-[10px] font-medium tracking-widest text-zinc-500 uppercase mb-4">{section}</p>
              <ul className="space-y-2">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-xs text-zinc-400 hover:text-white transition-colors flex items-center gap-1 group">
                      {item}
                      <ArrowUpRight size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-600">© 2026 Studio. All rights reserved.</p>
          <p className="text-xs text-zinc-600">Built with Next.js · Framer Motion · Lenis</p>
        </div>
      </div>
    </footer>
  );
}
