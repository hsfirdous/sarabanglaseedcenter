"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Filter, ShoppingBag } from 'lucide-react';

const categories = ["ধান", "সবজি", "দুধ", "ফল", "অন্যান্য"];
const districts = ["ঢাকা", "বগুড়া", "রাজশাহী", "রংপুর", "খুলনা", "সিলেট", "চট্টগ্রাম"];

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  quantity: number;
  unit: string;
  location: string;
  image?: string;
  description?: string;
  farmer?: {
    _id: string;
    name: string;
  };
}

export default function MarketplacePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({ category: '', location: '', search: '' });

  useEffect(() => {
    fetchProducts();
  }, [filter.category, filter.location]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get(`/api/products?category=${filter.category}&location=${filter.location}`);
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(filter.search.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className="w-full md:w-64 space-y-8">
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <Filter className="mr-2 h-5 w-5" /> ফিল্টার
            </h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">ক্যাটাগরি</label>
                <select 
                  className="w-full border border-muted rounded-lg p-2 focus:ring-primary focus:border-primary"
                  onChange={(e) => setFilter({...filter, category: e.target.value})}
                >
                  <option value="">সব ক্যাটাগরি</option>
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">অবস্থান (জেলা)</label>
                <select 
                  className="w-full border border-muted rounded-lg p-2 focus:ring-primary focus:border-primary"
                  onChange={(e) => setFilter({...filter, location: e.target.value})}
                >
                  <option value="">সব জেলা</option>
                  {districts.map(d => <option key={d} value={d}>{d}</option>)}
                </select>
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-1">
          <div className="mb-8 relative">
            <input 
              type="text" 
              placeholder="পণ্য খুঁজুন..."
              className="w-full pl-12 pr-4 py-3 border border-muted rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
              onChange={(e) => setFilter({...filter, search: e.target.value})}
            />
            <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="animate-pulse bg-white rounded-xl h-80 shadow-sm border border-muted"></div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div key={product._id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-muted">
                  <div className="h-48 bg-gray-100 flex items-center justify-center">
                    {product.image ? (
                      <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
                    ) : (
                      <ShoppingBag className="h-12 w-12 text-gray-300" />
                    )}
                  </div>
                  <div className="p-4">
                    <div className="text-xs text-primary font-bold mb-1 uppercase">{product.category}</div>
                    <h3 className="text-lg font-bold mb-2">{product.name}</h3>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-secondary font-bold text-xl">৳ {product.price} / {product.unit}</span>
                      <button className="bg-primary text-white p-2 rounded-lg hover:bg-secondary">
                        <ShoppingBag className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="text-sm text-gray-500 flex justify-between">
                      <span>{product.location}</span>
                      <span>কৃষক: {product.farmer?.name}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-muted rounded-xl">
              <p className="text-gray-500 text-lg">কোন পণ্য পাওয়া যায়নি।</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
