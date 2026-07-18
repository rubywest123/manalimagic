import { motion } from "framer-motion";
import { Star, Clock, Flame, Mountain, Waves } from "lucide-react";

type Activity = {
  name: string;
  category: string;
  description: string;
  duration: string;
  difficulty: string;
  rating: number;
  price: string;
  tag?: string;
};

const activities: Activity[] = [
  {
    name: "Paragliding at Solang",
    category: "Air",
    description: "Soar 2000m above the valleys with certified pilots and breathtaking Himalayan views.",
    duration: "2–3 hours",
    difficulty: "Easy",
    rating: 4.9,
    price: "₹2,500",
    tag: "Bestseller",
  },
  {
    name: "River Rafting - Beas",
    category: "Water",
    description: "Grade II–III rapids through pristine pine forests with expert guides.",
    duration: "3–4 hours",
    difficulty: "Moderate",
    rating: 4.7,
    price: "₹1,800",
    tag: "Thrilling",
  },
  {
    name: "Hampta Pass Trek",
    category: "Land",
    description: "Cross the Pir Panjal range through wildflower meadows and glacial lakes.",
    duration: "3–4 days",
    difficulty: "Hard",
    rating: 4.8,
    price: "₹8,500",
    tag: "Epic",
  },
  {
    name: "Skiing at Solang",
    category: "Snow",
    description: "Carve powdery slopes with IISM certified instructors and equipment included.",
    duration: "Full day",
    difficulty: "Moderate",
    rating: 4.6,
    price: "₹3,200",
    tag: "Winter",
  },
];

const categoryIcons: Record<string, typeof Mountain> = {
  Air: Mountain,
  Water: Waves,
  Land: Mountain,
  Snow: Mountain,
};

export function AdventureActivities() {
  return (
    <section id="adventure" className="relative py-24 sm:py-32 lg:py-40">
      {/* Background accent */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/3 bottom-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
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
            <Flame className="h-3.5 w-3.5 text-[color:var(--sunset)]" />
            <span className="uppercase text-foreground/85">Adventure</span>
          </div>

          <h2 className="font-display text-[clamp(2rem,5.5vw,4.5rem)] font-black leading-[1.02] tracking-tight text-foreground">
            Pack your <span className="text-gradient-sunset">adrenaline</span>
          </h2>

          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            From sky-high paragliding to white-knuckle rafting — curated adventures for every pulse.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {activities.map((act, i) => {
            const CategoryIcon = categoryIcons[act.category] || Mountain;
            return (
              <motion.div
                key={act.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-card p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-white/20"
              >
                {act.tag && (
                  <span className="absolute right-4 top-4 rounded-full glass px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground/80">
                    {act.tag}
                  </span>
                )}

                {/* Top accent line */}
                <div
                  aria-hidden
                  className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                <div className="mb-4 flex items-center gap-2">
                  <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white/[0.06]" style={{ background: "color-mix(in oklab, var(--sunset) 20%, transparent)" }}>
                    <CategoryIcon className="h-5 w-5 text-[color:var(--sunset)]" />
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">{act.category}</span>
                </div>

                <div className="mb-3 flex items-center gap-1 text-sm text-foreground">
                  <Star className="h-4 w-4 fill-[color:var(--sunset)] text-[color:var(--sunset)]" />
                  <span className="font-semibold">{act.rating}</span>
                  <span className="text-muted-foreground">· {act.price}</span>
                </div>

                <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-gradient-sunset transition-all">
                  {act.name}
                </h3>

                <p className="mb-4 text-xs leading-relaxed text-muted-foreground">
                  {act.description}
                </p>

                <div className="flex items-center justify-between text-[10px] uppercase tracking-widest text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" />
                    {act.duration}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Mountain className="h-3.5 w-3.5" />
                    {act.difficulty}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}