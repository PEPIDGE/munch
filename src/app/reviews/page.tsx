"use client";

import { motion } from "framer-motion";
import { Star, Quote, ThumbsUp } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";

const reviews = [
  {
    name: "Andre (Dre)",
    initials: "AD",
    rating: 5,
    review:
      "The food was great, I suggest the mayo chicken and chicken tikka. Honestly the best sandwiches in Perth — fresh every time I visit. Never disappointed. Will definitely be back again and again.",
    highlight: "Best sandwiches in Perth",
    category: "Sandwiches",
    date: "November 2024",
  },
  {
    name: "Lynda Mowatt",
    initials: "LM",
    rating: 5,
    review:
      "Lovely coffee and great for a bacon roll. Always a warm welcome from the staff. It's become my go-to morning spot — there's nowhere else I'd rather start my day in Perth.",
    highlight: "My go-to morning spot",
    category: "Coffee & Breakfast",
    date: "October 2024",
  },
  {
    name: "Monica Alghisi",
    initials: "MA",
    rating: 5,
    review:
      "The owner is so friendly and welcoming — you feel right at home the moment you walk in. The Malaysian twist in the coronation chicken is absolutely inspired and unlike anything else in Perth. 5/5 every single time. Highly recommend to everyone.",
    highlight: "5/5 every single time",
    category: "Sandwiches & Atmosphere",
    date: "September 2024",
    featured: true,
  },
  {
    name: "Dubble Jay",
    initials: "DJ",
    rating: 5,
    review:
      "Always our place to go for a full breakfast. The portions are generous, everything is cooked to perfection and the atmosphere is brilliant. A must-visit for anyone in Perth. We've been coming for years and it never lets us down.",
    highlight: "Always our place for full breakfast",
    category: "Full Breakfast",
    date: "August 2024",
  },
  {
    name: "Sarah T.",
    initials: "ST",
    rating: 5,
    review:
      "Popped in on a Saturday morning and was absolutely delighted. The flat white was one of the best I've had — smooth, perfectly balanced and not too hot. The bacon roll was incredible. Can't wait to come back.",
    highlight: "One of the best flat whites",
    category: "Coffee",
    date: "October 2024",
  },
  {
    name: "James McAllister",
    initials: "JM",
    rating: 5,
    review:
      "Brilliant little café with a really welcoming atmosphere. The chicken tikka sandwich is something else — genuinely unique flavour that I've been thinking about since. Great value for money too.",
    highlight: "Genuinely unique flavour",
    category: "Sandwiches",
    date: "September 2024",
  },
  {
    name: "Rachel Burns",
    initials: "RB",
    rating: 5,
    review:
      "Love this place! The staff are always so friendly and the food is consistently brilliant. Perfect for a quick takeaway or a relaxed sit-down. The coronation chicken is an absolute must-try.",
    highlight: "Consistently brilliant",
    category: "Takeaway",
    date: "July 2024",
  },
  {
    name: "Fraser Campbell",
    initials: "FC",
    rating: 5,
    review:
      "The full breakfast here is unrivalled in Perth. Everything cooked perfectly, great portions and not over-priced at all. It's the kind of breakfast that sets you up for the whole day. A Perth institution.",
    highlight: "Unrivalled in Perth",
    category: "Full Breakfast",
    date: "June 2024",
  },
];

const stats = [
  { value: "5.0", label: "Average Rating", sub: "Google Reviews" },
  { value: "100%", label: "Would Recommend", sub: "Our customers" },
  { value: "★★★★★", label: "Every Review", sub: "Consistently 5-star" },
];

