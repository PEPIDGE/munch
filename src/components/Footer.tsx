import Link from "next/link";
import { MapPin, Phone, Clock, Coffee, Share2, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#2c1810] text-[#e8ddd0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-full bg-[#c9a96e] flex items-center justify-center">
                <Coffee className="w-5 h-5 text-[#2c1810]" strokeWidth={1.5} />
              </div>
              <div className="leading-tight">
                <span
                  className="block font-serif text-lg font-bold text-[#f5f0e8] tracking-tight"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  Brunch, Lunch &amp; Munch
                </span>
                <span className="block text-xs text-[#c9a96e] tracking-widest uppercase font-light">
                  Perth, Scotland
                </span>
              </div>
            </div>
            <p className="text-sm text-[#b8a898] leading-relaxed max-w-sm">
              Perth's warmest café — serving fresh coffee, hearty breakfasts and
              hand-crafted sandwiches with a genuine smile every single day.
            </p>
            <div className="flex gap-3 mt-6">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full bg-[#3d2518] flex items-center justify-center hover:bg-[#c9a96e] transition-colors duration-300 group"
              >
                <Share2 className="w-4 h-4 text-[#c9a96e] group-hover:text-[#2c1810]" />
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full bg-[#3d2518] flex items-center justify-center hover:bg-[#c9a96e] transition-colors duration-300 group"
              >
                <Heart className="w-4 h-4 text-[#c9a96e] group-hover:text-[#2c1810]" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3
              className="font-serif text-base font-semibold text-[#f5f0e8] mb-5 tracking-wide"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Explore
            </h3>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/menu", label: "Menu" },
                { href: "/reviews", label: "Reviews" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#b8a898] hover:text-[#c9a96e] transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3
              className="font-serif text-base font-semibold text-[#f5f0e8] mb-5 tracking-wide"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Find Us
            </h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin className="w-4 h-4 text-[#c9a96e] shrink-0 mt-0.5" />
                <span className="text-sm text-[#b8a898] leading-relaxed">
                  175 Rannoch Road
                  <br />
                  Perth, United Kingdom
                </span>
              </li>
              <li className="flex gap-3">
                <Clock className="w-4 h-4 text-[#c9a96e] shrink-0 mt-0.5" />
                <div className="text-sm text-[#b8a898] leading-relaxed">
                  <p>Mon–Fri: 7:30am – 4:00pm</p>
                  <p>Sat–Sun: 8:00am – 3:00pm</p>
                </div>
              </li>
              <li className="flex gap-3">
                <Phone className="w-4 h-4 text-[#c9a96e] shrink-0 mt-0.5" />
                <span className="text-sm text-[#b8a898]">Available in store</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#3d2518] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#7a6458]">
            © {new Date().getFullYear()} Brunch, Lunch &amp; Munch. All rights reserved.
          </p>
          <p className="text-xs text-[#7a6458]">
            175 Rannoch Road, Perth, UK · Dine-in &amp; Takeaway
          </p>
        </div>
      </div>
    </footer>
  );
}
