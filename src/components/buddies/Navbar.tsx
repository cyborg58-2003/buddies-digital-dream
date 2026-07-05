import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X, IceCream } from "lucide-react";

const links = [
  { href: "#story", label: "About" },
  { href: "#menu", label: "Menu" },
  { href: "#best", label: "Best Sellers" },
  { href: "#gallery", label: "Gallery" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={`flex items-center justify-between rounded-full px-4 py-2 transition-all duration-500 md:px-6 ${
            scrolled
              ? "glass shadow-[0_8px_40px_-16px_rgba(30,144,255,0.35)]"
              : "bg-transparent"
          }`}
        >
          <a href="#top" className="group flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-brand-deep to-brand text-white shadow-lg shadow-brand/30 transition-transform group-hover:scale-110">
              <IceCream className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-extrabold tracking-tight text-ink">
              Buddies<span className="text-brand">.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative px-3 py-2 text-sm font-medium text-ink/80 transition hover:text-ink"
              >
                {l.label}
                <span className="absolute inset-x-3 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded-full bg-brand transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#menu"
              className="hidden rounded-full bg-gradient-to-r from-brand-deep to-brand px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand/40 md:inline-flex"
            >
              Order Now
            </a>
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen(!open)}
              className="grid h-10 w-10 place-items-center rounded-full glass lg:hidden"
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 rounded-3xl glass p-4 lg:hidden"
          >
            <div className="grid gap-1">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-ink/90 hover:bg-brand-mist"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#menu"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-xl bg-gradient-to-r from-brand-deep to-brand px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Order Now
              </a>
            </div>
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}