export default function ReviewsPage() {
  const featured = reviews.find((r) => r.featured);
  const rest = reviews.filter((r) => !r.featured);

  return (
    <>
      {/* ── PAGE HERO ────────────────────────────────────────────────── */}
      <section className="relative pt-36 pb-20 bg-[#2c1810]">
        <div className="text-center px-4 sm:px-6 max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block text-[#c9a96e] text-xs font-semibold tracking-[0.25em] uppercase mb-4"
          >
            Customer Reviews
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl font-bold text-[#f5f0e8] leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Perth Loves
            <br />
            <span className="text-[#c9a96e]">Brunch, Lunch &amp; Munch</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-[#c4b4a4] text-lg leading-relaxed"
          >
            Real words from our wonderful regulars — here's why they keep
            coming back.
          </motion.p>
        </div>
      </section>

      {/* ── STATS BAR ────────────────────────────────────────────────── */}
      <section className="bg-[#c9a96e] py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <div
                  className="text-3xl font-bold text-[#2c1810]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-[#2c1810] mt-1">
                  {stat.label}
                </div>
                <div className="text-xs text-[#6b3f2a] mt-0.5">{stat.sub}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED REVIEW ──────────────────────────────────────────── */}
      {featured && (
        <section className="py-20 px-4 sm:px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative bg-white rounded-3xl p-10 shadow-lg border border-[#e8ddd0] text-center overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#c9a96e] via-[#8b5e3c] to-[#c9a96e]" />
            <Quote className="w-12 h-12 text-[#c9a96e] mx-auto mb-6 opacity-70" strokeWidth={1.5} />
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-[#c9a96e] text-[#c9a96e]" />
              ))}
            </div>
            <p
              className="text-xl md:text-2xl text-[#2c1810] leading-relaxed font-medium mb-8 max-w-2xl mx-auto"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              "{featured.review}"
            </p>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#f5f0e8] flex items-center justify-center">
                <span
                  className="text-lg font-bold text-[#8b5e3c]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {featured.initials}
                </span>
              </div>
              <div className="text-left">
                <div className="font-bold text-[#2c1810]">{featured.name}</div>
                <div className="text-sm text-[#9a8070]">
                  {featured.category} · {featured.date}
                </div>
              </div>
            </div>
            <div className="mt-6 inline-flex items-center gap-2 bg-[#f5f0e8] text-[#8b5e3c] px-4 py-2 rounded-full text-sm font-semibold">
              <ThumbsUp className="w-4 h-4" />
              "{featured.highlight}"
            </div>
          </motion.div>
        </section>
      )}

      {/* ── ALL REVIEWS ──────────────────────────────────────────────── */}
      <section className="py-16 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <SectionTitle
            eyebrow="All Reviews"
            title="What Our Customers Say"
            subtitle="Genuine testimonials from the people who know us best."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {rest.map((review, i) => (
              <motion.div
                key={review.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="bg-white rounded-2xl p-7 shadow-sm border border-[#e8ddd0] hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4"
              >
                <Quote className="w-8 h-8 text-[#c9a96e] opacity-60" strokeWidth={1.5} />
                <div className="flex gap-1">
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-[#c9a96e] text-[#c9a96e]" />
                  ))}
                </div>
                <p className="text-[#5a3e35] text-sm leading-relaxed flex-1">
                  "{review.review}"
                </p>
                <div className="pt-2 border-t border-[#f0e8dc]">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-[#f0e8dc] flex items-center justify-center">
                      <span
                        className="text-sm font-bold text-[#8b5e3c]"
                        style={{ fontFamily: "var(--font-heading)" }}
                      >
                        {review.initials}
                      </span>
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-[#2c1810]">
                        {review.name}
                      </div>
                      <div className="text-xs text-[#9a8070]">{review.date}</div>
                    </div>
                  </div>
                  <div className="mt-3 inline-block bg-[#f5f0e8] text-[#8b5e3c] text-xs font-semibold px-3 py-1 rounded-full">
                    {review.category}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── LEAVE A REVIEW CTA ───────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex justify-center gap-1 mb-6">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-8 h-8 fill-[#c9a96e] text-[#c9a96e]" />
              ))}
            </div>
            <h2
              className="font-serif text-4xl font-bold text-[#2c1810] mb-4"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Visited us recently?
            </h2>
            <p className="text-[#7a6458] text-lg mb-8">
              We'd love to hear about your experience. Leave us a review on
              Google and help other food lovers in Perth discover us.
            </p>
            <a
              href="https://www.google.com/search?q=Brunch+Lunch+Munch+Perth"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#8b5e3c] text-[#f5f0e8] px-8 py-4 rounded-full font-semibold text-sm hover:bg-[#6b3f2a] transition-colors duration-300 shadow-md"
            >
              Leave a Google Review <Star className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
