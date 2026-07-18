import { motion } from "framer-motion";
import { Mountain, Instagram, Twitter, Youtube, Facebook, ArrowRight, Send } from "lucide-react";

const columns = [
  {
    title: "Explore",
    links: ["Destinations", "Hotels", "Restaurants", "Adventure", "Camps", "Itinerary", "Maps"],
  },
  {
    title: "Community",
    links: ["Reviews", "Stories", "Local Guides", "Travel Tips", "Events"],
  },
  {
    title: "Company",
    links: ["About", "Contact", "Privacy", "Terms", "Careers"],
  },
];

export function Footer() {
  return (
    <footer className="relative isolate overflow-hidden pt-24 sm:pt-32">
      {/* Mountain silhouette SVG */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[520px]">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, transparent 0%, color-mix(in oklab, var(--forest) 25%, transparent) 60%, oklch(0.08 0.02 240) 100%)",
          }}
        />
        <svg
          viewBox="0 0 1440 400"
          preserveAspectRatio="none"
          className="absolute inset-x-0 bottom-0 h-[65%] w-full"
        >
          <defs>
            <linearGradient id="mnt-back" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="oklch(0.28 0.05 245)" />
              <stop offset="1" stopColor="oklch(0.12 0.03 245)" />
            </linearGradient>
            <linearGradient id="mnt-front" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor="oklch(0.18 0.04 240)" />
              <stop offset="1" stopColor="oklch(0.08 0.02 240)" />
            </linearGradient>
          </defs>
          <motion.path
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            d="M0,260 L120,180 L220,240 L340,120 L460,220 L560,150 L700,240 L820,140 L960,220 L1080,160 L1200,240 L1320,180 L1440,240 L1440,400 L0,400 Z"
            fill="url(#mnt-back)"
          />
          <motion.path
            initial={{ y: 60, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            d="M0,320 L100,260 L240,310 L360,220 L500,290 L640,240 L780,300 L900,230 L1040,290 L1180,240 L1300,300 L1440,260 L1440,400 L0,400 Z"
            fill="url(#mnt-front)"
          />
        </svg>
        {/* Snow caps highlight */}
        <div className="absolute inset-x-0 bottom-[45%] mx-auto h-px w-[80%] bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong relative mb-20 overflow-hidden rounded-[32px] p-8 sm:p-12"
        >
          <div
            aria-hidden
            className="absolute -right-24 -top-24 h-80 w-80 rounded-full opacity-40 blur-3xl"
            style={{ background: "var(--gradient-ice)" }}
          />
          <div
            aria-hidden
            className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full opacity-30 blur-3xl"
            style={{ background: "var(--gradient-sunset)" }}
          />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-xs uppercase tracking-widest text-muted-foreground">
                <Send className="h-3 w-3" /> Trail Notes
              </div>
              <h3 className="font-display text-3xl font-black leading-tight text-foreground sm:text-4xl md:text-5xl">
                Stories from the <span className="text-gradient-ice">Himalayas</span>,
                <br className="hidden sm:block" />
                delivered monthly.
              </h3>
              <p className="mt-3 max-w-lg text-muted-foreground">
                Guides, hidden trails, and photo essays. No spam — just mountains.
              </p>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex flex-col gap-3 sm:flex-row"
            >
              <input
                type="email"
                required
                placeholder="you@basecamp.com"
                className="w-full flex-1 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3.5 text-sm text-foreground outline-none backdrop-blur-md placeholder:text-muted-foreground focus:border-white/25 focus:ring-2 focus:ring-[color:var(--ring)]"
              />
              <motion.button
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold text-[color:var(--charcoal)]"
                style={{ background: "var(--gradient-ice)", boxShadow: "var(--shadow-glow-ice)" }}
              >
                Subscribe <ArrowRight className="h-4 w-4" />
              </motion.button>
            </form>
          </div>
        </motion.div>

        {/* Columns */}
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr] lg:gap-20">
          <div>
            <a href="#top" className="inline-flex items-center gap-2.5">
              <div
                className="grid h-11 w-11 place-items-center rounded-2xl"
                style={{ background: "var(--gradient-ice)", boxShadow: "var(--shadow-glow-ice)" }}
              >
                <Mountain className="h-6 w-6 text-[color:var(--charcoal)]" strokeWidth={2.5} />
              </div>
              <div className="leading-none">
                <div className="font-display text-lg font-bold text-foreground">Explore Manali</div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  Himalayan Journeys
                </div>
              </div>
            </a>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A cinematic travel companion for the Kullu valley. Made by
              travelers, for travelers who chase altitude and light.
            </p>
            <div className="mt-6 flex items-center gap-2">
              {[Instagram, Twitter, Youtube, Facebook].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ y: -3 }}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-foreground/80 backdrop-blur transition-colors hover:bg-white/[0.1] hover:text-foreground"
                  aria-label="Social link"
                >
                  <Icon className="h-4 w-4" />
                </motion.a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((col) => (
              <div key={col.title}>
                <h4 className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/70">
                  {col.title}
                </h4>
                <ul className="space-y-3">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a
                        href="#"
                        className="group inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <span className="relative">
                          {l}
                          <span className="absolute inset-x-0 -bottom-0.5 h-px origin-left scale-x-0 bg-[color:var(--ice)] transition-transform duration-300 group-hover:scale-x-100" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 py-8 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <div>© {new Date().getFullYear()} Explore Manali. Crafted at 2,050 m.</div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a href="#" className="hover:text-foreground">Privacy</a>
            <a href="#" className="hover:text-foreground">Terms</a>
            <a href="#" className="hover:text-foreground">Cookies</a>
            <a href="#" className="hover:text-foreground">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
