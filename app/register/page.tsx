"use client";

import { useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { User, Mail, Lock, Phone, MapPin } from 'lucide-react';

export default function RegisterPage() {
  const [form, setForm] = useState({ 
    name: '', email: '', password: '', role: 'BUYER', district: 'ঢাকা', phone: '' 
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await axios.post('/api/auth/register', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      window.location.href = '/dashboard';
    } catch (err: any) {
      setError(err.response?.data?.error || 'নিবন্ধন করতে সমস্যা হয়েছে।');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center bg-muted px-4 py-12">
      <div className="max-w-xl w-full bg-white rounded-3xl shadow-xl p-10 border border-muted">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-primary">নিবন্ধন করুন</h1>
          <p className="text-gray-500 mt-2">আমাদের কৃষি কমিউনিটিতে যুক্ত হন</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="relative">
              <User className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <input 
                type="text" required placeholder="আপনার নাম"
                className="w-full pl-12 pr-4 py-3 border border-muted rounded-xl focus:ring-2 focus:ring-primary outline-none"
                onChange={(e) => setForm({...form, name: e.target.value})}
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <input 
                type="email" required placeholder="ইমেইল এড্রেস"
                className="w-full pl-12 pr-4 py-3 border border-muted rounded-xl focus:ring-2 focus:ring-primary outline-none"
                onChange={(e) => setForm({...form, email: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="relative">
              <Phone className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <input 
                type="tel" required placeholder="মোবাইল নম্বর"
                className="w-full pl-12 pr-4 py-3 border border-muted rounded-xl focus:ring-2 focus:ring-primary outline-none"
                onChange={(e) => setForm({...form, phone: e.target.value})}
              />
            </div>
            <div className="relative">
              <MapPin className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <select 
                className="w-full pl-12 pr-4 py-3 border border-muted rounded-xl focus:ring-2 focus:ring-primary outline-none"
                onChange={(e) => setForm({...form, district: e.target.value})}
              >
                <option value="ঢাকা">ঢাকা</option>
                <option value="বগুড়া">বগুড়া</option>
                <option value="রাজশাহী">রাজশাহী</option>
                <option value="রংপুর">রংপুর</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              <input 
                type="password" required placeholder="পাসওয়ার্ড"
                className="w-full pl-12 pr-4 py-3 border border-muted rounded-xl focus:ring-2 focus:ring-primary outline-none"
                onChange={(e) => setForm({...form, password: e.target.value})}
              />
            </div>
            <div className="relative">
              <select 
                className="w-full px-4 py-3 border border-muted rounded-xl focus:ring-2 focus:ring-primary outline-none font-bold text-primary"
                onChange={(e) => setForm({...form, role: e.target.value})}
              >
                <option value="BUYER">আমি একজন ক্রেতা</option>
                <option value="FARMER">আমি একজন কৃষক</option>
                <option value="SUPPLIER">আমি একজন সরবরাহকারী</option>
              </select>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-secondary transition-all shadow-lg"
          >
            {loading ? "নিবন্ধন হচ্ছে..." : "অ্যাকাউন্ট তৈরি করুন"}
          </button>
        </form>

        <div className="mt-8 text-center text-gray-600">
          ইতিমধ্যে অ্যাকাউন্ট আছে? <Link href="/login" className="text-primary font-bold hover:underline">লগইন করুন</Link>
        </div>
      </div>
    </div>
  );
}
