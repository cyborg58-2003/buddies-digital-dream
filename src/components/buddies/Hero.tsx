import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowRight, Star, MapPin, Sparkles } from "lucide-react";
import heroImg from "@/assets/hero-dessert.jpg";

export function Hero() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 15 });
  const sy = useSpring(my, { stiffness: 60, damping: 15 });
  const rotX = useTransform(sy, [-1, 1], [6, -6]);
  const rotY = useTransform(sx, [-1, 1], [-8, 8]);
  const tx = useTransform(sx, [-1, 1], [-18, 18]);
  const ty = useTransform(sy, [-1, 1], [-18, 18]);

  return (
    <section
      id="top"
      onMouseMove={(e) => {
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
        my.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      className="relative isolate overflow-x-clip pt-16 pb-14 md:pt-28 md:pb-20"
    >
      {/* Ambient blobs */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-24 top-10 h-[420px] w-[420px] rounded-full bg-brand-soft/60 blur-3xl animate-blob" />
        <div className="absolute right-[-120px] top-40 h-[520px] w-[520px] rounded-full bg-brand/30 blur-3xl animate-blob [animation-delay:-6s]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-brand-mist" />
        <div className="absolute inset-0 opacity-[0.35] [background-image:radial-gradient(circle_at_1px_1px,theme(colors.slate.300)_1px,transparent_0)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-5 px-4 md:grid-cols-2 md:gap-8">
        {/* Left */}
        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brand-deep"
          >
            <Sparkles className="h-3.5 w-3.5" />
            Freshly crafted in Wah Cantt
          </motion.div>

          <motion.h1
            initial="hidden"
            animate="show"
            variants={{
              hidden: {},
              show: { transition: { staggerChildren: 0.08 } },
            }}
            className="mt-5 font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-ink sm:text-4xl md:text-5xl lg:text-6xl"
          >
            {["Happiness", "in every", "scoop."].map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 30, filter: "blur(12px)" },
                  show: { opacity: 1, y: 0, filter: "blur(0px)" },
                }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className="mr-3 inline-block"
              >
                {i === 2 ? <span className="text-gradient">{word}</span> : word}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-4 max-w-md text-sm leading-relaxed text-ink-soft md:text-base"
          >
            Premium ice cream, hot waffles, silky falooda, thick milkshakes and
            signature sundaes — handcrafted daily for the moments that matter.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-6 flex flex-wrap items-center gap-2.5"
          >
            <a
              href="#menu"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-deep to-brand px-5.5 py-3 text-xs font-semibold text-white shadow-lg shadow-brand/20 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/30"
            >
              Order Now
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#menu"
              className="inline-flex items-center gap-2 rounded-full glass px-5.5 py-3 text-xs font-semibold text-ink transition hover:-translate-y-0.5"
            >
              Explore Menu
            </a>
          </motion.div>

          <div className="mt-6 grid max-w-sm grid-cols-3 gap-2.5 md:mt-8 md:gap-3">
            {[
              { k: "4.5", l: "Google rating" },
              { k: "142+", l: "Happy reviews" },
              { k: "20+", l: "Signature flavors" },
            ].map((s) => (
              <div key={s.l} className="rounded-xl glass px-2.5 py-2 md:px-3.5 md:py-2.5">
                <div className="font-display text-lg font-extrabold text-ink md:text-xl">{s.k}</div>
                <div className="text-[9px] font-medium uppercase tracking-wider text-ink-soft md:text-[10px]">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right visual */}
        <div className="relative mx-auto w-full max-w-xs px-2 sm:max-w-sm md:max-w-sm lg:max-w-md md:px-0" style={{ perspective: 1200 }}>
          <motion.div
            style={{ rotateX: rotX, rotateY: rotY }}
            className="relative aspect-square"
          >
            <div className="absolute inset-6 rounded-[42%] bg-gradient-to-br from-brand-soft via-white to-brand/40 blur-2xl" />
            <motion.img
              src={heroImg}
              alt="Signature Buddies sundae with fresh strawberries and caramel drizzle"
              width={1280}
              height={1280}
              className="relative z-10 h-full w-full rounded-[36%] object-cover shadow-[0_30px_90px_-25px_rgba(30,144,255,0.45)]"
              style={{ x: tx, y: ty }}
            />

            {/* Floating stat chips */}
            <motion.div
              style={{ x: useTransform(sx, [-1, 1], [10, -10]), y: useTransform(sy, [-1, 1], [10, -10]) }}
              className="absolute -left-3 top-10 z-20 flex items-center gap-2.5 rounded-2xl glass px-4.5 py-3 shadow-lg animate-drift"
            >
              <Star className="h-4.5 w-4.5 fill-amber-400 text-amber-400" />
              <div>
                <div className="text-sm font-bold leading-none text-ink md:text-base">4.5 / 5</div>
                <div className="text-[10px] uppercase tracking-widest text-ink-soft md:text-xs">142+ reviews</div>
              </div>
            </motion.div>
            <motion.div
              style={{ x: useTransform(sx, [-1, 1], [-14, 14]), y: useTransform(sy, [-1, 1], [-8, 8]) }}
              className="absolute -right-3 bottom-16 z-20 flex items-center gap-2.5 rounded-2xl glass px-4.5 py-3 shadow-lg animate-drift [animation-delay:-2s]"
            >
              <MapPin className="h-4.5 w-4.5 text-brand" />
              <div>
                <div className="text-sm font-bold leading-none text-ink md:text-base">Wah Cantt</div>
                <div className="text-[10px] uppercase tracking-widest text-ink-soft md:text-xs">Open daily · 12–1 AM</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}