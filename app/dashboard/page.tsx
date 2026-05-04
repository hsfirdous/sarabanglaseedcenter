"use client";

import { useEffect, useState } from 'react';
import { ShoppingBag, Package, Users, Phone, LayoutDashboard, PlusCircle, CheckCircle, TrendingUp } from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      window.location.href = '/login';
    } else {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  if (!user) return null;

  const roleConfigs: any = {
    FARMER: {
      title: "কৃষক ড্যাশবোর্ড",
      actions: [
        { label: "নতুন পণ্য যোগ করুন", icon: PlusCircle, link: "/dashboard/add-product", color: "bg-green-600" },
        { label: "আমার পণ্যসমূহ", icon: ShoppingBag, link: "/dashboard/my-products", color: "bg-blue-600" },
        { label: "অর্ডার ট্র্যাকিং", icon: Package, link: "/dashboard/orders", color: "bg-orange-600" },
        { label: "যৌথ বিক্রিতে যোগ দিন", icon: Users, link: "/groups", color: "bg-teal-600" },
      ]
    },
    BUYER: {
      title: "ক্রেতা ড্যাশবোর্ড",
      actions: [
        { label: "আমার অর্ডারসমূহ", icon: Package, link: "/dashboard/orders", color: "bg-blue-600" },
        { label: "উইশলিস্ট", icon: ShoppingBag, link: "/dashboard/wishlist", color: "bg-pink-600" },
        { label: "বাজার ঘুরে দেখুন", icon: LayoutDashboard, link: "/marketplace", color: "bg-green-600" },
      ]
    },
    SUPPLIER: {
      title: "সরবরাহকারী ড্যাশবোর্ড",
      actions: [
        { label: "উপকরণ যোগ করুন", icon: PlusCircle, link: "/dashboard/add-input", color: "bg-teal-600" },
        { label: "ইনভেন্টরি", icon: Package, link: "/dashboard/inventory", color: "bg-blue-600" },
        { label: "বাল্ক অর্ডারসমূহ", icon: ShoppingBag, link: "/dashboard/bulk-orders", color: "bg-orange-600" },
      ]
    },
    ADMIN: {
      title: "এডমিন প্যানেল",
      actions: [
        { label: "ব্যবহারকারী ম্যানেজমেন্ট", icon: Users, link: "/admin/users", color: "bg-purple-600" },
        { label: "পণ্য অনুমোদন", icon: CheckCircle, link: "/admin/products", color: "bg-green-600" },
        { label: "কল সেন্টার রিকোয়েস্ট", icon: Phone, link: "/admin/calls", color: "bg-orange-600" },
        { label: "এনালিটিক্স", icon: TrendingUp, link: "/admin/analytics", color: "bg-blue-600" },
      ]
    }
  };

  const config = roleConfigs[user.role] || roleConfigs.BUYER;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{config.title}</h1>
          <p className="text-gray-500 mt-1">স্বাগতম, {user.name}। আজ আপনার কাজগুলো দেখে নিন।</p>
        </div>
        <div className="bg-primary/10 text-primary px-4 py-2 rounded-lg font-bold text-sm">
          রোল: {user.role}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {config.actions.map((action: any, i: number) => (
          <Link key={i} href={action.link} className="group">
            <div className="bg-white border border-muted p-8 rounded-2xl shadow-sm group-hover:shadow-md transition-all group-hover:-translate-y-1">
              <div className={`${action.color} text-white p-3 rounded-xl w-fit mb-6 shadow-lg`}>
                <action.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-800">{action.label}</h3>
              <p className="text-sm text-gray-500 mt-2">বিস্তারিত দেখতে ক্লিক করুন</p>
            </div>
          </Link>
        ))}
      </div>

      {/* Placeholder for Dynamic Content */}
      <div className="mt-12 bg-muted rounded-3xl p-12 text-center border-2 border-dashed border-gray-300">
        <LayoutDashboard className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-gray-700">সাম্প্রতিক কার্যক্রম</h3>
        <p className="text-gray-500 mt-2">আপনার এখানে কোন সাম্প্রতিক কার্যক্রম নেই।</p>
      </div>
    </div>
  );
}
