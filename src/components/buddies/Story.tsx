import { motion } from "framer-motion";

export function Story() {
  return (
    <section id="story" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid gap-14 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="text-xs font-semibold uppercase tracking-[0.22em] text-brand"
            >
              Our story
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7 }}
              className="mt-4 font-display text-4xl font-extrabold leading-tight text-ink md:text-5xl"
            >
              Late nights, family drives, and a scoop that started it all.
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="space-y-6 text-lg leading-relaxed text-ink-soft md:col-span-7"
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
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                ["100%", "Fresh dairy"],
                ["Daily", "Handcrafted"],
                ["1 shop", "Big heart"],
              ].map(([k, l]) => (
                <div key={l} className="rounded-2xl border border-border/60 bg-white/60 p-4">
                  <div className="font-display text-2xl font-extrabold text-ink">{k}</div>
                  <div className="text-xs uppercase tracking-wider text-ink-soft">{l}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}