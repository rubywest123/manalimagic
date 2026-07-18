import { Suspense, useMemo, useRef, memo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";
import {
  motion,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  type MotionValue,
} from "framer-motion";
import { ArrowRight, Compass, ChevronDown, MapPin } from "lucide-react";
import heroMountains from "@/assets/hero-mountains.avif";
import { Snowfall } from "./Snowfall";

// Memoize static data - these variants never change during render
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};
const rise = {
  hidden: { y: 40, opacity: 0, filter: "blur(8px)" },
  show: {
    y: 0,
    opacity: 1,
    filter: "blur(0px)",
    transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] as const },
  },
};

/* ------------ R3F drifting particle field (mist / dust motes) ------------ */

function MistParticles({ count = 800 }: { count?: number }) {
  const ref = useRef<THREE.Points>(null!);
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.02;
    ref.current.rotation.x += delta * 0.006;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled>
      <PointMaterial
        transparent
        color="#cfe7ff"
        size={0.02}
        sizeAttenuation
        depthWrite={false}
        opacity={0.7}
      />
    </Points>
  );
}

function FloatingLights() {
  const g = useRef<THREE.Group>(null!);
  useFrame(({ clock }) => {
    if (!g.current) return;
    const t = clock.getElapsedTime();
    g.current.children.forEach((child, i) => {
      child.position.y = Math.sin(t * 0.3 + i) * 0.4 + (i - 4) * 0.15;
      child.position.x = Math.cos(t * 0.15 + i * 0.7) * 0.5 + (i - 4) * 0.3;
    });
  });
  return (
    <group ref={g}>
      {Array.from({ length: 9 }).map((_, i) => (
        <mesh key={i} position={[i - 4, 0, -2]}>
          <sphereGeometry args={[0.03, 12, 12]} />
          <meshBasicMaterial color={i % 2 ? "#ffd4a3" : "#a8d8ff"} />
        </mesh>
      ))}
    </group>
  );
}

function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 3], fov: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <MistParticles count={700} />
        <FloatingLights />
      </Suspense>
    </Canvas>
  );
}

/* ------------ Parallax layers driven by scroll ------------ */

function useParallax(value: MotionValue<number>, distance: number) {
  return useTransform(value, [0, 1], [0, distance]);
}

