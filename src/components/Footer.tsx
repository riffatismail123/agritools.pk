import { Mail, MapPin, Phone, Facebook, Twitter, Instagram, Leaf } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-300 pt-16 pb-8 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Identity */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 group cursor-pointer">
              <div className="bg-green-600 p-2 rounded-lg group-hover:rotate-12 transition-transform">
                <Leaf className="text-white" size={24} />
              </div>
              <span className="text-2xl font-black tracking-tighter text-white">
                AGRITOOLS<span className="text-green-500">.PK</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-gray-400">
              Empowering Pakistani farmers with premium, durable, and high-efficiency agricultural tools. From Punjab to Sindh, we deliver excellence.
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, idx) => (
                <Link key={idx} href="#" className="p-2 bg-white/5 rounded-full hover:bg-green-600 hover:text-white transition-all">
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-6">Quick Shop</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="/" className="hover:text-green-500 transition-colors">Manual Seeders</Link></li>
              <li><Link href="/" className="hover:text-green-500 transition-colors">Tractor Implements</Link></li>
              <li><Link href="/" className="hover:text-green-500 transition-colors">Irrigation Pumps</Link></li>
              <li><Link href="/" className="hover:text-green-500 transition-colors">Harvesting Tools</Link></li>
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h4 className="text-white font-bold mb-6">Information</h4>
            <ul className="space-y-4 text-sm">
              <li><Link href="#" className="hover:text-green-500 transition-colors">Shipping Policy</Link></li>
              <li><Link href="#" className="hover:text-green-500 transition-colors">Warranty Claims</Link></li>
              <li><Link href="#" className="hover:text-green-500 transition-colors">Bulk Orders</Link></li>
              <li><Link href="/admin" className="text-gray-600 hover:text-green-800 transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="bg-white/5 p-6 rounded-2xl border border-white/5 backdrop-blur-sm">
            <h4 className="text-white font-bold mb-6">Contact Us</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="text-green-500 shrink-0" size={18} />
                <span className="text-sm">+92 300 1234567</span>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="text-green-500 shrink-0" size={18} />
                <span className="text-sm">support@agritools.pk</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="text-green-500 shrink-0" size={18} />
                <span className="text-sm">Multan Industrial Estate,<br />Punjab, Pakistan</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Area */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium text-gray-500 uppercase tracking-widest">
          <p>© 2026 Agritools.pk - All Rights Reserved</p>
          <p>Designed by Riffat Ismail for Premium Performance</p>
        </div>
      </div>
    </footer>
  );
}