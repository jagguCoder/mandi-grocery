"use client";
import { useCartStore } from "../store/cart";
import { X, Plus, Minus, ShoppingBag } from "lucide-react";
import { useRouter } from "next/navigation";

export default function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { items, updateQuantity, getTotalPrice } = useCartStore();
  const router = useRouter();

  if (!isOpen) return null;

  const total = getTotalPrice();
  const deliveryFee = total >= 199 ? 0 : 19;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      
      <div className="relative w-full max-w-sm bg-white h-full shadow-2xl flex flex-col animate-slide-in">
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <ShoppingBag size={20} className="text-blue-600" />
            My Cart
          </h2>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-gray-100">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {items.length === 0 ? (
            <div className="text-center text-gray-500 mt-10">Your cart is empty</div>
          ) : (
            items.map((item) => (
              <div key={item._id} className="flex items-center gap-3 bg-white border border-gray-100 p-2 rounded-lg shadow-sm">
                <img src={item.image} alt={item.name} className="w-14 h-14 object-cover rounded-md" />
                <div className="flex-1">
                  <h3 className="text-sm font-semibold line-clamp-1">{item.name}</h3>
                  <p className="text-sm font-bold text-gray-700">₹{item.price}</p>
                </div>
                <div className="flex items-center bg-green-600 text-white rounded-md text-sm">
                  <button onClick={() => updateQuantity(item._id, item.quantity - 1)} className="px-2 py-1"><Minus size={12} /></button>
                  <span className="px-1 font-bold w-4 text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.quantity + 1)} className="px-2 py-1"><Plus size={12} /></button>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-4 border-t bg-gray-50">
            <div className="space-y-2 mb-4 text-sm">
              <div className="flex justify-between text-gray-600">
                <span>Item Total</span>
                <span>₹{total}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Delivery Fee</span>
                <span>{deliveryFee === 0 ? <span className="text-green-600 font-bold">FREE</span> : `₹${deliveryFee}`}</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t">
                <span>To Pay</span>
                <span>₹{total + deliveryFee}</span>
              </div>
            </div>
            <button 
              onClick={() => router.push('/checkout')}
              className="w-full bg-blue-600 text-white py-3 rounded-xl font-bold text-lg active:scale-95 transition-transform"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}