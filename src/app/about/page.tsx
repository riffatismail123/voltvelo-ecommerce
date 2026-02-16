'use client';

import { motion } from 'framer-motion';

export default function AboutPage() {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-900">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-32">
        
        {/* Page Header */}
        <header className="mb-16 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }} 
            animate={{ opacity: 1, y: 0 }}
            className="text-6xl md:text-7xl font-black italic tracking-tighter uppercase"
          >
            About <span className="text-blue-600">VoltVelo</span>
          </motion.h1>
          <p className="text-slate-500 mt-4 text-sm md:text-base tracking-wide uppercase">
            Leading the Charge in Sustainable Urban Mobility
          </p>
        </header>

        {/* About Content */}
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl overflow-hidden shadow-xl"
          >
            <img 
              src="/wp.jpg" 
              alt="VoltVelo Showroom" 
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-black tracking-tight">Our Mission</h2>
            <p className="text-slate-600 leading-relaxed text-lg">
              At VoltVelo, we aim to redefine urban transportation by offering premium electric bikes and scooters. 
              We combine innovation, sustainability, and design excellence to deliver mobility solutions for the modern city.
            </p>
            <p className="text-slate-600 leading-relaxed text-lg">
              Since 2024, VoltVelo has been pioneering electric mobility in Pakistan, focusing on performance, reliability, and style. 
              Our products are designed for everyday commuters and urban enthusiasts who demand efficiency and elegance.
            </p>

            {/* Contact & Address */}
            <div className="mt-8 space-y-2">
              <h3 className="text-xl font-bold text-slate-900">Visit Us</h3>
              <p className="text-slate-500 text-sm">
                VoltVelo HQ <br />
                123 Electric Avenue, Chiniot, Pakistan
              </p>
              <a 
                href="https://wa.me/9201234567891" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-green-500 font-bold hover:underline text-sm"
              >
                WhatsApp: +92 0123 4567891
              </a>
            </div>
          </motion.div>
        </div>

        {/* Optional Mission Stats */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-lg"
          >
            <h4 className="text-3xl font-black text-blue-600">500+</h4>
            <p className="text-slate-500 mt-2 text-sm">Happy Customers</p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-lg"
          >
            <h4 className="text-3xl font-black text-blue-600">50+</h4>
            <p className="text-slate-500 mt-2 text-sm">Electric Models</p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white p-8 rounded-2xl shadow-lg"
          >
            <h4 className="text-3xl font-black text-blue-600">24/7</h4>
            <p className="text-slate-500 mt-2 text-sm">Customer Support</p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
