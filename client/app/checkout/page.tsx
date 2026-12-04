"use client";
import { useCartStore } from "../../store/cart";
import { ArrowLeft, MapPin, CreditCard, Banknote, Loader2, CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Checkout() {
  const { items, getTotalPrice, removeItem } = useCartStore();
  const total = getTotalPrice();
  const deliveryFee = total >= 199 ? 0 : 19;
  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handlePlaceOrder = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://127.0.0.1:5000/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map(i => ({ productId: i._id, name: i.name, price: i.price, quantity: i.quantity })),
          totalAmount: total + deliveryFee,
          paymentMethod,
          deliveryAddress: {
            label: "Home",
            addressLine: "123, MG Road, Bengaluru, Karnataka 560001"
          }
        })
      });
      const data = await response.json();
      if (data.success) {
        setSuccess(true);
        items.forEach(i => removeItem(i._id)); // Cart clear
        setTimeout(() => router.push("/"), 3000); // Redirect to home after 3s
      } else {
        alert("Failed to place order");
      }
    } catch (err) {
      console.error(err);
      alert("Error placing order. Check backend.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-md mx-auto min-h-screen flex flex-col items-center justify-center p-6 text-center bg-white">
        <CheckCircle2 size={80} className="text-green-500 mb-4 animate-bounce" />
        <h1 className="text-2xl font-bold text-gray-800">Order Placed!</h1>
        <p className="text-gray-500 mt-2">Your groceries will arrive in 8 minutes.</p>
        <p className="text-sm text-blue-600 mt-6 font-semibold">Redirecting to home...</p>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto bg-gray-50 min-h-screen pb-10">
      <header className="bg-white p-4 flex items-center gap-3 border-b sticky top-0 z-10">
        <Link href="/" className="p-1 rounded-full hover:bg-gray-100"><ArrowLeft size={24} /></Link>
        <h1 className="text-lg font-bold">Checkout</h1>
      </header>

      <main className="p-4 space-y-4">
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <MapPin size={18} className="text-blue-600" /> Delivery Address
          </h2>
          <div className="bg-blue-50/50 border border-blue-100 p-3 rounded-lg">
            <p className="font-bold text-sm">Home</p>
            <p className="text-xs text-gray-600 mt-1">123, MG Road, Bengaluru, Karnataka 560001</p>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h2 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <CreditCard size={18} className="text-blue-600" /> Payment Method
          </h2>
          <div className="space-y-2">
            <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer bg-blue-50 border-blue-200">
              <div className="flex items-center gap-3">
                <input type="radio" name="payment" checked={paymentMethod === 'upi'} onChange={() => setPaymentMethod('upi')} className="accent-blue-600" />
                <span className="font-semibold text-sm">UPI (GPay, PhonePe)</span>
              </div>
            </label>
            <label className="flex items-center justify-between p-3 border rounded-lg cursor-pointer">
              <div className="flex items-center gap-3">
                <input type="radio" name="payment" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="accent-blue-600" />
                <span className="font-semibold text-sm flex items-center gap-2"><Banknote size={16} /> Cash on Delivery</span>
              </div>
            </label>
          </div>
        </div>

        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h2 className="font-bold text-gray-800 mb-3">Bill Details</h2>
          <div className="space-y-2 text-sm text-gray-600">
            <div className="flex justify-between"><span>Item Total</span><span>₹{total}</span></div>
            <div className="flex justify-between"><span>Delivery Fee</span><span>{deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}</span></div>
            <div className="flex justify-between font-bold text-gray-900 pt-2 border-t mt-2">
              <span>To Pay</span><span>₹{total + deliveryFee}</span>
            </div>
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 max-w-md mx-auto p-4 bg-white border-t shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button 
          onClick={handlePlaceOrder}
          disabled={loading}
          className="w-full bg-green-600 text-white py-3 rounded-xl font-bold text-lg active:scale-95 transition-transform flex items-center justify-center gap-2 disabled:opacity-70"
        >
          {loading ? <Loader2 size={20} className="animate-spin" /> : null}
          {loading ? "Placing Order..." : `Place Order • ₹${total + deliveryFee}`}
        </button>
      </div>
    </div>
  );
}