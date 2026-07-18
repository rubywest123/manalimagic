import { motion } from "framer-motion";
import { MapPin, Navigation, Compass } from "lucide-react";

type LocationSpot = {
  name: string;
  lat: string;
  lng: string;
  description: string;
  distance: string;
};

const locations: LocationSpot[] = [
  {
    name: "Mall Road",
    lat: "32.2432° N",
    lng: "77.1892° E",
    description: "The bustling heart of Manali — shops, cafes, and vibrant street life.",
    distance: "0 km",
  },
  {
    name: "Hadimba Temple",
    lat: "32.2465° N",
    lng: "77.1867° E",
    description: "Ancient wooden temple surrounded by deodar forest — a peaceful heritage site.",
    distance: "2 km",
  },
  {
    name: "Solang Valley",
    lat: "32.3012° N",
    lng: "77.1534° E",
    description: "Adventure capital of Himachal — paragliding, zorbing, and skiing.",
    distance: "14 km",
  },
  {
    name: "Rohtang Pass",
    lat: "32.3721° N",
    lng: "77.2435° E",
    description: "High Himalayan pass with perpetual snow and mesmerizing mountain views.",
    distance: "51 km",
  },
];

export function MapsLocations() {
  return (
    <section id="maps" className="relative py-24 sm:py-32 lg:py-40">
      {/* Background accent */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute right-1/4 top-1/2 h-[500px] w-[500px] translate-x-1/2 rounded-full opacity-20 blur-3xl"
          style={{ background: "var(--gradient-ice)" }}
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
            <Compass className="h-3.5 w-3.5 text-[color:var(--ice)]" />
            <span className="uppercase text-foreground/85">Navigate</span>
          </div>

          <h2 className="font-display text-[clamp(2rem,5.5vw,4.5rem)] font-black leading-[1.02] tracking-tight text-foreground">
            Maps & <span className="text-gradient-ice">locations</span>
          </h2>

          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Pin-point coordinates, distances, and local insights — navigate the valley like a seasoned explorer.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-5">
          {/* Interactive Map Panel */}
          <motion.div
            className="lg:col-span-3 rounded-[28px] border border-white/10 bg-card p-2 backdrop-blur-md"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <ManaliMap />
          </motion.div>

          {/* Location Cards */}
          <div className="lg:col-span-2 grid gap-4">
            {locations.map((loc, i) => (
              <motion.div
                key={loc.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="group rounded-[20px] border border-white/10 bg-card p-4 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-white/20"
              >
                <div className="flex items-center gap-3">
                  <div className="relative flex h-9 w-9 flex-shrink-0 items-center justify-center">
                    <span
                      className="absolute inset-0 rounded-full opacity-30"
                      style={{
                        background:
                          "radial-gradient(circle, color-mix(in oklab, var(--ice) 60%, transparent), transparent 70%)",
                      }}
                    />
                    <MapPin className="relative h-4 w-4 text-[color:var(--ice)]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-sm font-bold text-foreground">
                      {loc.name}
                    </h3>
                    <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                      {loc.distance}
                    </span>
                  </div>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-2">
                  {loc.description}
                </p>

                <div className="mt-2 flex items-center gap-3 text-[10px] uppercase tracking-widest text-muted-foreground">
                  <div>{loc.lat}</div>
                  <div>{loc.lng}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ManaliMap() {
  // Map coordinate points in % (x, y) within 0-100 range
  const points: { x: number; y: number; name: string }[] = [
    { x: 52, y: 48, name: "Mall Road" },
    { x: 50, y: 42, name: "Hadimba" },
    { x: 28, y: 35, name: "Solang" },
    { x: 60, y: 25, name: "Rohtang" },
    { x: 75, y: 55, name: "Manikaran" },
    { x: 22, y: 60, name: "Kasol" },
  ];

  // Curved route paths
  const routes = [
    "M50,42 Q44,45 52,48",
    "52,48 Q38,42 28,35",
    "52,48 Q56,36 60,25",
    "28,35 Q20,48 22,60",
    "52,48 Q64,52 75,55",
  ];

  return (
    <div className="relative h-[420px] w-full overflow-hidden rounded-[20px]">
      {/* Topographic-like background */}
      <div className="absolute inset-0">
        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <radialGradient id="map-grad" cx="50%" cy="50%" r="60%">
              <stop offset="0%" stopColor="oklch(0.22 0.04 240)" />
              <stop offset="100%" stopColor="oklch(0.12 0.02 240)" />
            </radialGradient>
            <filter id="glow">
              <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <rect width="100" height="100" fill="url(#map-grad)" />

          {/* Topographic contour lines */}
          {[
            "M20,80 Q30,70 40,75 T60,65 T80,70",
            "M10,60 Q25,50 35,55 T55,45 T75,50 T90,45",
            "M15,40 Q30,30 45,35 T65,25 T85,30",
            "M25,20 Q40,15 55,18 T75,12 T90,15",
          ].map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="rgba(200,168,75,0.08)"
              strokeWidth="0.5"
            />
          ))}

          {/* Routes */}
          {routes.map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke="var(--ice)"
              strokeWidth="0.4"
              strokeDasharray="2 2"
              opacity="0.35"
            />
          ))}
        </svg>
      </div>

      {/* Location Pins */}
      <div className="absolute inset-0">
        {points.map((p, i) => (
          <motion.div
            key={p.name}
            className="absolute"
            style={{ left: `${p.x}%`, top: `${p.y}%` }}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 * i, type: "spring", stiffness: 260, damping: 20 }}
          >
            <div className="relative -translate-x-1/2 -translate-y-1/2 cursor-pointer group/pin">
              {/* Pulse ring */}
              <div className="absolute inset-0 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full opacity-30"
                style={{
                  width: 24,
                  height: 24,
                  background: "var(--ice)",
                  filter: "blur(6px)",
                }}
              />
              {/* Pin */}
              <div className="relative h-3 w-3 rounded-full border-2 border-[color:var(--ice)] bg-[color:var(--charcoal)] shadow-[0_0_12px_var(--shadow-glow-ice)]" />

              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 -translate-y-2 whitespace-nowrap rounded-full glass px-3 py-1 text-[10px] font-semibold opacity-0 transition-opacity duration-300 group-hover/pin:opacity-100">
                {p.name}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Compass indicator */}
      <div className="absolute right-4 top-4 rounded-full glass p-2">
        <Compass className="h-4 w-4 text-[color:var(--ice)]" />
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 rounded-full glass px-3 py-1.5 text-[10px] uppercase tracking-widest text-muted-foreground">
        6 Key Locations
      </div>
    </div>
  );
}
