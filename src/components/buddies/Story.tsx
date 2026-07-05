import { motion } from "framer-motion";
import { Sparkles, Heart, Milk, Store, MapPin } from "lucide-react";
import storefrontImg from "@/assets/storefront.jpg";

export function Story() {
  return (
    <section id="story" className="relative overflow-hidden pt-12 pb-10 md:pt-20 md:pb-16">
      {/* Ambient background decoration */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[10%] top-[20%] h-[350px] w-[350px] rounded-full bg-brand-soft/40 blur-3xl animate-blob" />
        <div className="absolute right-[5%] bottom-[10%] h-[400px] w-[400px] rounded-full bg-amber-100/50 blur-3xl animate-blob [animation-delay:-4s]" />
      </div>

      <div className="mx-auto max-w-7xl px-4">
        <div className="grid items-center gap-16 md:grid-cols-12">
          {/* Left Column: Text & Stats */}
          <div className="md:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-mist px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-brand-deep border border-brand/10"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Our story
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="mt-4 font-display text-3xl font-extrabold leading-tight text-ink md:text-4xl"
            >
              Late nights, family drives, and a scoop that started it all.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="mt-4 space-y-4 text-sm leading-relaxed text-ink-soft md:text-base"
            >
              <p>
                Buddies began with a simple belief — that a great scoop of ice
                cream can turn any evening into a memory. Made with premium
                dairy, real fruit and quiet obsession, every dessert we serve is
                designed to be shared.
              </p>
              <p>
                From the first taste to the last drip on the cone, we craft each
                recipe by hand right here in Wah Cantt. Come for the ice cream —
                stay for the small, delicious moments in between.
              </p>
            </motion.div>

            {/* Stats Cards Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mt-6 grid grid-cols-3 gap-3.5"
            >
              {[
                { k: "100%", l: "Fresh dairy", icon: Milk, bg: "bg-blue-50/50 text-blue-600 border-blue-100" },
                { k: "Daily", l: "Handcrafted", icon: Sparkles, bg: "bg-amber-50/50 text-amber-600 border-amber-100" },
                { k: "1 shop", l: "Big heart", icon: Heart, bg: "bg-rose-50/50 text-rose-600 border-rose-100" },
              ].map(({ k, l, icon: Icon, bg }) => (
                <div
                  key={l}
                  className="group rounded-2xl border border-border/50 bg-white/60 p-3 transition-all duration-300 hover:-translate-y-1 hover:border-brand/30 hover:bg-white/80 hover:shadow-lg hover:shadow-brand/5 dark:bg-card/50"
                >
                  <div className={`inline-flex rounded-xl border p-1.5 ${bg} mb-2.5 group-hover:scale-110 transition-transform`}>
                    <Icon className="h-4.5 w-4.5" />
                  </div>
                  <div className="font-display text-lg font-extrabold text-ink md:text-xl">{k}</div>
                  <div className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-ink-soft md:text-[10px]">{l}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Visual Showcase */}
          <div className="relative flex items-center justify-center px-4 md:col-span-6 md:px-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="relative w-full max-w-xs md:max-w-sm"
            >
              {/* Decorative frame elements */}
              <div className="absolute -inset-4 rounded-[2.5rem] border-2 border-dashed border-brand/20 -z-10" />
              
              {/* Main Storefront Image */}
              <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-2xl shadow-brand/10 transition-transform duration-500 hover:scale-[1.01]">
                <img
                  src={storefrontImg}
                  alt="Buddies storefront in Wah Cantt"
                  className="aspect-[4/3] w-full object-cover md:aspect-[3/4] lg:aspect-square"
                />
              </div>

              {/* Floating badge 1: Location */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.6 }}
                className="absolute -right-2 top-8 md:-right-6 z-10 flex items-center gap-2.5 rounded-2xl border border-border/50 bg-white/95 p-3 shadow-xl shadow-brand/5 backdrop-blur-md dark:bg-card/95"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-soft/50 text-brand-deep">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-ink">Wah Cantt</div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-ink-soft">Come visit us</div>
                </div>
              </motion.div>

              {/* Floating badge 2: Established */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="absolute -left-2 bottom-8 md:-left-6 z-10 flex items-center gap-2.5 rounded-2xl border border-border/50 bg-white/95 p-3 shadow-xl shadow-brand/5 backdrop-blur-md dark:bg-card/95"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                  <Store className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-ink">Established 2024</div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-ink-soft">Wah Cantt's Favorite</div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}