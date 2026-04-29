"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Coffee, MapPin, Clock, Star, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/menu", label: "Menu" },
  { href: "/reviews", label: "Reviews" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBanner, setShowBanner] = useState(true);
  const pathname = usePathname();
  const isLightBg = pathname === "/contact" || pathname === "/menu";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? (window.scrollY / total) * 100 : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      {/* ── Fixed header ───────────────────────────────────────────── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled || isLightBg
            ? "bg-white/96 backdrop-blur-xl shadow-[0_4px_30px_rgba(44,24,16,0.09)] border-b border-[#e8ddd0]"
            : "bg-transparent"
        }`}
      >
        {/* Announcement banner */}
        <AnimatePresence>
          {showBanner && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="overflow-hidden bg-[#1e0f09]"
            >
              <div className="max-w-7xl mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
                <div className="flex items-center gap-5 overflow-hidden min-w-0">
                  <span className="flex items-center gap-1.5 text-[#c9a96e] text-[11px] font-semibold whitespace-nowrap tracking-wide" style={{ fontFamily: "var(--font-display)" }}>
                    <Clock className="w-3 h-3 shrink-0" />
                    Mon–Fri: 7:30am – 4:00pm &nbsp;·&nbsp; Sat–Sun: 8:00am – 3:00pm
                  </span>
                  <span className="hidden sm:flex items-center gap-1.5 text-[#a89070] text-[11px] whitespace-nowrap" style={{ fontFamily: "var(--font-display)" }}>
                    <MapPin className="w-3 h-3 text-[#c9a96e] shrink-0" />
                    175 Rannoch Road, Perth
                  </span>
                  <span className="hidden lg:flex items-center gap-1.5 text-[#a89070] text-[11px] whitespace-nowrap" style={{ fontFamily: "var(--font-display)" }}>
                    <Star className="w-3 h-3 fill-[#c9a96e] text-[#c9a96e] shrink-0" />
                    5-star rated by Perth's food lovers
                  </span>
                </div>
                <button
                  onClick={() => setShowBanner(false)}
                  className="text-[#7a6458] hover:text-[#c9a96e] transition-colors shrink-0 ml-2"
                  aria-label="Dismiss banner"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main nav row */}
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[68px]">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
              <motion.div
                whileHover={{ rotate: 14, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 320, damping: 14 }}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8b5e3c] to-[#5a3020] flex items-center justify-center shadow-md"
              >
                <Coffee className="w-[18px] h-[18px] text-[#f5f0e8]" strokeWidth={1.6} />
              </motion.div>
              <div className="leading-none">
                <span
                  className={`block text-[14px] font-black tracking-tight transition-colors duration-500 ${scrolled || isLightBg ? "text-[#2c1810]" : "text-[#f5f0e8]"}`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Brunch, Lunch &amp; Munch
                </span>
                <span
                  className={`block text-[9px] font-bold tracking-[0.22em] uppercase mt-0.5 transition-colors duration-500 ${scrolled || isLightBg ? "text-[#8b5e3c]" : "text-[#c9a96e]"}`}
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  Perth, Scotland
                </span>
              </div>
            </Link>

            {/* Desktop links */}
            <ul className="hidden md:flex items-center gap-0.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`relative px-4 py-2 rounded-full text-[13px] font-semibold tracking-wide transition-colors duration-500 ${
                      pathname === link.href
                        ? scrolled || isLightBg ? "text-[#8b5e3c]" : "text-[#f5f0e8]"
                        : scrolled || isLightBg ? "text-[#3d2518] hover:text-[#8b5e3c]" : "text-[#f5f0e8]/80 hover:text-[#f5f0e8]"
                    }`}
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {pathname === link.href && (
                      <motion.span
                        layoutId="nav-pill"
                        className={`absolute inset-0 rounded-full -z-10 transition-colors duration-500 ${scrolled || isLightBg ? "bg-[#f0e5d8]" : "bg-white/18"}`}
                        transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>

            {/* Right CTA */}
            <div className="hidden md:flex items-center gap-3">
              <Link
                href="/contact"
                className={`text-[13px] font-semibold transition-colors duration-500 px-2 py-2 ${scrolled || isLightBg ? "text-[#7a6458] hover:text-[#2c1810]" : "text-[#f5f0e8]/75 hover:text-[#f5f0e8]"}`}
                style={{ fontFamily: "var(--font-display)" }}
              >
                Find Us
              </Link>
              <Link
                href="/menu"
                className="group inline-flex items-center gap-2 bg-gradient-to-r from-[#8b5e3c] to-[#5a3020] text-[#f5f0e8] px-5 py-2.5 rounded-full text-[13px] font-bold tracking-wide shadow-md hover:shadow-[#8b5e3c]/30 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300"
                style={{ fontFamily: "var(--font-display)" }}
              >
                <Coffee className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform duration-300" strokeWidth={2} />
                Order Now
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`md:hidden w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-500 relative z-[60] ${scrolled || isLightBg ? "text-[#2c1810] hover:bg-[#f0e8dc]" : "text-[#f5f0e8] hover:bg-white/15"}`}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait">
                {isOpen ? (
                  <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <X className="w-5 h-5" />
                  </motion.div>
                ) : (
                  <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                    <Menu className="w-5 h-5" />
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </nav>

        {/* Reading progress bar */}
        <div
          className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-[#c9a96e] via-[#8b5e3c] to-[#c9a96e] transition-all duration-75 ease-out"
          style={{ width: `${scrollProgress}%` }}
        />
      </header>

      {/* ── Mobile overlay ─────────────────────────────────────────── */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 z-40 bg-[#2c1810]/50 backdrop-blur-sm md:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Side panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed right-0 top-0 bottom-0 w-[80%] max-w-[320px] z-50 flex flex-col bg-[#faf8f5] shadow-2xl md:hidden"
            >
              {/* Panel header */}
              <div className="flex items-center justify-between px-5 pt-5 pb-4 border-b border-[#e8ddd0]">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#8b5e3c] to-[#5a3020] flex items-center justify-center">
                    <Coffee className="w-4 h-4 text-[#f5f0e8]" strokeWidth={1.6} />
                  </div>
                  <div>
                    <div className="text-[13px] font-black text-[#2c1810]" style={{ fontFamily: "var(--font-display)" }}>BL&amp;M</div>
                    <div className="text-[9px] text-[#8b5e3c] font-bold uppercase tracking-wider" style={{ fontFamily: "var(--font-display)" }}>Perth</div>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-9 h-9 rounded-xl bg-[#f0e8dc] flex items-center justify-center text-[#2c1810]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Nav links */}
              <ul className="flex flex-col gap-1 px-4 py-5 flex-1 overflow-y-auto">
                {navLinks.map((link, i) => (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 + i * 0.055 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={`flex items-center justify-between px-4 py-3.5 rounded-2xl font-bold text-[15px] transition-all duration-200 ${
                        pathname === link.href
                          ? "bg-[#8b5e3c] text-[#f5f0e8] shadow-md"
                          : "text-[#2c1810] hover:bg-[#f0e8dc]"
                      }`}
                      style={{ fontFamily: "var(--font-display)" }}
                    >
                      {link.label}
                      <ChevronRight className={`w-4 h-4 ${pathname === link.href ? "text-[#c9a96e]" : "text-[#c4b4a4]"}`} />
                    </Link>
                  </motion.li>
                ))}
              </ul>

              {/* Panel footer */}
              <div className="px-4 pb-8 pt-4 border-t border-[#e8ddd0] space-y-3">
                <Link
                  href="/menu"
                  onClick={() => setIsOpen(false)}
                  className="block text-center bg-gradient-to-r from-[#8b5e3c] to-[#5a3020] text-[#f5f0e8] px-5 py-3.5 rounded-2xl font-bold text-sm shadow-lg"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  View Full Menu
                </Link>
                <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#9a8070]" style={{ fontFamily: "var(--font-display)" }}>
                  <MapPin className="w-3 h-3" />
                  175 Rannoch Road, Perth
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
