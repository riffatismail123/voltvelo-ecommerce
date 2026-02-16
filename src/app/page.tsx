'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';

export default function HomePage() {
  return (
    <div className="overflow-hidden">

      {/* HERO */}
      <section className="relative h-[95vh] flex items-center justify-center text-white text-center overflow-hidden">

        {/* Animated Background */}
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 6 }}
          className="absolute inset-0 -z-20"
        >
          <Image
            src="/wp5.jpg"
            alt="Showroom Background"
            fill
            priority
            className="object-cover"
          />
        </motion.div>

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-black/70 via-black/50 to-black/80 -z-10" />

        {/* Floating Bike (Hanging Effect) */}
        <motion.div
          initial={{ y: -40, rotate: -2 }}
          animate={{ y: 25, rotate: 2 }}
          transition={{
            duration: 4,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut"
          }}
          className="absolute right-10 bottom-10 hidden md:block"
        >
          <Image
            src="/1.jpg"
            alt="Electric Bike"
            width={200}
            height={180}
            className="drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
          />
        </motion.div>

        {/* Content */}
        <div className="z-10 px-4 max-w-4xl">

          <motion.span
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-blue-600/90 backdrop-blur-md text-xs font-bold px-4 py-1 rounded-full uppercase tracking-widest shadow-lg"
          >
            voltvelo: Riffat Ismail
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="text-6xl md:text-7xl font-extrabold mt-6 mb-6 leading-tight"
          >
            Ride the Future. <br />
            <span className="bg-linear-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Feel the Surge.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-xl text-slate-200 max-w-2xl mx-auto mb-10"
          >
            Experience the next generation of eco-friendly electric scooters
            and high-performance bikes.
          </motion.p>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.8, type: "spring", stiffness: 120 }}
          >
            <Link
              href="/products"
              className="px-10 py-4 rounded-xl font-bold text-lg 
              bg-white/10 backdrop-blur-lg border border-white/30
              hover:bg-blue-600 hover:border-blue-500
              transition-all duration-300 shadow-2xl"
            >
              Shop the Collection
            </Link>
          </motion.div>

        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-24 px-8 max-w-7xl mx-auto grid md:grid-cols-2 gap-12">

        {/* Electric Scooters */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="group relative overflow-hidden rounded-3xl h-96 flex items-end p-8 shadow-2xl"
        >
          <Image
            src="/6.jpg"
            alt="Electric Scooters"
            fill
            className="object-contain group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent transition-all" />
          <div className="z-10">
            <h3 className="text-4xl font-bold text-white">
              Electric Scooters
            </h3>
            <p className="text-white/80 mt-2">
              Zero emissions, maximum style.
            </p>
          </div>
        </motion.div>

        {/* Sport Bikes */}
        <motion.div
          whileHover={{ scale: 1.03 }}
          className="group relative overflow-hidden rounded-3xl h-96 flex items-end p-8 shadow-2xl"
        >
          <Image
            src="/8.jpg"
            alt="Sport Bikes"
            fill
            className="object-contain group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/40 to-transparent transition-all" />
          <div className="z-10">
            <h3 className="text-4xl font-bold text-white">
              Sport Bikes
            </h3>
            <p className="text-white/80 mt-2">
              Unmatched power and precision.
            </p>
          </div>
        </motion.div>

      </section>

    </div>
  );
}
