import { IceCream, Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-10 overflow-hidden bg-gradient-to-br from-brand-deep via-brand to-[oklch(0.55_0.18_235)] text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-white/10 blur-3xl" />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-16 md:py-24">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white text-brand-deep"><IceCream className="h-5 w-5" /></span>
              <span className="font-display text-2xl font-extrabold">Buddies</span>
            </div>
            <p className="mt-5 max-w-sm text-white/80">Happiness in every scoop. Handcrafted desserts in Wah Cantt, made with real ingredients and a lot of love.</p>
            <form onSubmit={(e) => e.preventDefault()} className="mt-8 flex max-w-md items-center gap-2 rounded-full bg-white/15 p-1.5 backdrop-blur-md">
              <input placeholder="Get sweet updates" className="flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-white/60 focus:outline-none" />
              <button className="rounded-full bg-white px-5 py-2 text-sm font-semibold text-brand-deep transition hover:bg-white/90">Subscribe</button>
            </form>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-white/70">Explore</div>
              <ul className="mt-4 space-y-2 text-sm text-white/90">
                <li><a href="#menu" className="hover:text-white">Menu</a></li>
                <li><a href="#best" className="hover:text-white">Best sellers</a></li>
                <li><a href="#gallery" className="hover:text-white">Gallery</a></li>
                <li><a href="#reviews" className="hover:text-white">Reviews</a></li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-white/70">Visit</div>
              <ul className="mt-4 space-y-2 text-sm text-white/90">
                <li>The Mall Road</li>
                <li>Wah Cantt, Punjab</li>
                <li>Daily · 12 PM – 1 AM</li>
              </ul>
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-white/70">Follow</div>
              <div className="mt-4 flex gap-3">
                <a href="#" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full bg-white/15 hover:bg-white/25 transition"><Instagram className="h-4 w-4" /></a>
                <a href="#" aria-label="Facebook" className="grid h-10 w-10 place-items-center rounded-full bg-white/15 hover:bg-white/25 transition"><Facebook className="h-4 w-4" /></a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/70 md:flex-row">
          <p>© {new Date().getFullYear()} Buddies Ice Cream. All rights reserved.</p>
          <p>Handcrafted in Wah Cantt.</p>
        </div>
      </div>
    </footer>
  );
}