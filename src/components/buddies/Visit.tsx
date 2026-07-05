import { MapPin, Phone, Clock, Navigation2 } from "lucide-react";
import storefront from "@/assets/storefront.jpg";

export function Visit() {
  return (
    <section id="visit" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid overflow-hidden rounded-[36px] border border-border/60 bg-white shadow-[0_30px_100px_-40px_rgba(30,144,255,0.35)] md:grid-cols-2">
          <div className="relative aspect-[4/3] md:aspect-auto">
            <img src={storefront} alt="Buddies Ice Cream storefront in Wah Cantt" loading="lazy" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent" />
            <div className="absolute left-6 top-6 rounded-full bg-white/90 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-brand-deep">
              Now open
            </div>
          </div>
          <div className="p-8 md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">Visit us</p>
            <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight text-ink md:text-5xl">
              Come say hi in Wah Cantt.
            </h2>
            <p className="mt-4 text-ink-soft">Pull up a stool, grab a scoop, and stay a while. We're open every day, from lunch till the last late-night craving.</p>

            <ul className="mt-8 space-y-4">
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-brand-mist text-brand-deep"><MapPin className="h-4 w-4" /></span>
                <div>
                  <div className="text-sm font-semibold text-ink">The Mall Road, Wah Cantt</div>
                  <div className="text-sm text-ink-soft">Punjab, Pakistan</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-brand-mist text-brand-deep"><Clock className="h-4 w-4" /></span>
                <div>
                  <div className="text-sm font-semibold text-ink">Open daily · 12:00 PM – 1:00 AM</div>
                  <div className="text-sm text-ink-soft">Extended hours on weekends</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-0.5 grid h-9 w-9 place-items-center rounded-xl bg-brand-mist text-brand-deep"><Phone className="h-4 w-4" /></span>
                <div>
                  <div className="text-sm font-semibold text-ink">+92 300 000 0000</div>
                  <div className="text-sm text-ink-soft">Call for pickup orders</div>
                </div>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href="tel:+920000000000" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-deep to-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 hover:-translate-y-0.5 transition-all">
                <Phone className="h-4 w-4" /> Call
              </a>
              <a href="https://maps.google.com/?q=Wah+Cantt" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-brand hover:text-brand-deep transition">
                <Navigation2 className="h-4 w-4" /> Directions
              </a>
              <a href="#menu" className="inline-flex items-center gap-2 rounded-full glass px-6 py-3 text-sm font-semibold text-ink">
                Order pickup
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}