export default function CartPage() {
  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-10">Your Garage (Cart)</h1>
      <div className="grid lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-4">
          {/* Cart Item */}
          <div className="flex items-center gap-6 p-4 border rounded-2xl bg-white">
            <div className="w-24 h-24 bg-slate-100 rounded-lg" />
            <div className="flex-1">
              <h3 className="font-bold">Volt-X Pro</h3>
              <p className="text-sm text-slate-500 italic">Electric Blue | Standard Kit</p>
            </div>
            <div className="text-right">
              <p className="font-bold">$2,499</p>
              <button className="text-red-500 text-xs hover:underline">Remove</button>
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="bg-slate-900 text-white p-8 rounded-3xl h-fit">
          <h2 className="text-xl font-bold mb-6">Order Summary</h2>
          <div className="space-y-4 text-slate-400 border-b border-slate-700 pb-6 mb-6">
            <div className="flex justify-between"><span>Subtotal</span><span className="text-white font-bold">$2,499</span></div>
            <div className="flex justify-between"><span>Estimated Delivery</span><span className="text-white font-bold">$150</span></div>
            <div className="flex justify-between text-blue-400"><span>Promotional Discount</span><span>-$50</span></div>
          </div>
          <div className="flex justify-between text-lg font-bold mb-8">
            <span>Total</span><span>$2,599</span>
          </div>
          <button className="w-full bg-blue-500 py-4 rounded-xl font-bold hover:bg-blue-400 transition">Secure Checkout</button>
          <p className="text-center text-[10px] text-slate-500 mt-4">Estimated delivery: 5-7 Business Days</p>
        </div>
      </div>
    </div>
  );
}