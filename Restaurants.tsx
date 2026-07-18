import { motion } from "framer-motion";
import { Star, MapPin, Clock, Flame } from "lucide-react";

type Restaurant = {
  name: string;
  cuisine: string;
  location: string;
  rating: number;
  price: string;
  hours: string;
  tag?: string;
};

const restaurants: Restaurant[] = [
  {
    name: "Johnson's Cafe",
    cuisine: "Italian, Continental",
    location: "Old Manali, 3 km from Mall Road",
    rating: 4.7,
    price: "₹₹",
    hours: "10:00 AM – 11:00 PM",
    tag: "Iconic",
  },
  {
    name: "Cafe 1947",
    cuisine: "Indian, Tibetan",
    location: "Old Manali, 3.2 km from Mall Road",
    rating: 4.6,
    price: "₹₹",
    hours: "9:00 AM – 10:30 PM",
    tag: "Historic",
  },
  {
    name: "The Lazy Dog",
    cuisine: "Multi-cuisine, Bar",
    location: "Mall Road, 0.2 km from center",
    rating: 4.5,
    price: "₹₹₹",
    hours: "11:00 AM – 12:00 AM",
    tag: "Trending",
  },
  {
    name: "Moma Cafe",
    cuisine: "Tibetan, Chinese",
    location: "Old Manali, 3.5 km from Mall Road",
    rating: 4.8,
    price: "₹",
    hours: "8:30 AM – 9:30 PM",
    tag: "Budget",
  },
];

export function Restaurants() {
  return (
    <section id="restaurants" className="relative py-24 sm:py-32 lg:py-40">
      {/* Background accent */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute right-1/4 top-1/3 h-[500px] w-[500px] translate-x-1/2 rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--gradient-sunset)" }}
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
            <Flame className="h-3.5 w-3.5 text-[color:var(--sunset)]" />
            <span className="uppercase text-foreground/85">Dine</span>
          </div>

          <h2 className="font-display text-[clamp(2rem,5.5vw,4.5rem)] font-black leading-[1.02] tracking-tight text-foreground">
            Restaurants & <span className="text-gradient-sunset">Cafes</span>
          </h2>

          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Sizzle, slurp, and savor — from riverside chai stalls to candlelit fine-dining in the mountains.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {restaurants.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-card p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-white/20"
            >
              {r.tag && (
                <span className="absolute right-4 top-4 rounded-full glass px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground/80">
                  {r.tag}
                </span>
              )}

              {/* Top accent line */}
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="mb-4 flex items-center gap-1 text-sm text-foreground">
                <Star className="h-4 w-4 fill-[color:var(--sunset)] text-[color:var(--sunset)]" />
                <span className="font-semibold">{r.rating}</span>
                <span className="text-muted-foreground">· {r.price}</span>
              </div>

              <h3 className="font-display text-xl font-bold text-foreground mb-1 group-hover:text-gradient-sunset transition-all">
                {r.name}
              </h3>

              <p className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">
                {r.cuisine}
              </p>

              <div className="mb-3 flex items-start gap-1.5 text-xs text-muted-foreground">
                <MapPin className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
                <span>{r.location}</span>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                <span>{r.hours}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}