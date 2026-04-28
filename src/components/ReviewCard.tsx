"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

interface ReviewCardProps {
  name: string;
  rating: number;
  review: string;
  date?: string;
  delay?: number;
}

export default function ReviewCard({
  name,
  rating,
  review,
  date,
  delay = 0,
}: ReviewCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="bg-white rounded-2xl p-7 shadow-sm border border-[#e8ddd0] hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col gap-4"
    >
      {/* Quote icon */}
      <Quote className="w-8 h-8 text-[#c9a96e] opacity-60" strokeWidth={1.5} />

      {/* Stars */}
      <div className="flex gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < rating
                ? "fill-[#c9a96e] text-[#c9a96e]"
                : "fill-[#e8ddd0] text-[#e8ddd0]"
            }`}
          />
        ))}
      </div>

      {/* Review text */}
      <p className="text-[#5a3e35] text-sm leading-relaxed flex-1">{review}</p>

      {/* Author */}
      <div className="flex items-center justify-between pt-2 border-t border-[#f0e8dc]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-[#f0e8dc] flex items-center justify-center">
            <span
              className="text-sm font-bold text-[#8b5e3c]"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              {name.charAt(0)}
            </span>
          </div>
          <span className="font-semibold text-sm text-[#2c1810]">{name}</span>
        </div>
        {date && <span className="text-xs text-[#9a8070]">{date}</span>}
      </div>
    </motion.div>
  );
}
