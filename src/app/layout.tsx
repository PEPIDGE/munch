import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brunch, Lunch & Munch | Coffee Shop & Sandwich Bar in Perth",
  description:
    "Perth's favourite café for fresh coffee, hearty breakfasts, delicious sandwiches and warm vibes. Visit us at 175 Rannoch Road, Perth, UK.",
  keywords: [
    "café Perth",
    "coffee shop Perth",
    "breakfast Perth",
    "sandwich bar Perth",
    "brunch Perth",
    "Brunch Lunch Munch",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${montserrat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#faf8f5] text-[#2c1810]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

