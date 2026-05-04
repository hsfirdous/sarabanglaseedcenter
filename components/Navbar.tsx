"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ShoppingCart, User, Menu, X, PhoneCall } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <nav className="bg-white border-b border-muted sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex-shrink-0 flex items-center">
              <span className="text-primary text-2xl font-bold">সারাবাংলা</span>
              <span className="text-secondary text-xl font-semibold ml-1">এগ্রো</span>
            </Link>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link href="/marketplace" className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium">বাজার</Link>
              <Link href="/inputs" className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium">কৃষি উপকরণ</Link>
              <Link href="/groups" className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium">যৌথ বিক্রি</Link>
            </div>
          </div>

          <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
            <Link href="/call-support" className="flex items-center text-primary hover:text-secondary">
              <PhoneCall className="h-5 w-5 mr-1" />
              <span className="text-sm font-medium">সাপোর্ট</span>
            </Link>
            <Link href="/cart" className="p-2 text-foreground hover:text-primary relative">
              <ShoppingCart className="h-6 w-6" />
            </Link>
            
            {user ? (
              <div className="flex items-center space-x-4">
                <Link href="/dashboard" className="text-sm font-medium text-foreground hover:text-primary">
                  {user.name}
                </Link>
                <button onClick={handleLogout} className="text-sm font-medium text-red-600">লগআউট</button>
              </div>
            ) : (
              <Link href="/login" className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-secondary">
                লগইন
              </Link>
            )}
          </div>

          <div className="-mr-2 flex items-center sm:hidden">
            <ShoppingCart className="h-5 w-5" />

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-foreground hover:text-primary focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="sm:hidden bg-white border-b border-muted">
          <div className="pt-2 pb-3 space-y-1">
            <Link href="/marketplace" className="block px-3 py-2 text-base font-medium text-foreground hover:bg-muted hover:text-primary">বাজার</Link>
            <Link href="/inputs" className="block px-3 py-2 text-base font-medium text-foreground hover:bg-muted hover:text-primary">কৃষি উপকরণ</Link>
            <Link href="/groups" className="block px-3 py-2 text-base font-medium text-foreground hover:bg-muted hover:text-primary">যৌথ বিক্রি</Link>
            <Link href="/call-support" className="block px-3 py-2 text-base font-medium text-foreground hover:bg-muted hover:text-primary">সাপোর্ট</Link>
          </div>
          <div className="pt-4 pb-3 border-t border-muted">
            {user ? (
              <div className="px-3 space-y-1">
                <Link href="/dashboard" className="block px-3 py-2 text-base font-medium text-foreground">{user.name}</Link>
                <button onClick={handleLogout} className="block w-full text-left px-3 py-2 text-base font-medium text-red-600">লগআউট</button>
              </div>
            ) : (
              <div className="px-3">
                <Link href="/login" className="block w-full text-center bg-primary text-white px-4 py-2 rounded-md text-base font-medium">লগইন</Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
