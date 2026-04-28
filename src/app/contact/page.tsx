"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Car, Utensils, Send, CheckCircle } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";

const infoCards = [
  {
    icon: <MapPin className="w-5 h-5" />,
    title: "Address",
    lines: ["175 Rannoch Road", "Perth, United Kingdom"],
  },
  {
    icon: <Clock className="w-5 h-5" />,
    title: "Opening Hours",
    lines: [
      "Mon – Fri: 7:30am – 4:00pm",
      "Saturday: 8:00am – 3:00pm",
      "Sunday: 8:00am – 3:00pm",
    ],
  },
  {
    icon: <Utensils className="w-5 h-5" />,
    title: "Services",
    lines: ["Dine-in Available", "Takeaway Available", "Brunch & Breakfast"],
  },
  {
    icon: <Car className="w-5 h-5" />,
    title: "Parking",
    lines: ["Free street parking", "available nearby"],
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate async submission
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSubmitted(true);
  };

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
            Get In Touch
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-5xl md:text-6xl font-bold text-[#2c1810] leading-tight"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            We'd Love to
            <br />
            <span className="text-[#8b5e3c]">Hear from You</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-5 text-[#7a6458] text-lg leading-relaxed"
          >
            Questions, feedback or just want to say hello — we're always happy
            to hear from our lovely customers.
          </motion.p>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-5 h-[2px] w-14 bg-[#c9a96e] rounded-full mx-auto"
          />
        </div>
      </section>

      {/* ── INFO CARDS ───────────────────────────────────────────────── */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {infoCards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 shadow-sm border border-[#e8ddd0] hover:shadow-md hover:-translate-y-1 transition-all duration-300"
            >
              <div className="w-11 h-11 rounded-full bg-[#f5f0e8] flex items-center justify-center text-[#8b5e3c] mb-4">
                {card.icon}
              </div>
              <h3
                className="font-serif text-lg font-bold text-[#2c1810] mb-3"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {card.title}
              </h3>
              {card.lines.map((line) => (
                <p key={line} className="text-sm text-[#7a6458] leading-relaxed">
                  {line}
                </p>
              ))}
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── MAP + FORM ───────────────────────────────────────────────── */}
      <section className="py-16 bg-[#f5f0e8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            {/* Map embed */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <SectionTitle
                eyebrow="Find Us"
                title="175 Rannoch Road"
                subtitle="Conveniently located in Perth with free street parking available right outside."
                centered={false}
              />
              <div className="rounded-2xl overflow-hidden shadow-lg border border-[#e8ddd0] h-[400px]">
                <iframe
                  title="Brunch Lunch and Munch location map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2220.5987!2d-3.4354!3d56.3958!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48865c8b6cc7!2s175+Rannoch+Road%2C+Perth+PH1%2C+UK!5e0!3m2!1sen!2suk!4v1680000000000!5m2!1sen!2suk"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <div className="mt-5 flex items-center gap-3 p-4 bg-white rounded-xl border border-[#e8ddd0]">
                <div className="w-10 h-10 rounded-full bg-[#f5f0e8] flex items-center justify-center text-[#8b5e3c]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-semibold text-sm text-[#2c1810]">
                    175 Rannoch Road, Perth, UK
                  </div>
                  <div className="text-xs text-[#9a8070]">
                    Free street parking available nearby
                  </div>
                </div>
                <a
                  href="https://maps.google.com/?q=175+Rannoch+Road+Perth+UK"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-auto text-xs font-semibold text-[#8b5e3c] hover:underline"
                >
                  Get Directions →
                </a>
              </div>
            </motion.div>

            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <SectionTitle
                eyebrow="Contact Us"
                title="Send a Message"
                subtitle="We'll get back to you as soon as possible."
                centered={false}
              />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-2xl p-10 shadow-sm border border-[#e8ddd0] text-center"
                >
                  <CheckCircle className="w-16 h-16 text-[#8b5e3c] mx-auto mb-5" strokeWidth={1.5} />
                  <h3
                    className="font-serif text-2xl font-bold text-[#2c1810] mb-3"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    Message Sent!
                  </h3>
                  <p className="text-[#7a6458] leading-relaxed">
                    Thank you for getting in touch. We'll respond as soon as we
                    can — usually within the same working day.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: "", email: "", subject: "", message: "" });
                    }}
                    className="mt-6 text-sm text-[#8b5e3c] font-semibold hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  className="bg-white rounded-2xl p-8 shadow-sm border border-[#e8ddd0] space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-[#2c1810] mb-2"
                      >
                        Your Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Jane Smith"
                        className="w-full px-4 py-3 rounded-xl border border-[#e8ddd0] bg-[#faf8f5] text-[#2c1810] text-sm placeholder-[#c4b4a4] focus:outline-none focus:ring-2 focus:ring-[#c9a96e] focus:border-transparent transition"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-[#2c1810] mb-2"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="jane@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-[#e8ddd0] bg-[#faf8f5] text-[#2c1810] text-sm placeholder-[#c4b4a4] focus:outline-none focus:ring-2 focus:ring-[#c9a96e] focus:border-transparent transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-[#2c1810] mb-2"
                    >
                      Subject
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-[#e8ddd0] bg-[#faf8f5] text-[#2c1810] text-sm focus:outline-none focus:ring-2 focus:ring-[#c9a96e] focus:border-transparent transition"
                    >
                      <option value="">Select a subject…</option>
                      <option value="General Enquiry">General Enquiry</option>
                      <option value="Feedback">Feedback</option>
                      <option value="Catering / Group Order">Catering / Group Order</option>
                      <option value="Allergy / Dietary Query">Allergy / Dietary Query</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-[#2c1810] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help…"
                      className="w-full px-4 py-3 rounded-xl border border-[#e8ddd0] bg-[#faf8f5] text-[#2c1810] text-sm placeholder-[#c4b4a4] focus:outline-none focus:ring-2 focus:ring-[#c9a96e] focus:border-transparent transition resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-[#8b5e3c] text-[#f5f0e8] px-6 py-4 rounded-xl font-semibold text-sm hover:bg-[#6b3f2a] transition-colors duration-300 disabled:opacity-60 disabled:cursor-not-allowed shadow-md"
                  >
                    {loading ? (
                      <>
                        <span className="animate-spin w-4 h-4 border-2 border-[#f5f0e8] border-t-transparent rounded-full" />
                        Sending…
                      </>
                    ) : (
                      <>
                        Send Message <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── VISIT US STRIP ───────────────────────────────────────────── */}
      <section className="py-16 bg-[#2c1810]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {[
              {
                icon: <Utensils className="w-7 h-7" />,
                title: "Dine In",
                desc: "Pull up a chair and enjoy your meal in our warm, welcoming café.",
              },
              {
                icon: <MapPin className="w-7 h-7" />,
                title: "Takeaway",
                desc: "In a hurry? Grab your order to go — freshly made just the same.",
              },
              {
                icon: <Car className="w-7 h-7" />,
                title: "Free Parking",
                desc: "Free street parking available directly outside — no stress.",
              },
            ].map((item) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="w-14 h-14 rounded-full bg-[#3d2518] flex items-center justify-center text-[#c9a96e]">
                  {item.icon}
                </div>
                <h3
                  className="font-serif text-xl font-bold text-[#f5f0e8]"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-[#b8a898] leading-relaxed max-w-xs">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
