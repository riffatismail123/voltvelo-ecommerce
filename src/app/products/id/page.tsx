'use client';
import Link from 'next/link';
import { useCart, Product } from '@/context/CartContext';

interface ProductDetailProps {
  params: { id?: string }; // id might come undefined from route
}

const products: Product[] = [
  { id: '1', name: "Volt-X Hyper", type: "Electric", price: "$3,200", img: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838", badge: "New Gen" },
  { id: '2', name: "Corsa GT", type: "Petrol", price: "$5,400", img: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87", badge: "Urban" },
  { id: '3', name: "Urban S1", type: "Electric", price: "$1,800", img: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f", badge: "Legacy" },
  { id: '4', name: "Shadow 750", type: "Petrol", price: "$6,900", img: "/shdw.jpg", badge: "Touring" },
  { id: '5', name: "E-Glide", type: "Electric", price: "$2,100", img: "/2.jpg", badge: "Eco Luxury" },
];

export default function ProductDetailPage({ params }: ProductDetailProps) {
  const { addToCart } = useCart();

  if (!params.id) {
    return <p className="p-8 text-red-500">Product ID is missing!</p>;
  }

  // Find product by id
  const product = products.find(p => p.id === params.id);

  if (!product) {
    return <p className="p-8 text-red-500">Product not found.</p>;
  }

  return (
    <div className="max-w-7xl mx-auto p-6 md:p-12">
      <nav className="text-sm text-slate-400 mb-8">
        <Link href="/" className="hover:text-blue-600">Home</Link> / 
        <Link href="/products" className="hover:text-blue-600 mx-1"> Showroom</Link> / 
        <span className="text-slate-900 font-medium">{product.name}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-16">
        <div className="space-y-6">
          <img src={product.img} alt={product.name} className="rounded-3xl shadow-lg w-full" />
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-5xl font-black text-slate-900 tracking-tighter mb-2 italic">{product.name}</h1>
          <p className="text-3xl font-bold text-blue-600 mb-4">{product.price}</p>
          <p className="text-lg text-slate-600 mb-8">High-performance {product.type} model with premium features for 2026.</p>
          
          <button 
            onClick={() => addToCart(product)}
            className="bg-blue-600 px-6 py-3 rounded-2xl text-white font-bold hover:bg-blue-500 transition mb-4"
          >
            Add to Cart
          </button>

          <Link 
            href="/products"
            className="text-blue-600 font-bold hover:underline"
          >
            ← Back to Showroom
          </Link>
        </div>
      </div>
    </div>
  );
}
