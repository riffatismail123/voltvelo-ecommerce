'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { useCart } from '@/context/CartContext'; // <-- make sure CartContext is correct

const products = [
  { 
    id: '1', name: "Volt-X Hyper", type: "Electric", price: 3200, 
    img: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838", 
    style: "lg:col-span-2 lg:row-span-1", badge: "New Gen" 
  },
  { 
    id: '2', name: "Corsa GT", type: "Petrol", price: 5400, 
    img: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87", 
    style: "col-span-1 lg:row-span-2", badge: "Urban" 
  },
  { 
    id: '3', name: "Urban S1", type: "Electric", price: 1800, 
    img: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f", 
    style: "col-span-1", badge: "Legacy" 
  },
  { 
    id: '4', name: "Shadow 750", type: "Petrol", price: 6900, 
    img: "/shdw.jpg", 
    style: "lg:col-span-1", badge: "Touring" 
  },
  { 
    id: '5', name: "E-Glide", type: "Electric", price: 2100, 
    img: "/4.jpg", 
    style: "lg:col-span-2", badge: "Eco Luxury" 
  },
];

export default function ProductListing() {
  const { addToCart } = useCart();

  return (
    <div className="bg-[#050505] min-h-screen pt-32 px-6 pb-20 text-white selection:bg-blue-600">
      <div className="max-w-7xl mx-auto">
        
        {/* Luxury Header */}
        <header className="mb-16 border-l-8 border-blue-600 pl-8">
          <motion.h1 
            initial={{ opacity: 0, x: -30 }} 
            animate={{ opacity: 1, x: 0 }}
            className="text-7xl md:text-8xl font-black italic tracking-tighter uppercase leading-none"
          >
            THE <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-white">LINEUP</span>
          </motion.h1>
          <p className="text-slate-500 font-bold uppercase tracking-[0.6em] text-[10px] mt-4">
            Chiniot Premier Mobility Hub • 2026 Collection
          </p>
        </header>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[350px]">
          {products.map((item, idx) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.7, ease: "easeOut" }}
              className={`group relative rounded-[2.5rem] overflow-hidden bg-zinc-900 border border-white/5 hover:border-blue-600/40 transition-all duration-500 shadow-2xl ${item.style}`}
            >
              {/* High-End Background Image */}
              <div className="absolute inset-0 z-0">
                <motion.img 
                  whileHover={{ scale: 1.1, rotate: -1.5 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  src={`${item.img}?auto=format&fit=crop&q=90&w=1400`} 
                  alt={item.name}
                  className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-all duration-1000 grayscale-40 group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent" />
              </div>

              {/* Dynamic Content Overlay */}
              <div className="relative h-full p-10 flex flex-col justify-between z-10">
                <div className="flex justify-between items-start">
                  <motion.span 
                    whileHover={{ scale: 1.05 }}
                    className="bg-blue-600 text-white text-[9px] font-black px-5 py-2 rounded-full uppercase tracking-[0.2em] shadow-xl"
                  >
                    {item.badge}
                  </motion.span>
                </div>

                <div className="space-y-4">
                  <div className="transform transition-transform group-hover:-translate-y-2 duration-500">
                    <h3 className="text-4xl font-black italic tracking-tighter leading-none mb-2">{item.name}</h3>
                    <p className="text-blue-500 text-[11px] font-black uppercase tracking-[0.3em]">{item.type} Engineered</p>
                  </div>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-white/10 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-4 group-hover:translate-y-0">
                    <p className="text-3xl font-black tracking-tight">${item.price.toLocaleString()}</p>
                   <div className="flex gap-2">
  <Link 
    href={`/products/${item.id}`}
    className="bg-white text-black h-12 w-12 rounded-full flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all -rotate-45 hover:rotate-0 shadow-lg"
  >
    <span className="text-xl font-bold">→</span>
  </Link>
  <button 
    // Fixed by casting to any to ignore the 'qty' property error
    onClick={() => addToCart({ ...item, qty: 1 } as any)}
    className="bg-blue-600 px-4 py-2 rounded-full text-sm font-bold hover:bg-blue-500 transition"
  >
    Add to Cart
  </button>
</div>

                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
