import { useRef, useState, type MouseEvent, memo } from "react";
import { motion, useMotionValue, useSpring, useTransform, useScroll } from "framer-motion";
import { Star, Cloud, MapPin, ArrowUpRight, Sparkles } from "lucide-react";

import solang from "@/assets/dest-solang.avif";
import rohtang from "@/assets/dest-rohtang.avif";
import hadimba from "@/assets/dest-hadimba.avif";
import oldmanali from "@/assets/dest-oldmanali.avif";
import bhrigu from "@/assets/dest-bhrigu.avif";
import kasol from "@/assets/dest-kasol.avif";

type Dest = {
  name: string;
  tagline: string;
  img: string;
  rating: number;
  weather: string;
  temp: string;
  distance: string;
  price: string;
  tags: string[];
  featured?: boolean;
};

const destinations: Dest[] = [
  {
    name: "Solang Valley",
    tagline: "Paragliding & alpine meadows",
    img: solang,
    rating: 4.9,
    weather: "Clear",
    temp: "−2°C",
    distance: "14 km",
    price: "₹₹",
    tags: ["Adventure", "Snow", "Family"],
    featured: true,
  },
  {
    name: "Rohtang Pass",
    tagline: "The gateway to the high Himalayas",
    img: rohtang,
    rating: 4.8,
    weather: "Snowy",
    temp: "−8°C",
    distance: "51 km",
    price: "₹₹₹",
    tags: ["Snow", "Iconic", "Drive"],
  },
  {
    name: "Hadimba Temple",
    tagline: "Ancient pagoda in deodar forest",
    img: hadimba,
    rating: 4.7,
    weather: "Misty",
    temp: "8°C",
    distance: "2 km",
    price: "Free",
    tags: ["Heritage", "Forest"],
  },
  {
    name: "Old Manali",
    tagline: "Cafés, cobblestones & fairy lights",
    img: oldmanali,
    rating: 4.8,
    weather: "Cool",
    temp: "6°C",
    distance: "3 km",
    price: "₹₹",
    tags: ["Nightlife", "Food"],
    featured: true,
  },
  {
    name: "Bhrigu Lake",
    tagline: "Trek to a sacred alpine mirror",
    img: bhrigu,
    rating: 4.9,
    weather: "Windy",
    temp: "1°C",
    distance: "28 km",
    price: "₹₹₹",
    tags: ["Trek", "Lake"],
  },
  {
    name: "Kasol",
    tagline: "Parvati river & pine valleys",
    img: kasol,
    rating: 4.7,
    weather: "Fair",
    temp: "9°C",
    distance: "72 km",
    price: "₹₹",
    tags: ["Village", "River"],
  },
];

