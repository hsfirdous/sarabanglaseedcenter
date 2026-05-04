"use client";

import { useState, useEffect } from 'react';
import { ShoppingCart, Trash2, CreditCard, Truck, Smartphone } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const [cart, setCart] = useState<any[]>([]);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    // In a real app, this would come from local storage or context
    // For demo, we'll use empty or mock data if it was populated
    const mockItem = {
      id: '1',
      name: 'তাজা লাল টমেটো',
      price: 40,
      quantity: 2,
      unit: 'kg',
      image: null
    };
    setCart([mockItem]);
  }, []);

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setOrderPlaced(true);
      setCart([]);
    }, 1500);
  };

  if (orderPlaced) {
    return (
      <div className="max-w-md mx-auto my-20 p-10 bg-white rounded-3xl shadow-xl text-center border border-muted">
        <div className="bg-green-100 text-green-600 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
          <Truck className="h-10 w-10" />
        </div>
        <h2 className="text-3xl font-bold mb-4">অর্ডার সফল!</h2>
        <p className="text-gray-600 mb-10">আপনার অর্ডারটি গ্রহণ করা হয়েছে। শীঘ্রই পৌঁছে যাবে আপনার ঠিকানায়।</p>
        <Link href="/dashboard/orders" className="block bg-primary text-white py-4 rounded-xl font-bold hover:bg-secondary transition-all">
          অর্ডার ট্র্যাকিং দেখুন
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold mb-10">আপনার কার্ট</h1>

      {cart.length > 0 ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center bg-white p-6 rounded-2xl border border-muted shadow-sm">
                <div className="h-24 w-24 bg-muted rounded-xl flex items-center justify-center mr-6">
                  <ShoppingCart className="text-gray-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold">{item.name}</h3>
                  <p className="text-primary font-bold">৳ {item.price} / {item.unit}</p>
                  <div className="flex items-center mt-3 space-x-4">
                    <button className="bg-muted px-3 py-1 rounded-lg font-bold">-</button>
                    <span className="font-bold">{item.quantity}</span>
                    <button className="bg-muted px-3 py-1 rounded-lg font-bold">+</button>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-black">৳ {item.price * item.quantity}</p>
                  <button className="text-red-500 mt-2 hover:text-red-700">
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary & Checkout */}
          <div className="bg-white p-8 rounded-3xl border border-muted shadow-lg h-fit">
            <h2 className="text-xl font-bold mb-6">অর্ডার সারাংশ</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-600">
                <span>উপ-মোট</span>
                <span>৳ {total}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>ডেলিভারি চার্জ</span>
                <span>৳ ৫০</span>
              </div>
              <div className="border-t border-muted pt-4 flex justify-between font-black text-2xl">
                <span>মোট</span>
                <span className="text-primary">৳ {total + 50}</span>
              </div>
            </div>

            <div className="mb-8">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">পেমেন্ট পদ্ধতি</h3>
              <div className="grid grid-cols-1 gap-3">
                <button 
                  onClick={() => setPaymentMethod('COD')}
                  className={`flex items-center p-4 border-2 rounded-xl transition-all ${paymentMethod === 'COD' ? 'border-primary bg-primary/5' : 'border-muted hover:border-gray-300'}`}
                >
                  <Truck className={`mr-3 h-5 w-5 ${paymentMethod === 'COD' ? 'text-primary' : 'text-gray-400'}`} />
                  <span className={`font-bold ${paymentMethod === 'COD' ? 'text-primary' : 'text-gray-700'}`}>ক্যাশ অন ডেলিভারি</span>
                </button>
                <button 
                  onClick={() => setPaymentMethod('BKASH')}
                  className={`flex items-center p-4 border-2 rounded-xl transition-all ${paymentMethod === 'BKASH' ? 'border-pink-500 bg-pink-50' : 'border-muted hover:border-gray-300'}`}
                >
                  <Smartphone className={`mr-3 h-5 w-5 ${paymentMethod === 'BKASH' ? 'text-pink-500' : 'text-gray-400'}`} />
                  <span className={`font-bold ${paymentMethod === 'BKASH' ? 'text-pink-600' : 'text-gray-700'}`}>বিকাশ (Mock)</span>
                </button>
                <button 
                  onClick={() => setPaymentMethod('NAGAD')}
                  className={`flex items-center p-4 border-2 rounded-xl transition-all ${paymentMethod === 'NAGAD' ? 'border-orange-500 bg-orange-50' : 'border-muted hover:border-gray-300'}`}
                >
                  <Smartphone className={`mr-3 h-5 w-5 ${paymentMethod === 'NAGAD' ? 'text-orange-500' : 'text-gray-400'}`} />
                  <span className={`font-bold ${paymentMethod === 'NAGAD' ? 'text-orange-600' : 'text-gray-700'}`}>নগদ (Mock)</span>
                </button>
              </div>
            </div>

            <button 
              onClick={handlePlaceOrder}
              disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-secondary shadow-xl transition-all"
            >
              {loading ? "অর্ডার প্রসেস হচ্ছে..." : "অর্ডার নিশ্চিত করুন"}
            </button>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-muted rounded-3xl border-2 border-dashed border-gray-300">
          <ShoppingCart className="h-16 w-16 text-gray-400 mx-auto mb-6" />
          <h2 className="text-2xl font-bold mb-4">আপনার কার্ট খালি</h2>
          <p className="text-gray-500 mb-8">বাজার ঘুরে দেখুন এবং আপনার পছন্দের পণ্য যোগ করুন।</p>
          <Link href="/marketplace" className="bg-primary text-white px-10 py-4 rounded-xl font-bold hover:bg-secondary shadow-lg">
            কেনাকাটা শুরু করুন
          </Link>
        </div>
      )}
    </div>
  );
}
