import Link from 'next/link';
import LanguageSelector from '@/components/LanguageSelector';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-800 text-slate-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg">TJ</span>
              </div>
              <span className="text-xl font-semibold text-white">TJ Psychologist</span>
            </div>
            <p className="text-slate-400 text-sm">
              Professional psychology consulting services to help you achieve mental wellness and personal growth.
            </p>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-primary-400 transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-primary-400 transition-colors">About</Link></li>
              <li><Link href="/services" className="hover:text-primary-400 transition-colors">Services</Link></li>
              <li><Link href="/contact" className="hover:text-primary-400 transition-colors">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-primary-400 transition-colors">Privacy</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>Email: abc@tj.com</li>
              <li>Mon - Fri: 9:00 AM - 6:00 PM</li>
              <li>Saturday: By appointment</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 mt-8 pt-8 text-center text-sm text-slate-400">
          <p>&copy; {currentYear} TJ Psychologist Consultant. All rights reserved.</p>
          <div className="mt-4">
            <LanguageSelector />
          </div>
        </div>
      </div>
    </footer>
  );
}