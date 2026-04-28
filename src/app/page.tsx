"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Clock, Utensils, Star, Leaf, Car, Coffee, Sparkles } from "lucide-react";
import MenuCard from "@/components/MenuCard";
import ReviewCard from "@/components/ReviewCard";
import SectionTitle from "@/components/SectionTitle";

const popularItems = [
  {
    name: "Mayo Chicken Sandwich",
    description:
      "Tender chicken breast with creamy house mayo, crisp lettuce and fresh tomato on a soft artisan roll.",
    price: "£4.50",
    image:
      "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600&q=80",
    tag: "Customer Favourite",
  },
  {
    name: "Chicken Tikka Sandwich",
    description:
      "Marinated tikka chicken with a fragrant spiced sauce, cucumber and mint yoghurt on fresh bread.",
    price: "£4.80",
    image:
      "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&q=80",
    tag: "Highly Rated",
  },
  {
    name: "Full Breakfast",
    description:
      "The ultimate morning plate — bacon, sausages, eggs, black pudding, beans, toast and more.",
    price: "£7.95",
    image:
      "https://images.unsplash.com/photo-1533920379810-6bedac961555?w=600&q=80",
    tag: "Bestseller",
  },
  {
    name: "Bacon Roll",
    description:
      "Crispy smoked bacon in a warm, soft roll — the perfect simple breakfast treat.",
    price: "£3.20",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80",
  },
  {
    name: "Specialty Coffee",
    description:
      "Smooth espresso-based drinks made with premium beans — flat white, latte, cappuccino and more.",
    price: "From £2.50",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
  },
  {
    name: "Coronation Chicken",
    description:
      "A unique Malaysian-inspired twist on the classic — packed with warming spices and creamy dressing.",
    price: "£4.90",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    tag: "Chef's Special",
  },
];

const reviews = [
  {
    name: "Andre (Dre)",
    rating: 5,
    review:
      "The food was great, I suggest the mayo chicken and chicken tikka. Honestly the best sandwiches in Perth — fresh every time.",
    date: "2024",
  },
  {
    name: "Lynda Mowatt",
    rating: 5,
    review:
      "Lovely coffee and great for a bacon roll. Always a warm welcome from the staff — my go-to morning spot.",
    date: "2024",
  },
  {
    name: "Monica Alghisi",
    rating: 5,
    review:
      "The owner is so friendly and welcoming — you feel right at home. The Malaysian twist in the coronation chicken is absolutely inspired. 5/5 every single time.",
    date: "2024",
  },
  {
    name: "Dubble Jay",
    rating: 5,
    review:
      "Always our place to go for a full breakfast. The portions are generous, everything is cooked perfectly and the atmosphere is brilliant. Highly recommend.",
    date: "2024",
  },
];

const tickerItems = [
  "Fresh Coffee", "Bacon Rolls", "Mayo Chicken", "Full Breakfast",
  "Chicken Tikka", "Flat White", "Brunch Daily", "5-Star Rated",
  "Free Parking", "Dine In", "Takeaway", "Perth's Favourite",
];

