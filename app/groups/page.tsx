"use client";

import { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, TrendingUp, CheckCircle } from 'lucide-react';

export default function GroupsPage() {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    try {
      const { data } = await axios.get('/api/groups');
      setGroups(data);
    } catch (error) {
      console.error("Error fetching groups", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="mb-12">
        <h1 className="text-3xl font-bold mb-4">যৌথ বিক্রি (Group Selling)</h1>
        <p className="text-gray-600">অন্যান্য কৃষকদের সাথে যুক্ত হয়ে বড় অর্ডারের জন্য আপনার পণ্য জমা দিন।</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2].map(i => (
            <div key={i} className="animate-pulse bg-white h-48 rounded-xl border border-muted"></div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {groups.map((group: any) => {
            const progress = Math.min((group.currentQuantity / group.goalQuantity) * 100, 100);
            return (
              <div key={group._id} className="bg-white border border-muted rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-primary mb-1">{group.productType}</h3>
                    <p className="text-sm text-gray-500 flex items-center">
                      <Users className="h-4 w-4 mr-1" /> {group.members.length} জন কৃষক যুক্ত আছেন
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                    group.status === 'READY' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                  }`}>
                    {group.status === 'READY' ? 'বিক্রির জন্য প্রস্তুত' : 'সংগ্রহ চলছে'}
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="font-medium">সংগৃহীত: {group.currentQuantity} / {group.goalQuantity} {group.unit}</span>
                    <span className="font-bold text-primary">{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
                    <div 
                      className="bg-primary h-full transition-all duration-500 ease-out"
                      style={{ width: `${progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button className="flex-1 bg-primary text-white py-3 rounded-xl font-bold hover:bg-secondary transition-colors">
                    যুক্ত হন
                  </button>
                  {group.status === 'READY' && (
                    <button className="flex-1 border-2 border-primary text-primary py-3 rounded-xl font-bold hover:bg-accent transition-colors">
                      বাল্ক অর্ডার দিন
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
      
      {/* Empty State */}
      {!loading && groups.length === 0 && (
        <div className="text-center py-20 bg-muted rounded-2xl border-2 border-dashed border-gray-300">
          <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-bold">কোন সক্রিয় গ্রুপ নেই</h3>
          <p className="text-gray-500 mb-6">আপনার পণ্য বিক্রির জন্য নতুন গ্রুপ তৈরি করুন।</p>
          <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-secondary">
            নতুন গ্রুপ তৈরি করুন
          </button>
        </div>
      )}
    </div>
  );
}
