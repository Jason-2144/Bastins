import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook, ArrowRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 pt-16 pb-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <Link to="/" className="mb-6 block">
              <img 
                src="/logo.png" 
                alt="Bastins" 
                className="h-10 w-auto invert dark:invert-0 object-contain mix-blend-multiply dark:mix-blend-screen" 
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  if (e.currentTarget.nextElementSibling) {
                    (e.currentTarget.nextElementSibling as HTMLElement).style.display = 'flex';
                  }
                }} 
              />
              <div style={{ display: 'none' }} className="h-10 w-40 bg-zinc-100 dark:bg-zinc-800 border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded flex items-center justify-center">
                <span className="text-xs font-bold text-zinc-500 dark:text-zinc-400 tracking-wider">
                  YOUR LOGO HERE
                </span>
              </div>
            </Link>
            <p className="text-zinc-500 dark:text-zinc-400 mb-6">
              Wear your vibe. Premium streetwear and graphic tees for the modern generation.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-zinc-400 hover:text-indigo-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-zinc-400 hover:text-indigo-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-zinc-400 hover:text-indigo-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Shop</h3>
            <ul className="space-y-3">
              <li><Link to="/shop" className="text-zinc-500 dark:text-zinc-400 hover:text-indigo-500 transition-colors">All Products</Link></li>
              <li><Link to="/shop?category=Trending" className="text-zinc-500 dark:text-zinc-400 hover:text-indigo-500 transition-colors">Trending</Link></li>
              <li><Link to="/shop?category=New" className="text-zinc-500 dark:text-zinc-400 hover:text-indigo-500 transition-colors">New Arrivals</Link></li>
              <li><Link to="/shop?category=Basic" className="text-zinc-500 dark:text-zinc-400 hover:text-indigo-500 transition-colors">Basics</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Support</h3>
            <ul className="space-y-3">
              <li><Link to="/faq" className="text-zinc-500 dark:text-zinc-400 hover:text-indigo-500 transition-colors">FAQ</Link></li>
              <li><Link to="/shipping" className="text-zinc-500 dark:text-zinc-400 hover:text-indigo-500 transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/size-guide" className="text-zinc-500 dark:text-zinc-400 hover:text-indigo-500 transition-colors">Size Guide</Link></li>
              <li><Link to="/contact" className="text-zinc-500 dark:text-zinc-400 hover:text-indigo-500 transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-sm font-bold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Join the Club</h3>
            <p className="text-zinc-500 dark:text-zinc-400 mb-4 text-sm">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 rounded-l-md px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500 dark:text-white"
              />
              <button 
                type="submit"
                className="bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-4 py-2 rounded-r-md hover:bg-indigo-600 dark:hover:bg-indigo-500 hover:text-white transition-colors flex items-center justify-center"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-zinc-200 dark:border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-zinc-400 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Bastins. All rights reserved.
          </p>
          <div className="flex space-x-4 text-sm text-zinc-400">
            <Link to="/privacy" className="hover:text-indigo-500 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-indigo-500 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
