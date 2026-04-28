"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Heart, Leaf, Star, Coffee } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";

const values = [
  {
    icon: <Coffee className="w-6 h-6" />,
    title: "Premium Coffee",
    description:
      "Every cup starts with carefully sourced beans, ground fresh and brewed with precision — never rushed.",
  },
  {
    icon: <Leaf className="w-6 h-6" />,
    title: "Fresh Daily",
    description:
      "Our bread arrives every morning. Sandwiches are made to order. If it's not fresh, it's not on the menu.",
  },
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Made with Heart",
    description:
      "Our owner's warmth is baked into everything — from the friendly greeting to the food on your plate.",
  },
  {
    icon: <Star className="w-6 h-6" />,
    title: "5-Star Service",
    description:
      "Our regulars keep coming back not just for the food — but for the genuine, personal experience.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── PAGE HERO ────────────────────────────────────────────────── */}
      <section className="relative pt-36 pb-24 overflow-hidden bg-[#2c1810]">
        <div className="absolute inset-0 z-0 opacity-30">
          <Image
            src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=1600&q=80"
            alt="Café interior"
            fill
            className="object-cover"
            sizes="100vw"
          />
        </div>
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block text-[#c9a96e] text-xs font-semibold tracking-[0.25em] uppercase mb-4"
          >
            Our Story
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl font-bold text-[#f5f0e8] leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Where Perth Comes
            <br />
            <span className="text-[#c9a96e]">for Breakfast</span>
          </motion.h1>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-6 h-[2px] w-14 bg-[#c9a96e] rounded-full mx-auto"
          />
        </div>
      </section>

      {/* ── STORY SECTION ────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#c9a96e] text-xs font-semibold tracking-[0.2em] uppercase">
              Who We Are
            </span>
            <h2
              className="mt-3 font-serif text-4xl md:text-5xl font-bold text-[#2c1810] leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              A café built on
              <br />
              warmth &amp; flavour
            </h2>
            <div className="mt-5 h-[2px] w-12 bg-[#c9a96e] rounded-full" />
            <div className="mt-6 space-y-4 text-[#7a6458] leading-relaxed text-base">
              <p>
                Brunch, Lunch &amp; Munch opened its doors with one simple
                mission: to be the kind of café people in Perth can call their
                own. A place where the coffee is always hot, the food is always
                fresh and the welcome is always genuine.
              </p>
              <p>
                Our owner brings a unique culinary perspective — blending
                classic café favourites with unexpected flavour inspirations
                from afar. That's where our celebrated Malaysian-inspired
                coronation chicken comes from, a dish that perfectly captures
                the spirit of this café: familiar, yet delightfully surprising.
              </p>
              <p>
                Every morning we prep fresh. Every sandwich is made to order.
                Every coffee is pulled with care. It's a simple approach —
                but it's one our loyal regulars absolutely love.
              </p>
            </div>
            <div className="mt-8">
              <Link
                href="/menu"
                className="inline-flex items-center gap-2 bg-[#8b5e3c] text-[#f5f0e8] px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#6b3f2a] transition-colors duration-300"
              >
                Explore Our Menu <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative h-[500px] rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&q=80"
                alt="Interior of Brunch Lunch and Munch café"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 w-44 h-44 rounded-2xl overflow-hidden border-4 border-[#faf8f5] shadow-xl hidden sm:block">
              <Image
                src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&q=80"
                alt="Fresh coffee being poured"
                fill
                className="object-cover"
                sizes="176px"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle
            eyebrow="What We Stand For"
            title="Our Promise to You"
            subtitle="Everything we do is guided by four core principles that shape your experience every single visit."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-7 shadow-sm border border-[#e8ddd0] hover:shadow-md hover:-translate-y-1 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-[#f5f0e8] flex items-center justify-center text-[#8b5e3c] mb-5">
                  {v.icon}
                </div>
                <h3
                  className="font-serif text-xl font-bold text-[#2c1810] mb-3"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {v.title}
                </h3>
                <p className="text-sm text-[#7a6458] leading-relaxed">
                  {v.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TEAM IMAGE ───────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="grid grid-cols-2 gap-4"
          >
            <div className="relative h-72 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&q=80"
                alt="Coffee preparation"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <div className="relative h-72 rounded-2xl overflow-hidden shadow-lg mt-8">
              <Image
                src="https://images.unsplash.com/photo-1533920379810-6bedac961555?w=500&q=80"
                alt="Fresh breakfast plate"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <div className="relative h-72 rounded-2xl overflow-hidden shadow-lg -mt-8">
              <Image
                src="https://images.unsplash.com/photo-1553909489-cd47e0907980?w=500&q=80"
                alt="Handcrafted sandwich"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
            <div className="relative h-72 rounded-2xl overflow-hidden shadow-lg">
              <Image
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80"
                alt="Delicious café food"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 50vw, 25vw"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#c9a96e] text-xs font-semibold tracking-[0.2em] uppercase">
              The Experience
            </span>
            <h2
              className="mt-3 font-serif text-4xl md:text-5xl font-bold text-[#2c1810] leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Come for the food,
              <br />
              stay for the vibe
            </h2>
            <div className="mt-5 h-[2px] w-12 bg-[#c9a96e] rounded-full" />
            <div className="mt-6 space-y-4 text-[#7a6458] leading-relaxed">
              <p>
                Step inside Brunch, Lunch &amp; Munch and you'll immediately
                feel the warmth. Soft lighting, the gentle hum of conversation
                and the irresistible aroma of fresh coffee brewing — it's
                exactly the kind of place you want to linger.
              </p>
              <p>
                Whether you're popping in solo for a quick coffee and bacon
                roll before work, catching up with a friend over brunch, or
                treating the family to a proper full breakfast on the weekend
                — there's a table with your name on it.
              </p>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { value: "5★", label: "Rated" },
                { value: "100%", label: "Fresh Daily" },
                { value: "Perth's", label: "Favourite Café" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="bg-[#f5f0e8] rounded-2xl p-4 text-center"
                >
                  <div
                    className="text-2xl font-bold text-[#8b5e3c]"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {s.value}
                  </div>
                  <div className="text-xs text-[#9a8070] mt-1">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────── */}
      <section className="py-20 bg-[#8b5e3c]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl font-bold text-[#f5f0e8]"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Come visit us in Perth
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 text-[#e8d8c8] text-lg"
          >
            175 Rannoch Road · Dine-in · Takeaway · Free Street Parking
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-[#c9a96e] text-[#2c1810] px-8 py-4 rounded-full font-bold text-sm hover:bg-[#b8945a] transition-colors duration-300"
            >
              Get Directions <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/menu"
              className="inline-flex items-center justify-center gap-2 border-2 border-[#f5f0e8] text-[#f5f0e8] px-8 py-4 rounded-full font-semibold text-sm hover:bg-[#f5f0e8]/15 transition-colors duration-300"
            >
              View Menu
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
