import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "framer-motion";
import { Menu, X, Mountain } from "lucide-react";

const links = [
  "Hotels",
  "Restaurants",
  "Places",
  "Adventure",
  "Camps",
  "Itinerary",
  "Maps",
  "Community",
  "About",
];

const sectionIds: Record<string, string> = {
  Hotels: "hotels",
  Restaurants: "restaurants",
  Places: "destinations",
  Adventure: "adventure",
  Camps: "camps",
  Itinerary: "itinerary",
  Maps: "maps",
  Community: "community",
  About: "about",
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 24));

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`relative flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-500 sm:px-6 ${
            scrolled ? "glass-strong" : "border border-white/5 bg-white/[0.02] backdrop-blur-md"
          }`}
        >
          {/* Logo */}
          <a href="#top" className="group flex items-center gap-2.5">
            <motion.div
              whileHover={{ rotate: -8, scale: 1.08 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
              className="grid h-9 w-9 place-items-center rounded-xl"
              style={{ background: "var(--gradient-ice)", boxShadow: "var(--shadow-glow-ice)" }}
            >
              <Mountain className="h-5 w-5 text-[color:var(--charcoal)]" strokeWidth={2.5} />
            </motion.div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-sm font-bold tracking-tight text-foreground">
                Explore Manali
              </span>
              <span className="mt-0.5 text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
                Himalayan Journeys
              </span>
            </div>
          </a>

          {/* Desktop nav */}
          <nav
            className="hidden items-center gap-1 lg:flex"
            onMouseLeave={() => setHoveredIdx(null)}
          >
            {links.map((label, i) => (
              <a
                key={label}
                href={`#${sectionIds[label]}`}
                onMouseEnter={() => setHoveredIdx(i)}
                onFocus={() => setHoveredIdx(i)}
                className="relative rounded-full px-3.5 py-2 text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
              >
                {hoveredIdx === i && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white/[0.08]"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{label}</span>
              </a>
            ))}
          </nav>

          {/* CTA */}
          <div className="hidden items-center gap-2 lg:flex">
            <motion.a
              href="#plan"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="relative inline-flex items-center justify-center overflow-hidden rounded-full px-4 py-2 text-sm font-semibold text-[color:var(--charcoal)]"
              style={{ background: "var(--gradient-ice)", boxShadow: "var(--shadow-glow-ice)" }}
            >
              <span className="relative z-10">Plan Trip</span>
            </motion.a>
          </div>

          {/* Mobile toggle */}
          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((o) => !o)}
            className="grid h-10 w-10 place-items-center rounded-full border border-white/10 bg-white/[0.04] lg:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              {open ? (
                <motion.span
                  key="x"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                >
                  <X className="h-5 w-5" />
                </motion.span>
              ) : (
                <motion.span
                  key="m"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                >
                  <Menu className="h-5 w-5" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 z-40 lg:hidden"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 260, damping: 32 }}
              className="glass-strong absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col gap-1 p-6 pt-24"
            >
              {links.map((label, i) => (
                <motion.a
                  key={label}
                  href={`#${sectionIds[label]}`}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.035, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-white/5 py-4 font-display text-xl font-semibold text-foreground"
                >
                  {label}
                </motion.a>
              ))}
              <a
                href="#plan"
                onClick={() => setOpen(false)}
                className="mt-6 inline-flex items-center justify-center rounded-full px-5 py-3 font-semibold text-[color:var(--charcoal)]"
                style={{ background: "var(--gradient-ice)", boxShadow: "var(--shadow-glow-ice)" }}
              >
                Plan Your Trip
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
