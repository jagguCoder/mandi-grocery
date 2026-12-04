"use client";
import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import CartDrawer from "../components/CartDrawer";
import { useCartStore } from "../store/cart";
import { ShoppingCart, MapPin, Search } from "lucide-react";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { getTotalItems, getTotalPrice } = useCartStore();

  useEffect(() => {
    fetch("http://127.0.0.1:5000/api/products")
      .then((res) => {
        if (!res.ok) throw new Error("Backend returned " + res.status);
        return res.json();
      })
      .then((data) => {
        setProducts(data.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const totalItems = getTotalItems();
  const totalPrice = getTotalPrice();

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen relative pb-24 shadow-2xl">
      <header className="sticky top-0 z-10 bg-white border-b border-gray-200">
        <div className="px-4 py-3 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-blue-600 tracking-tight">MandiGrocer</h1>
            <div className="flex items-center text-xs font-semibold text-gray-600 mt-0.5">
              <MapPin size={12} className="mr-1 text-blue-600" />
              Delivery in 8 mins
            </div>
          </div>
          <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
             <span className="font-bold text-gray-600 text-sm">A</span>
          </div>
        </div>
        <div className="px-4 pb-3">
          <div className="bg-gray-100 rounded-lg flex items-center px-3 py-2 border border-gray-200">
            <Search size={16} className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search for products..."
              className="bg-transparent border-none outline-none text-sm w-full"
            />
          </div>
        </div>
      </header>

      <main className="p-4">
        <h2 className="font-bold text-gray-800 mb-4 text-lg">Recommended for you</h2>
        {loading ? (
          <div className="text-center py-10 text-gray-500">Loading products...</div>
        ) : error ? (
          <div className="text-center py-10 text-red-500 bg-red-50 rounded-lg border border-red-200 p-4">
            <p className="font-bold">Failed to connect to backend.</p>
            <p className="text-sm mt-1">{error}</p>
            <p className="text-xs mt-2 text-gray-500">Make sure backend is running on port 5000</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {products.map((p: any) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </main>

      {totalItems > 0 && (
        <div className="fixed bottom-4 left-0 right-0 max-w-sm mx-auto z-20 px-4">
          <button 
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-blue-600 text-white rounded-xl p-3 shadow-lg flex items-center justify-between font-bold active:scale-95 transition-transform"
          >
            <div className="flex items-center gap-2">
              <ShoppingCart size={20} />
              <span>{totalItems} items</span>
            </div>
            <span>₹{totalPrice.toFixed(0)}</span>
          </button>
        </div>
      )}

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
}