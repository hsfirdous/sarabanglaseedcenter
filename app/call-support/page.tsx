"use client";

import { useState } from 'react';
import axios from 'axios';
import { Phone, MessageSquare, CheckCircle } from 'lucide-react';

export default function CallSupportPage() {
  const [form, setForm] = useState({ phone: '', type: 'CALLBACK_REQUEST', notes: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('/api/call-support', form);
      setSubmitted(true);
    } catch (error) {
      console.error("Error submitting call request", error);
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-white rounded-2xl shadow-lg text-center border border-muted">
        <CheckCircle className="h-16 w-16 text-primary mx-auto mb-6" />
        <h2 className="text-2xl font-bold mb-4">ধন্যবাদ!</h2>
        <p className="text-gray-600 mb-8">আপনার অনুরোধটি গ্রহণ করা হয়েছে। আমাদের প্রতিনিধি শীঘ্রই আপনার সাথে যোগাযোগ করবেন।</p>
        <button 
          onClick={() => setSubmitted(false)}
          className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-secondary"
        >
          আবার অনুরোধ করুন
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">ভার্চুয়াল কল সেন্টার</h1>
        <p className="text-xl text-gray-600">আপনি কি ডিজিটাল প্লাটফর্ম ব্যবহার করতে স্বাচ্ছন্দ্য বোধ করছেন না? আমাদের কল করুন।</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="bg-agri-gradient text-white p-8 rounded-3xl shadow-xl">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <Phone className="mr-3 h-8 w-8" /> সরাসরি কল করুন
          </h2>
          <div className="text-2xl font-black mb-8">+৮৮০১৭৩১৪৪৭৮০২</div>
          <p className="opacity-90 mb-8">
            সকাল ৯টা থেকে রাত ৯টা পর্যন্ত আমাদের প্রতিনিধিরা আপনার সহায়তায় নিয়োজিত আছেন।
          </p>
          <ul className="space-y-4 text-sm font-medium">
            <li className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2 text-accent" /> ফোনে পণ্য তালিকাভুক্ত করুন
            </li>
            <li className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2 text-accent" /> বাজার দর জানুন
            </li>
            <li className="flex items-center">
              <CheckCircle className="h-5 w-5 mr-2 text-accent" /> কৃষি সমস্যা নিয়ে কথা বলুন
            </li>
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl border border-muted shadow-sm">
          <h2 className="text-2xl font-bold mb-6">অনুরোধ পাঠান</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">আপনার মোবাইল নম্বর</label>
              <input 
                type="tel" 
                required
                placeholder="০১xxxxxxxxx"
                className="w-full border border-muted rounded-xl p-3 focus:ring-2 focus:ring-primary outline-none"
                onChange={(e) => setForm({...form, phone: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">অনুরোধের ধরণ</label>
              <select 
                className="w-full border border-muted rounded-xl p-3 focus:ring-2 focus:ring-primary outline-none"
                onChange={(e) => setForm({...form, type: e.target.value})}
              >
                <option value="CALLBACK_REQUEST">কল ব্যাক চাই</option>
                <option value="SELL_VIA_CALL">ফোনে পণ্য বিক্রি করতে চাই</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">অতিরিক্ত তথ্য (ঐচ্ছিক)</label>
              <textarea 
                className="w-full border border-muted rounded-xl p-3 focus:ring-2 focus:ring-primary outline-none h-32"
                placeholder="কি বিষয়ে কথা বলতে চান..."
                onChange={(e) => setForm({...form, notes: e.target.value})}
              ></textarea>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-secondary transition-colors flex items-center justify-center shadow-lg"
            >
              {loading ? "পাঠানো হচ্ছে..." : (
                <>
                  <MessageSquare className="mr-2 h-5 w-5" /> অনুরোধ পাঠান
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
