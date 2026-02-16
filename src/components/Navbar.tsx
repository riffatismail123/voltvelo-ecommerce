'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { name: 'Home', href: '/' },
    { name: 'Showroom', href: '/products' },
    { name: 'About', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Admin', href: '/admin' },
   

  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 w-full z-100 px-6 py-4 flex items-center justify-between bg-black/30 backdrop-blur-xl border-b border-white/10"
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2 group">
        <div className="h-3 w-3 bg-blue-600 rounded-full animate-pulse shadow-[0_0_15px_#2563eb]" />
        <span className="text-xl font-black tracking-tighter text-white uppercase italic">
          VoltVelo
        </span>
      </Link>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-10">
        {links.map((link) => {
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.name}
              href={link.href}
              className={`relative group text-[11px] font-bold uppercase tracking-widest transition ${
                isActive ? 'text-white' : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.name}

              {isActive && (
                <motion.div
                  layoutId="nav-underline"
                  className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-600"
                />
              )}
            </Link>
          );
        })}
      </div>

      {/* Garage Button */}
      <Link
        href="/cart"
        className={`px-6 py-2 rounded-full text-[11px] font-black uppercase tracking-widest transition-all ${
          pathname === '/cart'
            ? 'bg-blue-600 text-white'
            : 'bg-white text-black hover:bg-blue-600 hover:text-white'
        }`}
      >
        Garage (0)
      </Link>
    </motion.nav>
  );
}
