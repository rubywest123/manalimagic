import { motion } from "framer-motion";
import { Mountain, Heart, Users, Award } from "lucide-react";

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 lg:py-40">
      {/* Background accent */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute left-1/3 top-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full opacity-20 blur-3xl"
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
            <Heart className="h-3.5 w-3.5 text-[color:var(--sunset)]" />
            <span className="uppercase text-foreground/85">About</span>
          </div>

          <h2 className="font-display text-[clamp(2rem,5.5vw,4.5rem)] font-black leading-[1.02] tracking-tight text-foreground">
            Crafted by <span className="text-gradient-sunset">travelers</span>, for travelers
          </h2>

          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            We live and breathe the Himalayas. Our mission is to help you experience Manali like a local — with authenticity, adventure, and heart.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Mountain,
              title: "Local Experts",
              desc: "Born and raised in the Kullu valley. We know every trail, café, and hidden waterfall.",
            },
            {
              icon: Users,
              title: "Community Driven",
              desc: "10,000+ travelers share tips, reviews, and itineraries. You're never alone here.",
            },
            {
              icon: Award,
              title: "Curated Quality",
              desc: "Every hotel, restaurant, and activity is personally tested. No sponsored listings, just real picks.",
            },
            {
              icon: Heart,
              title: "Sustainable Travel",
              desc: "We promote eco-friendly stays, local guides, and responsible tourism practices.",
            },
          ].map((item, i) => (
            <motion.div
              key={item.title}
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

              <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-white/[0.06]">
                <item.icon className="h-6 w-6 text-[color:var(--ice)]" />
              </div>

              <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-gradient-ice transition-all">
                {item.title}
              </h3>

              <p className="text-sm leading-relaxed text-muted-foreground">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}