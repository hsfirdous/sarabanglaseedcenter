import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-muted mt-20 border-t border-muted pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <span className="text-primary text-2xl font-bold">সারাবাংলা</span>
            <span className="text-secondary text-xl font-semibold ml-1">এগ্রো</span>
            <p className="mt-4 text-sm text-gray-600">
              বাংলাদেশের কৃষকদের জন্য একটি আধুনিক কৃষি বাজার। আমরা কৃষকদের সরাসরি ক্রেতাদের সাথে যুক্ত করি।
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">দ্রুত লিঙ্ক</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/marketplace" className="text-sm text-gray-600 hover:text-primary">বাজার</Link></li>
              <li><Link href="/inputs" className="text-sm text-gray-600 hover:text-primary">কৃষি উপকরণ</Link></li>
              <li><Link href="/groups" className="text-sm text-gray-600 hover:text-primary">যৌথ বিক্রি</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">সাপোর্ট</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/call-support" className="text-sm text-gray-600 hover:text-primary">ভার্চুয়াল কল সেন্টার</Link></li>
              <li><Link href="/faq" className="text-sm text-gray-600 hover:text-primary">সাধারণ জিজ্ঞাসা</Link></li>
              <li><Link href="/contact" className="text-sm text-gray-600 hover:text-primary">যোগাযোগ</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider">যোগাযোগ</h3>
            <p className="mt-4 text-sm text-gray-600">
              ইমেইল: info@sarabangla.org<br />
              ফোন: +৮৮০১৭৩১৪৪৭৮০২<br />
              ঢাকা, বাংলাদেশ
            </p>
          </div>
        </div>
        <div className="mt-12 border-t border-gray-200 pt-8 text-center">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} সারাবাংলা এগ্রো। সর্বস্বত্ব সংরক্ষিত।
          </p>
        </div>
      </div>
    </footer>
  );
}
