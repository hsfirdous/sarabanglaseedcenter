"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';
import { Package, Percent, ShoppingCart } from 'lucide-react';

export default function InputsPage() {
  const [inputs, setInputs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInputs();
  }, []);

  const fetchInputs = async () => {
    try {
      const { data } = await axios.get('/api/inputs');
      setInputs(data);
    } catch (error) {
      console.error("Error fetching inputs", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-12">
        <h1 className="text-3xl font-bold mb-4">কৃষি উপকরণ (B2B)</h1>
        <p className="text-gray-600">পাইকারি দামে সার, বীজ এবং কীটনাশক সংগ্রহ করুন।</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map(i => (
            <div key={i} className="animate-pulse bg-white h-64 rounded-xl border border-muted"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {inputs.map((input: any) => (
            <div key={input._id} className="bg-white border border-muted rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-muted flex items-center justify-center overflow-hidden">
                {input.image ? (
                  <img src={input.image} alt={input.name} className="w-full h-full object-cover" />
                ) : (
                  <Package className="h-12 w-12 text-gray-300" />
                )}
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="inline-block px-2 py-1 bg-accent text-primary text-xs font-bold rounded mb-2">
                      {input.type}
                    </span>
                    <h3 className="text-xl font-bold">{input.name}</h3>
                  </div>
                </div>
                
                <div className="mb-6">
                  <div className="text-2xl font-bold text-primary">৳ {input.price} / {input.unit}</div>
                  <div className="text-sm text-gray-500">স্টক: {input.stock} {input.unit}</div>
                </div>

                {input.bulkPricing && input.bulkPricing.length > 0 && (
                  <div className="mb-6 bg-muted p-4 rounded-lg">
                    <h4 className="text-sm font-bold mb-2 flex items-center">
                      <Percent className="h-4 w-4 mr-1" /> বাল্ক অফার
                    </h4>
                    <ul className="text-sm space-y-1">
                      {input.bulkPricing.map((bp: any, idx: number) => (
                        <li key={idx} className="flex justify-between">
                          <span>{bp.minQuantity}+ {input.unit} কিনলে</span>
                          <span className="font-bold text-secondary">{bp.discountPercent}% ছাড়</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <button className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-secondary flex items-center justify-center">
                  <ShoppingCart className="mr-2 h-5 w-5" /> কার্টে যোগ করুন
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
