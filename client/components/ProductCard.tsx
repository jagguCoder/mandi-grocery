"use client";
import { useCartStore } from "../store/cart";
import { Plus, Minus } from "lucide-react";

export default function ProductCard({ product }: { product: any }) {
  const { items, addItem, updateQuantity } = useCartStore();
  const cartItem = items.find((item) => item._id === product._id);

  const price = product.retailPricePaise / 100;

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-3 flex flex-col shadow-sm hover:shadow-md transition-shadow relative">
      {product.discountPct > 0 && (
        <span className="absolute top-2 left-2 bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
          {product.discountPct}% OFF
        </span>
      )}
      
      <div className="relative aspect-square mb-3 bg-gray-50 rounded-lg overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="flex-1">
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 leading-tight">
          {product.name}
        </h3>
        <p className="text-xs text-gray-500 mt-1">{product.unit}</p>
      </div>
      
      <div className="mt-3 flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-sm font-bold text-gray-900">₹{price.toFixed(0)}</span>
          {product.mrpPaise > product.retailPricePaise && (
            <span className="text-[11px] text-gray-400 line-through">
              ₹{(product.mrpPaise / 100).toFixed(0)}
            </span>
          )}
        </div>

        {!cartItem ? (
          <button
            onClick={() => addItem({ _id: product._id, name: product.name, price, image: product.image })}
            className="bg-white text-green-600 border border-green-600 rounded-lg px-4 py-1 text-sm font-bold shadow-sm active:scale-95 transition-transform"
          >
            ADD
          </button>
        ) : (
          <div className="flex items-center bg-green-600 text-white rounded-lg shadow-sm">
            <button
              onClick={() => updateQuantity(product._id, cartItem.quantity - 1)}
              className="px-2 py-1 active:bg-green-700 rounded-l-lg"
            >
              <Minus size={14} />
            </button>
            <span className="px-1 text-sm font-bold w-5 text-center">
              {cartItem.quantity}
            </span>
            <button
              onClick={() => updateQuantity(product._id, cartItem.quantity + 1)}
              className="px-2 py-1 active:bg-green-700 rounded-r-lg"
            >
              <Plus size={14} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}