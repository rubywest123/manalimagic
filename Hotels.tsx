import { motion } from "framer-motion";
import { Star, MapPin } from "lucide-react";

type Hotel = {
  name: string;
  location: string;
  rating: number;
  price: string;
  amenities: string[];
  tag?: string;
};

const hotels: Hotel[] = [
  {
    name: "The Himalayan Heritage",
    location: "Old Manali, 2 km from Mall Road",
    rating: 4.8,
    price: "₹4,500/night",
    amenities: ["WiFi", "Restaurant", "Parking"],
    tag: "Luxury",
  },
  {
    name: "River Valley Resort",
    location: "Naggar, 18 km from Mall Road",
    rating: 4.6,
    price: "₹2,800/night",
    amenities: ["WiFi", "Campfire", "River View"],
    tag: "Popular",
  },
  {
    name: "Solang Meadow Cottages",
    location: "Solang Valley, 14 km from Mall Road",
    rating: 4.7,
    price: "₹3,200/night",
    amenities: ["Parking", "Bonfire", "Trek Guide"],
    tag: "Adventure",
  },
  {
    name: "Mountain View Homestay",
    location: "Mall Road, 0.5 km from center",
    rating: 4.5,
    price: "₹1,500/night",
    amenities: ["WiFi", "Kitchen", "Laundry"],
    tag: "Budget",
  },
];

export function Hotels() {
  return (
    <section id="hotels" className="relative py-24 sm:py-32 lg:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/4 top-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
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
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-emerald opacity-75 animate-ping" />
              <span className="relative rounded-full h-2 w-2 bg-emerald" style={{ background: "var(--emerald)" }} />
            </span>
            Stay
          </div>

          <h2 className="font-display text-[clamp(2rem,5.5vw,4.5rem)] font-black leading-[1.02] tracking-tight text-foreground">
            Hotels & <span className="text-gradient-ice">Stays</span>
          </h2>

          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            From luxury resorts to cozy mountain homestays — find your perfect basecamp in the Himalayas.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {hotels.map((hotel, i) => (
            <motion.div
              key={hotel.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-card p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-white/20"
            >
              {hotel.tag && (
                <span className="absolute right-4 top-4 rounded-full glass px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground/80">
                  {hotel.tag}
                </span>
              )}

              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="mb-4 flex items-center gap-1 text-sm text-foreground">
                <Star className="h-4 w-4 fill-[color:var(--sunset)] text-[color:var(--sunset)]" />
                <span className="font-semibold">{hotel.rating}</span>
                <span className="text-muted-foreground">· {hotel.price}</span>
              </div>

              <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-gradient-ice transition-all">
                {hotel.name}
              </h3>

              <div className="mb-4 flex items-start gap-1.5 text-xs text-muted-foreground">
                <MapPin className="mt-0.5 h-3.5 w-3.5 flex-shrink-0" />
                <span>{hotel.location}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {hotel.amenities.map((a) => (
                  <span
                    key={a}
                    className="rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-foreground/75"
                  >
                    {a}
                  </span>
                ))}
              </div>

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