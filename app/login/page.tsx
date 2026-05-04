"use client";

import { useState } from 'react';
import axios from 'axios';
import Link from 'next/link';
import { User, Lock, ArrowRight } from 'lucide-react';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const { data } = await axios.post('/api/auth/login', form);
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
      window.location.href = '/dashboard';
    } catch (err: any) {
      setError(err.response?.data?.error || 'লগইন করতে সমস্যা হয়েছে।');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-muted px-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-muted">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-primary">স্বাগতম</h1>
          <p className="text-gray-500 mt-2">আপনার অ্যাকাউন্টে লগইন করুন</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <User className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
            <input 
              type="email" 
              required
              placeholder="ইমেইল এড্রেস"
              className="w-full pl-12 pr-4 py-3 border border-muted rounded-xl focus:ring-2 focus:ring-primary outline-none"
              onChange={(e) => setForm({...form, email: e.target.value})}
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
            <input 
              type="password" 
              required
              placeholder="পাসওয়ার্ড"
              className="w-full pl-12 pr-4 py-3 border border-muted rounded-xl focus:ring-2 focus:ring-primary outline-none"
              onChange={(e) => setForm({...form, password: e.target.value})}
            />
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-white py-4 rounded-xl font-bold text-lg hover:bg-secondary transition-all flex items-center justify-center"
          >
            {loading ? "লোডিং..." : (
              <>
                লগইন করুন <ArrowRight className="ml-2 h-5 w-5" />
              </>
            )}
          </button>
        </form>

        <div className="mt-8 text-center text-gray-600">
          অ্যাকাউন্ট নেই? <Link href="/register" className="text-primary font-bold hover:underline">নিবন্ধন করুন</Link>
        </div>
      </div>
    </div>
  );
}
