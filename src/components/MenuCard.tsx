"use client";

import { motion } from "framer-motion";
import Image from "next/image";

interface MenuCardProps {
  name: string;
  description: string;
  price: string;
  image: string;
  tag?: string;
  delay?: number;
}

export default function MenuCard({
  name,
  description,
  price,
  image,
  tag,
  delay = 0,
}: MenuCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm border border-[#e8ddd0] hover:shadow-lg hover:-translate-y-1.5 transition-all duration-400"
    >
      {/* Image */}
      <div className="relative h-52 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {tag && (
          <span className="absolute top-3 left-3 bg-[#c9a96e] text-white text-xs font-semibold px-3 py-1 rounded-full shadow">
            {tag}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3
            className="font-serif text-lg font-bold text-[#2c1810] leading-snug"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {name}
          </h3>
          <span className="text-[#8b5e3c] font-bold text-base whitespace-nowrap">
            {price}
          </span>
        </div>
        <p className="text-sm text-[#7a6458] leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
