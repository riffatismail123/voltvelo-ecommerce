import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import { PromoBanner } from "@/components/PromoBanner";
import { CartProvider } from "@/context/CartContext"; 

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VoltVelo | Premium Electric Showroom",
  description:
    "Experience the future of mobility with our high-performance electric bikes and scooters.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-slate-50 text-slate-900 min-h-screen flex flex-col`}
      >
        {/* ✅ Cart Provider Added — Styling Unchanged */}
        <CartProvider>

          {/* Top Promotional Bar */}
          <PromoBanner />

          {/* Persistent Navigation */}
          <Navbar />

          {/* Main Content Area */}
          <main className="grow">
            {children}
          </main>

          {/* Global Footer */}
          <footer className="bg-slate-900 text-white py-16 px-8 border-t border-slate-800">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="space-y-4">
                <h3 className="text-xl font-black tracking-tighter">VOLTVELO</h3>
                <p className="text-slate-400 text-sm">
                  Leading the charge in sustainable urban transportation since 2024.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-4">Shop</h4>
                <ul className="text-slate-400 space-y-2 text-sm">
                  <li className="hover:text-white cursor-pointer transition">Electric Scooters</li>
                  <li className="hover:text-white cursor-pointer transition">Sport Bikes</li>
                  <li className="hover:text-white cursor-pointer transition">Accessories</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Support</h4>
                <ul className="text-slate-400 space-y-2 text-sm">
                  <li className="hover:text-white cursor-pointer transition">Financing</li>
                  <li className="hover:text-white cursor-pointer transition">Service Centers</li>
                  <li className="hover:text-white cursor-pointer transition">Warranty</li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Newsletter</h4>
                <div className="flex gap-2">
                  <input
                    type="email"
                    placeholder="Email"
                    className="bg-slate-800 border-none rounded-lg px-3 py-2 text-sm w-full focus:ring-2 focus:ring-blue-500"
                  />
                  <button className="bg-blue-600 px-4 py-2 rounded-lg text-sm font-bold">
                    Join
                  </button>
                </div>
              </div>
            </div>
            <div className="max-w-xl mx-auto mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-xs">
              © Riffat isamil VoltVelo Mobility 2026 . All rights reserved.
            </div>
          </footer>

        </CartProvider>
      </body>
    </html>
  );
}
