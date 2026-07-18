import { motion } from "framer-motion";
import { Clock, MapPin, Star } from "lucide-react";

type Itinerary = {
  title: string;
  duration: string;
  description: string;
  days: string[];
  tag?: string;
};

const itineraries: Itinerary[] = [
  {
    title: "Weekend Getaway",
    duration: "3 Days / 2 Nights",
    description: "Perfect for a short escape. Cover the essentials — Mall Road, Hadimba Temple, Solang Valley, and Vashisht.",
    days: ["Day 1: Arrival + Mall Road + Old Manali", "Day 2: Hadimba Temple + Solang Valley", "Day 3: Vashisht + Departure"],
    tag: "Popular",
  },
  {
    title: "Adventure Week",
    duration: "7 Days / 6 Nights",
    description: "Full-throttle Himalayan adventure — rafting, paragliding, trekking, and campfire nights under starry skies.",
    days: ["Day 1–2: Manali + Solang adventure", "Day 3–4: Hampta Pass trek base camp", "Day 5: Paragliding + river rafting", "Day 6–7: Kasol + departure"],
    tag: "Bestseller",
  },
  {
    title: "Honeymoon Trail",
    duration: "5 Days / 4 Nights",
    description: "Romantic mountain moments — private cab transfers, candlelit dinners, riverside walks, and luxury stays.",
    days: ["Day 1: Arrival + candlelight dinner", "Day 2: solang valley + photoshoot", "Day 3: Manikaran + hot springs", "Day 4: Naggar Castle + departure"],
    tag: "Romantic",
  },
  {
    title: "Backpacker Route",
    duration: "10 Days / 9 Nights",
    description: "Deep valley exploration — from Manali to Spiti with bus hops, homestays, and hidden monasteries.",
    days: ["Day 1–3: Manali + local explore", "Day 4–5: Kasol + Tosh", "Day 6–8: Spiti Valley loop", "Day 9–10: Return via Chandertal"],
    tag: "Offbeat",
  },
];

export function Itineraries() {
  return (
    <section id="itinerary" className="relative py-24 sm:py-32 lg:py-40">
      {/* Background accent */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/2 top-1/3 h-[500px] w-[500px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--gradient-aurora)" }}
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
            <Clock className="h-3.5 w-3.5 text-[color:var(--ice)]" />
            <span className="uppercase text-foreground/85">Itineraries</span>
          </div>

          <h2 className="font-display text-[clamp(2rem,5.5vw,4.5rem)] font-black leading-[1.02] tracking-tight text-foreground">
            Ready-made <span className="text-gradient-ice">routes</span>
          </h2>

          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Curated day-by-day plans — from quick weekend escapes to deep Himalayan expeditions.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2">
          {itineraries.map((it, i) => (
            <motion.div
              key={it.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-card p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-white/20"
            >
              {it.tag && (
                <span className="absolute right-4 top-4 rounded-full glass px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground/80">
                  {it.tag}
                </span>
              )}

              {/* Top accent line */}
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="mb-3 flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5 text-[color:var(--ice)]" />
                <span className="uppercase tracking-widest">{it.duration}</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-foreground mb-2 group-hover:text-gradient-ice transition-all">
                {it.title}
              </h3>

              <p className="mb-5 text-sm leading-relaxed text-muted-foreground">
                {it.description}
              </p>

              <div className="space-y-2">
                {it.days.map((day) => (
                  <div key={day} className="flex items-start gap-2 text-xs text-foreground/80">
                    <span className="mt-0.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[color:var(--ice)]" />
                    <span>{day}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}