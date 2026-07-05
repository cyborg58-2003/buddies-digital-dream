import { motion } from "framer-motion";
import { Leaf, Milk, Users, Zap, Camera, Heart } from "lucide-react";

const items = [
  { icon: Leaf, title: "Fresh ingredients", body: "Real fruit, real cream, nothing artificial ever." },
  { icon: Milk, title: "Premium dairy", body: "Locally sourced, slow-churned for silky texture." },
  { icon: Users, title: "Friendly staff", body: "Warm faces who know every regular by name." },
  { icon: Zap, title: "Fast service", body: "In and out in minutes — or dine in and stay a while." },
  { icon: Camera, title: "Instagram worthy", body: "Every scoop is styled to shine on your feed." },
  { icon: Heart, title: "Family friendly", body: "A space built for kids, cousins and late-night crews." },
];

export function Features() {
  return (
    <section className="relative py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">Why Buddies</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight text-ink md:text-5xl">
            The little details that make a big difference.
          </h2>
        </div>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group relative overflow-hidden rounded-3xl border border-border/60 bg-white p-8 transition-all hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_20px_60px_-30px_rgba(30,144,255,0.4)]"
            >
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-brand-soft/40 blur-2xl transition-opacity group-hover:opacity-80" />
              <div className="relative">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br from-brand-deep to-brand text-white shadow-lg shadow-brand/30">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{f.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}