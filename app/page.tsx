import Hero from "@/components/Hero";
import Link from "next/link";
import { Leaf, ShoppingBag, Users, Phone } from "lucide-react";

const categories = [
  { name: "ধান ও শস্য", icon: Leaf, color: "bg-green-100 text-green-700" },
  { name: "সবজি", icon: ShoppingBag, color: "bg-emerald-100 text-emerald-700" },
  { name: "দুধ ও ডেইরি", icon: Users, color: "bg-teal-100 text-teal-700" },
  { name: "ফল", icon: Leaf, color: "bg-lime-100 text-lime-700" },
];

const featuredProducts = [
  { 
      category: "সবজি", 
      name: "তাজা লাল টমেটো", 
      price: "৪০", 
      address: "ঠাকুরগাঁও", 
      image: "https://images.unsplash.com/photo-1561136594-7f68413baa99?q=80&w=400&auto=format&fit=crop"
  },
  { 
      category: "মসলা", 
      name: "দেশি কাঁচা মরিচ", 
      price: "৮০", 
      address: "বগুড়া", 
      image: "https://images.unsplash.com/photo-1601645191163-3fc0d5d64c0f?q=80&w=400&auto=format&fit=crop"
  },
  { 
      category: "ধান", 
      name: "মিনিকেট চাল", 
      price: "৭০", 
      address: "দিনাজপুর", 
      image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=400&auto=format&fit=crop"
  },
  { 
      category: "ফল", 
      name: "পাকা আম", 
      price: "১২০", 
      address: "রাজশাহী", 
      image: "https://images.unsplash.com/photo-1553279768-865429fa0078?q=80&w=400&auto=format&fit=crop"
  },
]

export default function Home() {
  return (
    <div>
      <Hero />
      
      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12">আমাদের ক্যাটাগরি সমূহ</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((cat, i) => (
            <Link key={i} href={`/marketplace?category=${cat.name}`} className="group">
              <div className={`${cat.color} p-8 rounded-2xl flex flex-col items-center justify-center transition-transform group-hover:scale-105 shadow-sm`}>
                <cat.icon className="h-12 w-12 mb-4" />
                <span className="font-bold text-lg">{cat.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products (Mockup) */}
      <section className="bg-muted py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold">সেরা পণ্যসমূহ</h2>
            <Link href="/marketplace" className="text-primary font-semibold hover:underline">সব দেখুন →</Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredProducts.map((product, i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow border border-muted">
                <div className="h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform hover:scale-110"
                  />
                </div>
                <div className="p-4">
                  <div className="text-xs text-primary font-bold mb-1 uppercase tracking-wider">{product.category}</div>
                  <h3 className="text-lg font-bold mb-2">{product.name}</h3>
                  <div className="flex justify-between items-center">
                    <span className="text-secondary font-bold text-xl">৳ {product.price} / কেজি</span>
                    <button className="bg-primary text-white p-2 rounded-lg hover:bg-secondary">
                      <ShoppingBag className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-100 text-sm text-gray-500">
                    অবস্থান: {product.address}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Farmer Success Stories / Call Center CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-agri-gradient rounded-3xl p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between">
          <div className="md:w-2/3 mb-8 md:mb-0">
            <h2 className="text-3xl font-bold mb-4">পণ্য বিক্রি করতে সমস্যা হচ্ছে?</h2>
            <p className="text-xl opacity-90">আমাদের ভার্চুয়াল কল সেন্টারে ফোন করে সহজেই আপনার পণ্য বিক্রি করুন।</p>
          </div>
          <Link href="/call-support" className="bg-white text-primary px-10 py-4 rounded-full font-bold text-xl hover:bg-accent transition-colors flex items-center shadow-lg">
            <Phone className="mr-2 h-6 w-6" />
            কল করুন
          </Link>
        </div>
      </section>
    </div>
  );
}
