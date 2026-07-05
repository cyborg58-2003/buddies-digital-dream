import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useCallback } from "react";
import iceCream from "@/assets/product-icecream.jpg";
import falooda from "@/assets/product-falooda.jpg";
import waffle from "@/assets/product-waffle.jpg";
import milkshake from "@/assets/product-milkshake.jpg";
import sundae from "@/assets/product-sundae.jpg";

const slides = [
  { img: sundae, name: "Rainbow Sundae", tag: "#1 Best Seller" },
  { img: waffle, name: "Nutella Waffle Stack", tag: "Fan Favorite" },
  { img: falooda, name: "Rose Falooda", tag: "Timeless" },
  { img: milkshake, name: "Triple Chocolate Shake", tag: "Limited" },
  { img: iceCream, name: "Pistachio Cone", tag: "Signature" },
];

export function BestSellers() {
  const [ref, api] = useEmblaCarousel({ align: "start", loop: true, dragFree: true });
  const prev = useCallback(() => api?.scrollPrev(), [api]);
  const next = useCallback(() => api?.scrollNext(), [api]);

  return (
    <section id="best" className="relative py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-4">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">Best sellers</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight text-ink md:text-5xl">
              The crowd favorites.
            </h2>
          </div>
          <div className="flex gap-2">
            <button onClick={prev} aria-label="Previous" className="grid h-11 w-11 place-items-center rounded-full border border-border bg-white text-ink transition hover:border-brand hover:text-brand">
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button onClick={next} aria-label="Next" className="grid h-11 w-11 place-items-center rounded-full bg-ink text-white transition hover:bg-brand-deep">
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div ref={ref} className="overflow-hidden">
        <div className="ml-4 flex gap-5 pl-[max(1rem,calc((100vw-80rem)/2))] md:gap-6">
          {slides.map((s) => (
            <div key={s.name} className="relative shrink-0 basis-[78%] overflow-hidden rounded-[32px] sm:basis-[55%] md:basis-[42%] lg:basis-[32%]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]">
                <img src={s.img} alt={s.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />
                <div className="absolute inset-x-6 bottom-6">
                  <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-brand-deep">{s.tag}</span>
                  <h3 className="mt-3 font-display text-2xl font-extrabold text-white">{s.name}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}