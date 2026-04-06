import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Zap, ShieldCheck } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';

export default function Home() {
  const trendingProducts = products.filter(p => p.isTrending).slice(0, 4);
  const newArrivals = products.filter(p => p.isNew).slice(0, 4);

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=2000" 
            alt="Hero background" 
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-[2px]" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white tracking-tighter mb-6 uppercase">
            Wear Your <span className="text-indigo-400">Style</span>
          </h1>
          <p className="text-lg md:text-2xl text-zinc-200 mb-10 max-w-2xl mx-auto font-medium">
            Premium streetwear designed for the bold. Express yourself without saying a word.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              to="/shop" 
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all transform hover:scale-105 flex items-center justify-center gap-2"
            >
              Shop Now <ArrowRight className="w-5 h-5" />
            </Link>
            <Link 
              to="/shop?category=Trending" 
              className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center"
            >
              View Trending
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-zinc-50 dark:bg-zinc-900 border-y border-zinc-200 dark:border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-500/20 rounded-full flex items-center justify-center mb-4">
                <Zap className="w-8 h-8 text-indigo-500" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Fast Shipping</h3>
              <p className="text-zinc-500 dark:text-zinc-400">Free delivery on all orders over $50. Get your gear in 2-3 business days.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-rose-100 dark:bg-rose-500/20 rounded-full flex items-center justify-center mb-4">
                <TrendingUp className="w-8 h-8 text-rose-500" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Trending Styles</h3>
              <p className="text-zinc-500 dark:text-zinc-400">Fresh drops every week. Stay ahead of the curve with our latest designs.</p>
            </div>
            <div className="flex flex-col items-center text-center p-6">
              <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-500/20 rounded-full flex items-center justify-center mb-4">
                <ShieldCheck className="w-8 h-8 text-emerald-500" />
              </div>
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-2">Premium Quality</h3>
              <p className="text-zinc-500 dark:text-zinc-400">100% organic cotton. Ethically sourced and manufactured to last.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight mb-2">Trending Now</h2>
            <p className="text-zinc-500 dark:text-zinc-400">What everyone is wearing right now.</p>
          </div>
          <Link to="/shop?category=Trending" className="hidden sm:flex items-center gap-2 text-indigo-500 font-bold hover:text-indigo-600 transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {trendingProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="mt-8 sm:hidden flex justify-center">
          <Link to="/shop?category=Trending" className="flex items-center gap-2 text-indigo-500 font-bold hover:text-indigo-600 transition-colors">
            View All Trending <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Banner Section */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative rounded-3xl overflow-hidden bg-zinc-900 aspect-[21/9] md:aspect-[21/6] flex items-center">
          <img 
            src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=2000" 
            alt="Collection Banner" 
            className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay"
            referrerPolicy="no-referrer"
          />
          <div className="relative z-10 p-8 md:p-16 max-w-2xl">
            <span className="bg-white text-zinc-900 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-4 inline-block">Limited Edition</span>
            <h2 className="text-3xl md:text-5xl font-black text-white mb-4">The Cyber Collection</h2>
            <p className="text-zinc-300 mb-8 text-lg">Futuristic designs meeting everyday comfort. Drop 001 is available now.</p>
            <Link 
              to="/shop" 
              className="bg-white text-zinc-900 hover:bg-zinc-100 px-6 py-3 rounded-full font-bold transition-colors inline-block"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight mb-2">Fresh Drops</h2>
            <p className="text-zinc-500 dark:text-zinc-400">Just landed. Get them before they're gone.</p>
          </div>
          <Link to="/shop?category=New" className="hidden sm:flex items-center gap-2 text-indigo-500 font-bold hover:text-indigo-600 transition-colors">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {newArrivals.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
