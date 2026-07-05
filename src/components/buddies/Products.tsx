import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Heart, Plus } from "lucide-react";
import iceCream from "@/assets/product-icecream.jpg";
import falooda from "@/assets/product-falooda.jpg";
import waffle from "@/assets/product-waffle.jpg";
import milkshake from "@/assets/product-milkshake.jpg";
import sundae from "@/assets/product-sundae.jpg";

const items = [
  { img: iceCream, name: "Pistachio Cone", cat: "Ice Cream", note: "Roasted pistachio, Sicilian style", price: "Rs 450", badge: "Signature" },
  { img: falooda, name: "Rose Falooda", cat: "Falooda", note: "Rose syrup, vermicelli, malai", price: "Rs 550", badge: "Classic" },
  { img: waffle, name: "Nutella Waffle Stack", cat: "Hot Waffles", note: "Belgian waffle, vanilla scoop", price: "Rs 850", badge: "Popular" },
  { img: milkshake, name: "Triple Chocolate Shake", cat: "Milkshakes", note: "Dark, milk & white chocolate", price: "Rs 650", badge: "New" },
  { img: sundae, name: "Rainbow Sundae", cat: "Sundaes", note: "Five scoops, all the toppings", price: "Rs 950", badge: "Sharing" },
  { img: iceCream, name: "Salted Caramel", cat: "Ice Cream", note: "House-made caramel, sea salt", price: "Rs 480", badge: "Loved" },
];

function ProductCard({ item, i }: { item: (typeof items)[number]; i: number }) {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 100, damping: 12 });
  const sy = useSpring(my, { stiffness: 100, damping: 12 });
  const rx = useTransform(sy, [-1, 1], [8, -8]);
  const ry = useTransform(sx, [-1, 1], [-10, 10]);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: i * 0.05 }}
      onMouseMove={(e) => {
        const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 2 - 1);
        my.set(((e.clientY - r.top) / r.height) * 2 - 1);
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      style={{ perspective: 1000 }}
      className="group relative"
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry }}
        className="relative overflow-hidden rounded-2xl border border-border/60 bg-white p-2 shadow-[0_10px_40px_-20px_rgba(30,144,255,0.35)] transition-shadow duration-500 sm:rounded-[28px] sm:p-3 hover:shadow-[0_30px_80px_-30px_rgba(30,144,255,0.55)]"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-brand-mist sm:rounded-[20px]">
          <img
            src={item.img}
            alt={item.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
          />
          <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-brand-deep sm:left-3 sm:top-3 sm:px-3 sm:py-1 sm:text-[10px]">
            {item.badge}
          </span>
          <button
            aria-label="Favorite"
            className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full glass text-brand-deep transition hover:scale-110 sm:right-3 sm:top-3 sm:h-9 sm:w-9"
          >
            <Heart className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>
        </div>
        <div className="flex items-end justify-between gap-2 px-1.5 pt-3 pb-1.5 sm:gap-4 sm:px-2 sm:pt-4 sm:pb-2">
          <div className="min-w-0">
            <div className="text-[9px] font-semibold uppercase tracking-widest text-brand sm:text-[11px]">{item.cat}</div>
            <h3 className="mt-0.5 font-display text-sm font-bold text-ink sm:mt-1 sm:text-lg">{item.name}</h3>
            <p className="mt-0.5 hidden text-sm text-ink-soft sm:mt-1 sm:block">{item.note}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-1.5 sm:gap-2">
            <span className="font-display text-sm font-extrabold text-ink sm:text-base">{item.price}</span>
            <button
              aria-label="Quick order"
              className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-brand-deep to-brand text-white shadow-lg shadow-brand/30 transition hover:scale-110 sm:h-9 sm:w-9"
            >
              <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function Products() {
  return (
    <section id="menu" className="relative py-24 md:py-32">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-40 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-brand-soft/40 blur-3xl" />
      </div>
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">Signature menu</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-extrabold leading-tight text-ink md:text-5xl">
              Desserts worth <span className="text-gradient">crossing town for.</span>
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {["All", "Ice Cream", "Falooda", "Waffles", "Milkshakes", "Sundaes"].map((c, i) => (
              <button
                key={c}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  i === 0
                    ? "bg-ink text-white"
                    : "border border-border bg-white text-ink-soft hover:border-brand hover:text-brand-deep"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
          {items.map((it, i) => (
            <ProductCard key={it.name} item={it} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}