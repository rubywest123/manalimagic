import { motion } from "framer-motion";
import { Star, User } from "lucide-react";

type Review = {
  id: number;
  author: string;
  location: string;
  rating: number;
  text: string;
  date: string;
};

const reviews: Review[] = [
  {
    id: 1,
    author: "Priya Sharma",
    location: "Mumbai",
    rating: 5,
    text: "Manali Magic made our honeymoon absolutely magical! The itinerary was perfect, the hotel recommendations were spot-on, and the hidden gem suggestions took our breath away.",
    date: "2 weeks ago",
  },
  {
    id: 2,
    author: "Rahul Verma",
    location: "Delhi",
    rating: 5,
    text: "Best trip planning experience ever. The adventure activity bookings were seamless, and the local tips helped us discover places no tourist guide mentions.",
    date: "1 month ago",
  },
  {
    id: 3,
    author: "Sarah Johnson",
    location: "Bangalore",
    rating: 4,
    text: "Incredible recommendations for cafes and offbeat trails. The community here is so helpful — felt like traveling with friends who know the valley intimately.",
    date: "2 months ago",
  },
];

export function CommunityReviews() {
  return (
    <section id="community" className="relative py-24 sm:py-32 lg:py-40">
      {/* Background accent */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/4 bottom-1/4 h-[500px] w-[500px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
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
            <span className="relative flex h-2 w-2">
              <span className="absolute inset-0 rounded-full bg-emerald opacity-75 animate-ping" />
              <span className="relative rounded-full h-2 w-2 bg-emerald" style={{ background: "var(--emerald)" }} />
            </span>
            Community
          </div>

          <h2 className="font-display text-[clamp(2rem,5.5vw,4.5rem)] font-black leading-[1.02] tracking-tight text-foreground">
            Traveler <span className="text-gradient-sunset">stories</span>
          </h2>

          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Real experiences from real travelers — the good, the adventurous, and the unforgettable.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-card p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-white/20"
            >
              {/* Top accent line */}
              <div
                aria-hidden
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              />

              <div className="mb-4 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.08]">
                  <User className="h-5 w-5 text-foreground/70" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-foreground">
                    {review.author}
                  </h3>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    {review.location} · {review.date}
                  </span>
                </div>
              </div>

              <div className="mb-3 flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-4 w-4 ${idx < review.rating ? "fill-[color:var(--sunset)] text-[color:var(--sunset)]" : "text-white/20"}`}
                  />
                ))}
              </div>

              <p className="text-sm leading-relaxed text-foreground/80">
                &ldquo;{review.text}&rdquo;
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}