const DestinationCard = memo(function DestinationCard({ d, index }: { d: Dest; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D tilt
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 22, mass: 0.4 });
  const sry = useSpring(ry, { stiffness: 200, damping: 22, mass: 0.4 });
  const rotateX = useTransform(srx, (v) => `${v}deg`);
  const rotateY = useTransform(sry, (v) => `${v}deg`);

  // Spotlight coords
  const [spot, setSpot] = useState({ x: 50, y: 50 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    rx.set((0.5 - py) * 10);
    ry.set((px - 0.5) * 12);
    setSpot({ x: px * 100, y: py * 100 });
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const colSpan = d.featured ? "md:col-span-2 md:row-span-2" : "";
  const aspect = d.featured ? "md:aspect-[16/12]" : "aspect-[4/5]";

  return (
    <motion.article
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.9, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
      className={`group relative ${colSpan}`}
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`relative ${aspect} overflow-hidden rounded-[28px] border border-white/10 bg-card shadow-[var(--shadow-elevate)] will-change-transform`}
      >
        {/* Image */}
        <motion.img
          src={d.img}
          alt={d.name}
          width={1280}
          height={1600}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
        />

        {/* Base gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/95 via-charcoal/30 to-transparent" style={{ background: "linear-gradient(to top, oklch(0.14 0.02 240 / 0.96), oklch(0.14 0.02 240 / 0.3) 50%, transparent 70%)" }} />

        {/* Cursor spotlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(400px circle at ${spot.x}% ${spot.y}%, color-mix(in oklab, var(--ice) 25%, transparent), transparent 60%)`,
            mixBlendMode: "screen",
          }}
        />

        {/* Animated border on hover */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            padding: 1,
            background:
              "conic-gradient(from 180deg at 50% 50%, transparent, color-mix(in oklab, var(--ice) 60%, transparent), transparent 40%, color-mix(in oklab, var(--sunset) 60%, transparent), transparent 80%)",
            WebkitMask:
              "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />

        {/* Top-right rating pill */}
        <div className="absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full glass px-2.5 py-1.5 text-xs font-semibold">
          <Star className="h-3.5 w-3.5 fill-[color:var(--sunset)] text-[color:var(--sunset)]" />
          {d.rating}
        </div>

        {/* Top-left weather */}
        <div className="absolute left-4 top-4 z-10 flex items-center gap-1.5 rounded-full glass px-2.5 py-1.5 text-xs">
          <Cloud className="h-3.5 w-3.5 text-[color:var(--ice)]" />
          <span className="text-foreground/90">{d.weather}</span>
          <span className="text-muted-foreground">· {d.temp}</span>
        </div>

        {/* Floating price */}
        <motion.div
          initial={{ y: 8, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 + index * 0.05 }}
          className="absolute bottom-4 right-4 z-10 rounded-full px-3 py-1.5 text-xs font-bold text-[color:var(--charcoal)]"
          style={{ background: "var(--gradient-sunset)", boxShadow: "var(--shadow-glow-sunset)" }}
        >
          {d.price}
        </motion.div>

        {/* Bottom content */}
        <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
          <div className="mb-2 flex flex-wrap gap-1.5">
            {d.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/15 bg-white/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-foreground/85 backdrop-blur"
              >
                {t}
              </span>
            ))}
          </div>
          <h3 className={`font-display font-bold text-foreground ${d.featured ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl"}`}>
            {d.name}
          </h3>
          <p className="mt-1 max-w-md text-sm text-foreground/70">{d.tagline}</p>
          <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" /> {d.distance} from Mall Road
            </div>
            <motion.button
              whileHover={{ x: 3 }}
              className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-semibold backdrop-blur transition-colors hover:bg-white/20"
            >
              Explore <ArrowUpRight className="h-3.5 w-3.5" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
});

const FeaturedDestinationsComponent = memo(function FeaturedDestinationsComponent() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const headingY = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section
      ref={sectionRef}
      id="destinations"
      className="relative py-24 sm:py-32 lg:py-40"
    >
      {/* Aurora background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full opacity-30 blur-3xl"
          style={{ background: "var(--gradient-emerald)" }}
        />
        <div
          className="absolute right-0 top-1/3 h-[500px] w-[500px] rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--gradient-sunset)" }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div style={{ y: headingY }} className="mb-14 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-5 inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-medium tracking-wider"
          >
            <Sparkles className="h-3.5 w-3.5 text-[color:var(--ice)]" />
            <span className="uppercase text-foreground/85">Featured Destinations</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30, filter: "blur(6px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-[clamp(2rem,5.5vw,4.5rem)] font-black leading-[1.02] tracking-tight text-foreground"
          >
            Six landscapes.
            <br />
            <span className="text-gradient-ice">One unforgettable</span> valley.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="mt-5 max-w-xl text-lg text-muted-foreground"
          >
            From glacial passes to lantern-lit alleys — hand-picked
            destinations where every turn feels like a scene.
          </motion.p>
        </motion.div>

        {/* Masonry-ish grid: featured cards span 2 */}
        <div className="grid auto-rows-[minmax(280px,auto)] grid-cols-1 gap-5 md:grid-cols-4 md:gap-6">
          {destinations.map((d, i) => (
            <DestinationCard key={d.name} d={d} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
});

export const FeaturedDestinations = FeaturedDestinationsComponent;