// Memoize Hero component to prevent unnecessary re-renders from parent
export const Hero = memo(function HeroComponent() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });

  const yMountains = useParallax(scrollYProgress, 180);
  const yMist = useParallax(scrollYProgress, 80);
  const yContent = useParallax(scrollYProgress, -60);
  const scaleImg = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const opacityContent = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  // Magnetic CTA
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 200, damping: 20 });
  const smy = useSpring(my, { stiffness: 200, damping: 20 });

  return (
    <section
      ref={ref}
      id="top"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-hero-sky"
    >
      {/* Aurora glow */}
      <div aria-hidden className="absolute inset-0 bg-aurora animate-aurora opacity-90" />

      {/* Mountain image parallax */}
      <motion.div
        aria-hidden
        style={{ y: yMountains, scale: scaleImg }}
        className="absolute inset-0 will-change-transform"
      >
        <img
          src={heroMountains}
          alt=""
          width={1920}
          height={1280}
          className="h-full w-full object-cover object-[center_65%]"
          fetchPriority="high"
        />
        {/* Sky-to-dark gradient wash */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
        {/* Sunset rim */}
        <div
          className="absolute inset-0 opacity-70 mix-blend-overlay"
          style={{
            background:
              "radial-gradient(60% 40% at 50% 88%, color-mix(in oklab, var(--sunset) 60%, transparent), transparent 70%)",
          }}
        />
      </motion.div>

      {/* Drifting mist bands */}
      <motion.div aria-hidden style={{ y: yMist }} className="absolute inset-x-0 top-1/3 h-1/2">
        <div
          className="absolute inset-0 opacity-60"
          style={{
            background:
              "linear-gradient(180deg, transparent, color-mix(in oklab, var(--snow) 12%, transparent) 45%, transparent 100%)",
            filter: "blur(20px)",
          }}
        />
      </motion.div>

      {/* R3F scene overlay */}
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-90">
        <HeroScene />
      </div>

      {/* Snow */}
      <Snowfall count={70} />

      {/* Content */}
      <motion.div
        style={{ y: yContent, opacity: opacityContent }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-32 sm:px-6 lg:px-8"
      >
        <motion.div variants={stagger} initial="hidden" animate="show" className="max-w-3xl">
          <motion.div variants={rise} className="mb-6 inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs font-medium tracking-wider text-foreground/90">
            <span className="grid h-1.5 w-1.5 place-items-center rounded-full bg-emerald animate-pulse-glow" style={{ background: "var(--emerald)" }} />
            <span className="uppercase">Himachal Pradesh · India</span>
            <span className="text-muted-foreground">2,050 m elevation</span>
          </motion.div>

          <h1 className="font-display text-[clamp(2.75rem,8vw,6.5rem)] font-black leading-[0.95] tracking-tight text-foreground">
            <motion.span variants={rise} className="block">
              Discover the
            </motion.span>
            <motion.span variants={rise} className="block">
              <span className="text-gradient-ice">Magic</span> of{" "}
              <span className="text-gradient-sunset">Manali</span>
            </motion.span>
          </h1>

          <motion.p
            variants={rise}
            className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/80 sm:text-xl"
          >
            Plan your perfect Himalayan adventure — cinematic guides to hidden
            valleys, luxury stays, and unforgettable trails, curated for the
            modern traveler.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={rise} className="mt-10 flex flex-wrap items-center gap-4">
            <motion.a
              href="#plan"
              onMouseMove={(e) => {
                const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
                mx.set((e.clientX - (r.left + r.width / 2)) * 0.25);
                my.set((e.clientY - (r.top + r.height / 2)) * 0.25);
              }}
              onMouseLeave={() => {
                mx.set(0);
                my.set(0);
              }}
              style={{ x: smx, y: smy }}
              whileTap={{ scale: 0.96 }}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-7 py-4 text-sm font-semibold text-[color:var(--charcoal)]"
            >
              <span
                className="absolute inset-0 rounded-full"
                style={{ background: "var(--gradient-ice)", boxShadow: "var(--shadow-glow-ice)" }}
              />
              <span
                aria-hidden
                className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{
                  background:
                    "linear-gradient(120deg, transparent 20%, rgba(255,255,255,0.6) 50%, transparent 80%)",
                  backgroundSize: "200% 100%",
                  animation: "shimmer 2s linear infinite",
                }}
              />
              <span className="relative z-10 flex items-center gap-2">
                Start Planning
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </motion.a>

            <motion.a
              href="#destinations"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-foreground backdrop-blur-md transition-colors hover:bg-white/[0.08]"
            >
              <Compass className="h-4 w-4 text-[color:var(--ice)]" />
              Explore Destinations
            </motion.a>
          </motion.div>

          {/* Micro stats */}
          <motion.div variants={rise} className="mt-14 grid max-w-lg grid-cols-3 gap-6">
            {[
              { k: "120+", v: "Curated Places" },
              { k: "48", v: "Adventures" },
              { k: "4.9★", v: "Traveler Rating" },
            ].map((s) => (
              <div key={s.v}>
                <div className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                  {s.k}
                </div>
                <div className="mt-1 text-xs uppercase tracking-widest text-muted-foreground">
                  {s.v}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.a
        href="#destinations"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute inset-x-0 bottom-8 z-10 mx-auto flex w-fit flex-col items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          className="grid h-8 w-8 place-items-center rounded-full border border-white/15 bg-white/[0.05] backdrop-blur"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.a>

      {/* Location tag floating */}
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute right-6 top-1/2 z-10 hidden -translate-y-1/2 rotate-90 items-center gap-2 text-xs uppercase tracking-[0.3em] text-muted-foreground lg:flex"
      >
        <MapPin className="h-3 w-3" />
        32.24° N · 77.19° E
      </motion.div>
    </section>
  );
});
