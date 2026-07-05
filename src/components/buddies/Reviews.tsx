import { motion } from "framer-motion";
import { Star } from "lucide-react";

const reviews = [
  { name: "Ayesha K.", role: "Local guide", stars: 5, body: "Honestly the best ice cream in Wah Cantt. The rose falooda is unreal and the staff are the sweetest." },
  { name: "Bilal R.", stars: 5, body: "Bringing the whole family here has become a Friday-night ritual. The waffle stack alone is worth the trip." },
  { name: "Zainab M.", stars: 4, body: "So beautifully presented — my Instagram thanks you. Also, that pistachio scoop tastes like Italy." },
  { name: "Hamza S.", stars: 5, body: "Late-night dessert runs solved. Fresh, fast, and just the right amount of extra." },
  { name: "Nida A.", stars: 5, body: "Clean, modern space and desserts that actually taste as good as they look. Rare combo." },
];

export function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden py-24 md:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-brand-mist to-transparent" />
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">Reviews</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight text-ink md:text-5xl">
              Loved by every kind of dessert person.
            </h2>
          </div>
          <div className="flex items-center gap-4 rounded-2xl glass px-5 py-3">
            <div className="flex">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className={`h-4 w-4 ${i < 4 ? "fill-amber-400 text-amber-400" : "fill-amber-400/40 text-amber-400"}`} />
              ))}
            </div>
            <div>
              <div className="font-display text-lg font-extrabold text-ink">4.5 / 5</div>
              <div className="text-[11px] uppercase tracking-widest text-ink-soft">Based on 142+ Google reviews</div>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="rounded-3xl glass p-6 shadow-[0_10px_40px_-30px_rgba(30,144,255,0.4)]"
            >
              <div className="flex">
                {Array.from({ length: r.stars }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="mt-4 text-[15px] leading-relaxed text-ink">"{r.body}"</p>
              <div className="mt-5 flex items-center gap-3 border-t border-border/60 pt-4">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-deep to-brand text-sm font-bold text-white">
                  {r.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="text-sm font-semibold text-ink">{r.name}</div>
                  {r.role && <div className="text-xs text-ink-soft">{r.role}</div>}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}