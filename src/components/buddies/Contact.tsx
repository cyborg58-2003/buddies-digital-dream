import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Send } from "lucide-react";

export function Contact() {
  const [sent, setSent] = useState(false);
  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-4">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-brand">Say hello</p>
          <h2 className="mt-3 font-display text-4xl font-extrabold leading-tight text-ink md:text-5xl">
            Bookings, catering, or just to chat.
          </h2>
          <p className="mt-4 text-ink-soft">Drop us a note and our team will get back to you within a day.</p>
        </div>

        <motion.form
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="mt-12 grid gap-4 rounded-[32px] border border-border/60 bg-white p-6 shadow-[0_20px_60px_-30px_rgba(30,144,255,0.35)] md:p-10"
        >
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Name</span>
              <input required className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15" />
            </label>
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Phone or email</span>
              <input required className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15" />
            </label>
          </div>
          <label className="block">
            <span className="text-xs font-semibold uppercase tracking-wider text-ink-soft">Message</span>
            <textarea required rows={5} className="mt-2 w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/15" />
          </label>
          <div className="flex items-center justify-between gap-4 pt-2">
            <p className="text-xs text-ink-soft">We'll never share your info.</p>
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-deep to-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5"
            >
              {sent ? (<><Check className="h-4 w-4" /> Sent</>) : (<>Send message <Send className="h-4 w-4" /></>)}
            </button>
          </div>
        </motion.form>
      </div>
    </section>
  );
}