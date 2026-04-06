import { Link } from 'react-router-dom';
import { Heart, ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useStore } from '../store/useStore';

export default function Wishlist() {
  const { wishlist } = useStore();
  
  const wishlistedProducts = products.filter(product => wishlist.includes(product.id));

  if (wishlistedProducts.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 bg-white dark:bg-zinc-950 transition-colors duration-300">
        <div className="w-24 h-24 bg-rose-100 dark:bg-rose-500/20 rounded-full flex items-center justify-center mb-6">
          <Heart className="w-10 h-10 text-rose-400" />
        </div>
        <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-4">Your wishlist is empty</h2>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8 max-w-md">
          Save items you love to your wishlist. Review them anytime and easily move them to your cart.
        </p>
        <Link 
          to="/shop" 
          className="bg-indigo-500 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-600 transition-all transform hover:scale-105 flex items-center gap-2"
        >
          Explore Products <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 pt-8 pb-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 mb-8">
          <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
          <h1 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight">
            Your Wishlist
          </h1>
        </div>
        
        <p className="text-zinc-500 dark:text-zinc-400 mb-8">
          {wishlistedProducts.length} {wishlistedProducts.length === 1 ? 'item' : 'items'} saved
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {wishlistedProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