const whyUs = [
  { icon: <Star className="w-5 h-5" />, value: "5.0★", label: "Google Rating" },
  { icon: <Leaf className="w-5 h-5" />, value: "100%", label: "Fresh Daily" },
  { icon: <Coffee className="w-5 h-5" />, value: "£1–£20", label: "Great Value" },
  { icon: <Car className="w-5 h-5" />, value: "Free", label: "Street Parking" },
];

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1920&q=85"
            alt="Cozy café interior with warm lighting"
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1a0b06]/88 via-[#2c1810]/65 to-[#1a0b06]/93" />
          {/* Grain texture */}
          <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: "url('data:image/svg+xml,%3Csvg viewBox=\"0 0 256 256\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cfilter id=\"n\"%3E%3CfeTurbulence type=\"fractalNoise\" baseFrequency=\"0.9\" numOctaves=\"4\" stitchTiles=\"stitch\"/%3E%3C/filter%3E%3Crect width=\"100%25\" height=\"100%25\" filter=\"url(%23n)\"%3E%3C/rect%3E%3C/svg%3E')" }} />
        </div>
        {/* Floating decorative orbs */}
        <div className="absolute top-28 right-[8%] w-20 h-20 rounded-full border border-[#c9a96e]/25 bg-[#c9a96e]/8 backdrop-blur-sm hidden lg:flex items-center justify-center animate-float z-[1]">
          <Coffee className="w-7 h-7 text-[#c9a96e]/55" strokeWidth={1.2} />
        </div>
        <div className="absolute top-48 left-[6%] w-14 h-14 rounded-full border border-[#c9a96e]/20 bg-[#c9a96e]/6 backdrop-blur-sm hidden lg:flex items-center justify-center animate-float2 z-[1]">
          <Star className="w-5 h-5 text-[#c9a96e]/55 fill-[#c9a96e]/30" />
        </div>
        <div className="absolute bottom-36 right-[14%] w-12 h-12 rounded-full border border-[#f5f0e8]/15 bg-white/5 backdrop-blur-sm hidden xl:flex items-center justify-center animate-float3 z-[1]">
          <Sparkles className="w-5 h-5 text-[#c9a96e]/50" strokeWidth={1.2} />
        </div>
        <div className="absolute bottom-48 left-[12%] w-16 h-16 rounded-full border border-[#c9a96e]/15 bg-[#c9a96e]/5 hidden xl:flex items-center justify-center animate-float z-[1]" style={{ animationDelay: '2s' }} />

        <div className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto pt-20">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block text-[#c9a96e] text-xs font-semibold tracking-[0.25em] uppercase mb-6"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Perth · Scotland · Est. locally loved
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-serif text-5xl sm:text-6xl md:text-7xl font-black text-[#f5f0e8] leading-[1.08] tracking-tight mb-6 drop-shadow-2xl"
            style={{ fontFamily: "var(--font-heading)", textShadow: "0 4px 32px rgba(0,0,0,0.4)" }}
          >
            Fresh Coffee,
            <br />
            <span className="text-[#c9a96e] italic">Delicious Food,</span>
            <br />
            Warm Welcome.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[#ddd0c0] text-lg md:text-xl leading-relaxed mb-10 max-w-2xl mx-auto font-light"
            style={{ fontFamily: 'var(--font-display)', textShadow: '0 2px 12px rgba(0,0,0,0.3)' }}
          >
            Perth's favourite neighbourhood café — handcrafted sandwiches,
            hearty breakfasts and premium coffee served with genuine warmth at
            175 Rannoch Road.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/menu"
              className="inline-flex items-center justify-center gap-2 bg-[#c9a96e] text-[#2c1810] px-8 py-4 rounded-full font-bold text-sm tracking-wide hover:bg-[#e0bc7a] transition-all duration-300 shadow-[0_8px_32px_rgba(201,169,110,0.4)] hover:shadow-[0_12px_40px_rgba(201,169,110,0.55)] hover:-translate-y-1 animate-glow"
            style={{ fontFamily: 'var(--font-display)' }}
            >
              View Menu <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 border-2 border-[#f5f0e8]/40 text-[#f5f0e8] px-8 py-4 rounded-full font-semibold text-sm tracking-wide hover:bg-[#f5f0e8]/12 hover:border-[#f5f0e8]/80 transition-all duration-300 backdrop-blur-sm hover:-translate-y-1"
            style={{ fontFamily: 'var(--font-display)' }}
            >
              Visit Us <MapPin className="w-4 h-4" />
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-16 flex flex-wrap justify-center gap-8 sm:gap-12"
          >
            {[
              { value: "5★", label: "Google Rated" },
              { value: "£1–£20", label: "Price Range" },
              { value: "Free", label: "Street Parking" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-2xl font-bold text-[#c9a96e]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {stat.value}
                </div>
                <div className="text-xs text-[#a89888] tracking-wide mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <div className="w-6 h-10 rounded-full border-2 border-[#f5f0e8]/40 flex justify-center pt-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1 h-2 bg-[#c9a96e] rounded-full"
            />
          </div>
        </motion.div>
      </section>

      {/* ── INFO STRIP ───────────────────────────────────────────────── */}
      <section className="bg-[#1e0f09] py-5">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="flex flex-wrap justify-center gap-6 sm:gap-12">
            {[
              { icon: <MapPin className="w-4 h-4" />, text: "175 Rannoch Road, Perth" },
              { icon: <Clock className="w-4 h-4" />, text: "Mon–Fri 7:30am–4pm · Sat–Sun 8am–3pm" },
              { icon: <Utensils className="w-4 h-4" />, text: "Dine-in & Takeaway Available" },
            ].map((item) => (
              <div key={item.text} className="flex items-center gap-2 text-[#c9a96e] text-xs font-medium tracking-wide">
                {item.icon}
                <span className="text-[#d4c4b4]">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MARQUEE TICKER ───────────────────────────────────────────── */}
      <div className="bg-[#c9a96e] overflow-hidden py-3.5 border-y border-[#b8945a]/40" aria-hidden="true">
        <div className="flex w-max animate-marquee">
          {[...tickerItems, ...tickerItems, ...tickerItems].map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-2.5 px-5 text-[#2c1810] font-bold text-[11px] uppercase tracking-[0.18em] whitespace-nowrap"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              <span className="w-1 h-1 rounded-full bg-[#2c1810]/40 flex-shrink-0" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── WHY CHOOSE US ────────────────────────────────────────────── */}
      <section className="py-14 bg-white border-b border-[#f0e8dc]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {whyUs.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.09 }}
                className="group text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#f5ede3] group-hover:bg-[#8b5e3c] flex items-center justify-center text-[#8b5e3c] group-hover:text-[#f5f0e8] mx-auto mb-3 transition-all duration-300 shadow-sm group-hover:shadow-md group-hover:-translate-y-1">
                  {s.icon}
                </div>
                <div className="text-2xl font-black text-[#2c1810]" style={{ fontFamily: 'var(--font-heading)' }}>{s.value}</div>
                <div className="text-xs text-[#7a6458] mt-1 font-semibold tracking-wide" style={{ fontFamily: 'var(--font-display)' }}>{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT PREVIEW ────────────────────────────────────────────── */}
      <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative h-[420px] rounded-3xl overflow-hidden shadow-xl">
              <Image
                src="https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=800&q=80"
                alt="Brunch Lunch and Munch café interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-2xl overflow-hidden shadow-xl border-4 border-[#faf8f5] hidden sm:block">
              <Image
                src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=300&q=80"
                alt="Freshly brewed coffee"
                fill
                className="object-cover"
                sizes="192px"
              />
            </div>
            <div className="absolute -top-5 -left-5 bg-[#c9a96e] text-[#2c1810] rounded-2xl p-4 shadow-lg hidden sm:block">
              <div className="text-2xl font-bold" style={{ fontFamily: "var(--font-heading)" }}>5★</div>
              <div className="text-xs font-semibold">Google Rated</div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#c9a96e] text-xs font-semibold tracking-[0.2em] uppercase">Our Story</span>
            <h2
              className="mt-3 font-serif text-4xl md:text-5xl font-bold text-[#2c1810] leading-tight"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              More than just<br />a coffee shop
            </h2>
            <div className="mt-5 h-[2px] w-12 bg-[#c9a96e] rounded-full" />
            <p className="mt-6 text-[#7a6458] leading-relaxed text-base">
              Nestled in the heart of Perth, Brunch, Lunch &amp; Munch is a place where every visit feels like coming home. Our welcoming owner and friendly team pour passion into every plate and cup — from perfectly brewed flat whites to hearty full breakfasts.
            </p>
            <p className="mt-4 text-[#7a6458] leading-relaxed text-base">
              What makes us special? It's the small details — the freshly baked rolls, the unique Malaysian-inspired coronation chicken, and the genuine smile that greets you at the door every morning.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/about" className="inline-flex items-center gap-2 bg-[#8b5e3c] text-[#f5f0e8] px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#6b3f2a] transition-colors duration-300">
                Our Story <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/menu" className="inline-flex items-center gap-2 border-2 border-[#8b5e3c] text-[#8b5e3c] px-6 py-3 rounded-full font-semibold text-sm hover:bg-[#8b5e3c] hover:text-[#f5f0e8] transition-all duration-300">
                View Menu
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── POPULAR ITEMS ────────────────────────────────────────────── */}
      <section className="py-24 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle
            eyebrow="Our Menu"
            title="Customer Favourites"
            subtitle="Fresh ingredients, bold flavours and generous portions — here's what keeps our regulars coming back."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularItems.map((item, i) => (
              <MenuCard key={item.name} {...item} delay={i * 0.08} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/menu" className="inline-flex items-center gap-2 bg-[#8b5e3c] text-[#f5f0e8] px-8 py-4 rounded-full font-semibold text-sm hover:bg-[#6b3f2a] transition-colors duration-300 shadow-md hover:shadow-lg">
              Full Menu <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── GALLERY STRIP ────────────────────────────────────────────── */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6">
        <SectionTitle
          eyebrow="Gallery"
          title="A Taste of What Awaits"
          subtitle="Every dish is made with care and served with pride."
        />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { src: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80", alt: "Coffee", tall: true },
            { src: "https://images.unsplash.com/photo-1533920379810-6bedac961555?w=500&q=80", alt: "Full Breakfast", tall: false },
            { src: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=500&q=80", alt: "Sandwich", tall: false },
            { src: "https://images.unsplash.com/photo-1445116572660-236099ec97a0?w=500&q=80", alt: "Café interior", tall: true },
            { src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&q=80", alt: "Food plate", tall: false },
            { src: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80", alt: "Bacon roll", tall: false },
            { src: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=500&q=80", alt: "Chicken tikka", tall: false },
            { src: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=500&q=80", alt: "Espresso", tall: false },
          ].map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`relative rounded-2xl overflow-hidden group cursor-pointer ${img.tall ? "row-span-2 h-[480px]" : "h-[220px]"}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-[#2c1810]/0 group-hover:bg-[#2c1810]/30 transition-colors duration-300 rounded-2xl" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── REVIEWS ──────────────────────────────────────────────────── */}
      <section className="py-24 bg-[#2c1810]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle
            eyebrow="What People Say"
            title="Loved by Perth"
            subtitle="Don't just take our word for it — here's what our wonderful regulars have to say."
            light
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((r, i) => (
              <ReviewCard key={r.name} {...r} delay={i * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ───────────────────────────────────────────────── */}
      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
            alt="Café food spread"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#8b5e3c]/85" />
        </div>
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="font-serif text-4xl md:text-5xl font-bold text-[#f5f0e8] mb-5"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Ready for the best breakfast in Perth?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-[#e8d8c8] text-lg mb-10"
          >
            Pop in for a dine-in experience or grab a takeaway — we're waiting to serve you.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 bg-[#c9a96e] text-[#2c1810] px-8 py-4 rounded-full font-bold text-sm hover:bg-[#b8945a] transition-colors duration-300 shadow-lg">
              Visit Us Today <MapPin className="w-4 h-4" />
            </Link>
            <Link href="/menu" className="inline-flex items-center justify-center gap-2 border-2 border-[#f5f0e8] text-[#f5f0e8] px-8 py-4 rounded-full font-semibold text-sm hover:bg-[#f5f0e8]/15 transition-colors duration-300">
              Order Takeaway <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

