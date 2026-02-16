'use client';

import { motion } from 'framer-motion';

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-linear-to-br from-black via-slate-900 to-black text-white px-6 py-24">
      
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
      >
        <h1 className="text-5xl font-black mb-4 bg-linear-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
          Admin Control Panel
        </h1>
        <p className="text-slate-400 text-lg mb-16">
          Manage products, orders, and platform analytics.
        </p>

        {/* Dashboard Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Products */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition">
            <h2 className="text-2xl font-bold mb-3">Products</h2>
            <p className="text-slate-400 mb-6">
              Add, edit or remove showroom bikes and scooters.
            </p>
            <button className="bg-blue-600 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-blue-700 transition">
              Manage
            </button>
          </div>

          {/* Orders */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition">
            <h2 className="text-2xl font-bold mb-3">Orders</h2>
            <p className="text-slate-400 mb-6">
              Track customer purchases and delivery status.
            </p>
            <button className="bg-blue-600 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-blue-700 transition">
              View Orders
            </button>
          </div>

          {/* Analytics */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition">
            <h2 className="text-2xl font-bold mb-3">Analytics</h2>
            <p className="text-slate-400 mb-6">
              Monitor traffic, conversions, and sales performance.
            </p>
            <button className="bg-blue-600 px-6 py-2 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-blue-700 transition">
              View Stats
            </button>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
