import { motion } from "framer-motion";
import { Star, MapPin, Moon, Flame } from "lucide-react";

type Camp = {
  name: string;
  location: string;
  rating: number;
  price: string;
  tag?: string;
  amenities: string[];
};

const camps: Camp[] = [
  {
    name: "Solang Valley Camp",
    location: "Solang, 14 km from Mall Road",
    rating: 4.8,
    price: "₹1,800/night",
    tag: "Scenic",
    amenities: ["Bonfire", "Bonfire", " Meals"],
  },
  {
    name: "Riverside Tents - Kasol",
    location: "Kasol, 72 km from Mall Road",
    rating: 4.7,
    price: "₹1,200/night",
    tag: "Serene",
    amenities: ["River View", "Trek", "Meals"],
  },
  {
    name: "Forest Edge Campsite",
    location: "Manikaran, 82 km from Mall Road",
    rating: 4.5,
    price: "₹900/night",
    tag: "Offbeat",
    amenities: ["Forest", "Hot Spring", "Bonfire"],
  },
  {
    name: "Alpine Glamping",
    location: "Naggar, 18 km from Mall Road",
    rating: 4.9,
    price: "₹3,500/night",
    tag: "Luxury",
    amenities: ["Heated Tents", "Meals", "Bonfire"],
  },
];

export function Camps() {
  return (
    <section id="camps" className="relative py-24 sm:py-32 lg:py-40">
      {/* Background accent */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute right-1/3 bottom-1/3 h-[500px] w-[500px] translate-x-1/2 rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--gradient-emerald)" }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14 max-w-3xl"
        >
          <div className="mb-5 inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-medium tracking-wider uppercase text-foreground/85">
            <Moon className="h-3.5 w-3.5 text-[color:var(--ice)]" />
            <span className="uppercase text-foreground/85">Camp</span>
          </div>

          <h2 className="font-display text-[clamp(2rem,5.5vw,4.5rem)] font-black leading-[1.02] tracking-tight text-foreground">
            Under the <span className="text-gradient-ice">stars</span>
          </h2>

          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Cozy tents, crackling bonfires, and mountain skies — camp where the air is crisp and silence is golden.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {camps.map((c, i) => (
            <motion.div
              key={c.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-card p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-white/20"
            >
              {c.tag && (
                <span className="absolute right-4 top-4 rounded-full glass px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground/80">
                  {c.tag}
                </span>
              )}

              {/* Top accent line */}
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="mb-4 flex items-center gap-1 text-sm text-foreground">
                <Star className="h-4 w-4 fill-[color:var(--sunset)] text-[color:var(--sunset)]" />
                <span className="font-semibold">{c.rating}</span>
                <span className="text-muted-foreground">· {c.price}</span>
              </div>

              <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-gradient-ice transition-all">
                {c.name}
              </h3>

              <div className="mb-4 flex items-start gap-1.5 text-xs text-muted-foreground">
                <MapPin className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
                <span>{c.location}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {c.amenities.map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-foreground/75"
                  >
                    {a}
                  </span>
                ))}
              </div>

              {/* Hover glow */}
              <div
                aria-hidden
                className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background: "radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), color-mix(in oklab, var(--ice) 15%, transparent), transparent 40%)",
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}