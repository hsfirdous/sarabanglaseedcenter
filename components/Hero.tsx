import Link from 'next/link';

export default function Hero() {
  return (
    <div className="relative bg-agri-gradient py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center">
          <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl">
            <span className="block">বাংলাদেশের কৃষকদের জন্য</span>
            <span className="block text-accent">আধুনিক ডিজিটাল বাজার</span>
          </h1>
          <p className="mt-3 max-w-md mx-auto text-base text-gray-100 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
            সরাসরি কৃষকের কাছ থেকে তাজা পণ্য কিনুন। কৃষি উপকরণ সংগ্রহ করুন পাইকারি দামে।
          </p>
          <div className="mt-10 flex justify-center space-x-4">
            <Link href="/marketplace" className="bg-white text-primary px-8 py-3 rounded-full font-bold text-lg hover:bg-accent transition duration-300 shadow-lg">
              পণ্য কিনুন
            </Link>
            <Link href="/register?role=FARMER" className="bg-secondary border-2 border-white text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-primary transition duration-300 shadow-lg">
              বিক্রি শুরু করুন
            </Link>
          </div>
        </div>
      </div>
      {/* Decorative patterns could go here */}
      <div className="absolute bottom-0 right-0 opacity-10">
        <svg width="400" height="400" viewBox="0 0 100 100" fill="white">
          <path d="M10 90 Q 50 10 90 90" fill="none" stroke="white" strokeWidth="2" />
          <path d="M20 90 Q 50 20 80 90" fill="none" stroke="white" strokeWidth="2" />
        </svg>
      </div>
    </div>
  );
}
