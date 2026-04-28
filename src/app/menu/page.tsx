"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import SectionTitle from "@/components/SectionTitle";
import MenuCard from "@/components/MenuCard";

type Category = "All" | "Breakfast" | "Brunch" | "Sandwiches" | "Coffee & Drinks";

const categories: Category[] = ["All", "Breakfast", "Brunch", "Sandwiches", "Coffee & Drinks"];

const menuItems = [
  // Breakfast
  {
    name: "Full Breakfast",
    description: "Bacon, sausages, fried/scrambled eggs, black pudding, baked beans, grilled tomato, mushrooms and toast.",
    price: "£7.95",
    image: "https://images.unsplash.com/photo-1533920379810-6bedac961555?w=600&q=80",
    category: "Breakfast" as Category,
    tag: "Bestseller",
  },
  {
    name: "Bacon Roll",
    description: "Crispy smoked back bacon in a warm, fresh-baked soft roll. Add a sauce of your choice.",
    price: "£3.20",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80",
    category: "Breakfast" as Category,
  },
  {
    name: "Sausage Roll",
    description: "Two thick, juicy pork sausages in a fresh soft roll — a breakfast classic.",
    price: "£3.20",
    image: "https://images.unsplash.com/photo-1625944525533-473f1a3d54e7?w=600&q=80",
    category: "Breakfast" as Category,
  },
  {
    name: "Egg & Bacon Roll",
    description: "Crispy bacon and a perfectly fried egg in a soft roll. Simple perfection.",
    price: "£3.80",
    image: "https://images.unsplash.com/photo-1551782450-17144efb9c50?w=600&q=80",
    category: "Breakfast" as Category,
  },

  // Brunch
  {
    name: "Smashed Avocado Toast",
    description: "Creamy smashed avo on thick sourdough toast with chilli flakes, lemon and sea salt.",
    price: "£6.50",
    image: "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600&q=80",
    category: "Brunch" as Category,
    tag: "Popular",
  },
  {
    name: "Eggs Benedict",
    description: "Poached eggs and Canadian bacon on a toasted English muffin with rich hollandaise.",
    price: "£7.50",
    image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=600&q=80",
    category: "Brunch" as Category,
  },
  {
    name: "Granola & Yoghurt Bowl",
    description: "House granola with creamy natural yoghurt, seasonal fruit and a drizzle of honey.",
    price: "£4.95",
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600&q=80",
    category: "Brunch" as Category,
  },
  {
    name: "Pancakes & Maple Syrup",
    description: "Stack of three fluffy buttermilk pancakes with lashings of maple syrup.",
    price: "£5.50",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80",
    category: "Brunch" as Category,
  },

  // Sandwiches
  {
    name: "Mayo Chicken Sandwich",
    description: "Tender chicken breast with creamy house mayo, crisp lettuce and fresh tomato on a soft artisan roll.",
    price: "£4.50",
    image: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=600&q=80",
    category: "Sandwiches" as Category,
    tag: "Customer Favourite",
  },
  {
    name: "Chicken Tikka Sandwich",
    description: "Marinated tikka chicken with a fragrant spiced sauce, cucumber and cooling mint yoghurt.",
    price: "£4.80",
    image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=600&q=80",
    category: "Sandwiches" as Category,
    tag: "Highly Rated",
  },
  {
    name: "Coronation Chicken",
    description: "Our signature — a unique Malaysian-inspired twist on the classic, packed with warming spices.",
    price: "£4.90",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
    category: "Sandwiches" as Category,
    tag: "Chef's Special",
  },
  {
    name: "BLT",
    description: "Crispy bacon, fresh lettuce and ripe tomato with a smear of mayo on thick white or brown bread.",
    price: "£3.80",
    image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=600&q=80",
    category: "Sandwiches" as Category,
  },
  {
    name: "Cheese & Ham Toastie",
    description: "Thick-cut ham and mature cheddar melted to perfection in golden toasted bread.",
    price: "£3.50",
    image: "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=600&q=80",
    category: "Sandwiches" as Category,
  },
  {
    name: "Tuna Mayo Sandwich",
    description: "Classic tuna mayonnaise with sweetcorn on fresh bread — a timeless deli favourite.",
    price: "£3.80",
    image: "https://images.unsplash.com/photo-1481070414801-51fd732d7184?w=600&q=80",
    category: "Sandwiches" as Category,
  },

  // Coffee & Drinks
  {
    name: "Flat White",
    description: "A double ristretto shot with silky steamed micro-foam milk. Smooth and intense.",
    price: "£2.80",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&q=80",
    category: "Coffee & Drinks" as Category,
    tag: "House Favourite",
  },
  {
    name: "Cappuccino",
    description: "Equal parts espresso, steamed milk and a thick velvety foam — beautifully balanced.",
    price: "£2.60",
    image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&q=80",
    category: "Coffee & Drinks" as Category,
  },
  {
    name: "Latte",
    description: "A double espresso with plenty of steamed milk for a mellow, creamy morning drink.",
    price: "£2.90",
    image: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=600&q=80",
    category: "Coffee & Drinks" as Category,
  },
  {
    name: "Americano",
    description: "Two shots of rich espresso diluted to perfection — bold, clean, satisfying.",
    price: "£2.50",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&q=80",
    category: "Coffee & Drinks" as Category,
  },
  {
    name: "Hot Chocolate",
    description: "Rich, velvety hot chocolate with steamed milk and a dusting of cocoa powder.",
    price: "£2.80",
    image: "https://images.unsplash.com/photo-1517578239113-b03992dcdd25?w=600&q=80",
    category: "Coffee & Drinks" as Category,
  },
  {
    name: "Fresh Orange Juice",
    description: "Cold-pressed, freshly squeezed orange juice — a perfect morning pick-me-up.",
    price: "£2.50",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=600&q=80",
    category: "Coffee & Drinks" as Category,
  },
];

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <>
      {/* ── PAGE HERO ────────────────────────────────────────────────── */}
      <section className="relative pt-36 pb-20 bg-[#f5f0e8]">
        <div className="text-center px-4 sm:px-6 max-w-3xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block text-[#c9a96e] text-xs font-semibold tracking-[0.25em] uppercase mb-4"
          >
            Brunch, Lunch &amp; Munch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl font-bold text-[#2c1810] leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Our Menu
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-[#7a6458] text-lg leading-relaxed"
          >
            Fresh, handcrafted and packed with flavour. Everything made with
            quality ingredients — priced between £1–£20.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-5 h-[2px] w-14 bg-[#c9a96e] rounded-full mx-auto"
          />
        </div>
      </section>

      {/* ── FILTER TABS ──────────────────────────────────────────────── */}
      <section className="py-8 bg-white border-b border-[#e8ddd0] sticky top-20 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide justify-center flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap transition-all duration-300 border ${
                  activeCategory === cat
                    ? "bg-[#8b5e3c] text-[#f5f0e8] border-[#8b5e3c] shadow-md"
                    : "bg-transparent text-[#7a6458] border-[#e8ddd0] hover:border-[#8b5e3c] hover:text-[#8b5e3c]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── MENU GRID ────────────────────────────────────────────────── */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filtered.map((item, i) => (
            <MenuCard key={item.name} {...item} delay={i * 0.05} />
          ))}
        </motion.div>
      </section>

      {/* ── ALLERGEN NOTE ────────────────────────────────────────────── */}
      <section className="py-10 bg-[#f5f0e8]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-sm text-[#9a8070] leading-relaxed">
            <strong className="text-[#7a6458]">Allergen Information:</strong>{" "}
            Some dishes may contain nuts, gluten, dairy, eggs or other
            allergens. Please speak to a member of staff before ordering if you
            have any dietary requirements or allergies. Prices are inclusive of
            VAT where applicable.
          </p>
        </div>
      </section>

      {/* ── HERO FOOD BANNER ─────────────────────────────────────────── */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80"
            alt="Café spread of food"
            fill
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[#2c1810]/80" />
        </div>
        <div className="relative z-10 text-center px-4 sm:px-6 max-w-2xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-4xl md:text-5xl font-bold text-[#f5f0e8] mb-4"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Everything made fresh,
            <br />
            <span className="text-[#c9a96e]">every single day.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[#d4c4b4] text-lg"
          >
            Dine in at 175 Rannoch Road or grab a takeaway — we're open 7 days
            a week.
          </motion.p>
        </div>
      </section>
    </>
  );
}
