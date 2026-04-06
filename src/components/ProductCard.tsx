import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Star } from 'lucide-react';
import { Product } from '../data/products';
import { useStore } from '../store/useStore';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { wishlist, toggleWishlist } = useStore();
  const isWishlisted = wishlist.includes(product.id);

  return (
    <div className="group relative flex flex-col bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl dark:hover:shadow-indigo-500/10">
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <Link to={`/product/${product.id}`}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
            referrerPolicy="no-referrer"
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={`${product.name} alternate`}
              className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
              referrerPolicy="no-referrer"
            />
          )}
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <span className="bg-indigo-500 text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              New
            </span>
          )}
          {product.isTrending && (
            <span className="bg-rose-500 text-white text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Hot
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            toggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm text-zinc-900 dark:text-white hover:text-rose-500 dark:hover:text-rose-500 transition-colors z-10"
        >
          <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/product/${product.id}`} className="block">
            <h3 className="font-bold text-zinc-900 dark:text-white text-lg leading-tight group-hover:text-indigo-500 transition-colors">
              {product.name}
            </h3>
          </Link>
          <span className="font-black text-zinc-900 dark:text-white text-lg">${product.price}</span>
        </div>
        
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mb-4">{product.category}</p>
        
        <div className="mt-auto flex items-center justify-between">
          <div className="flex items-center space-x-1">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">{product.rating}</span>
            <span className="text-xs text-zinc-400">({product.reviews.length})</span>
          </div>
          
          <div className="flex space-x-1">
            {product.colors.slice(0, 3).map((color, idx) => (
              <div 
                key={idx} 
                className="w-4 h-4 rounded-full border border-zinc-200 dark:border-zinc-700"
                style={{ backgroundColor: color }}
              />
            ))}
            {product.colors.length > 3 && (
              <span className="text-xs text-zinc-400 ml-1">+{product.colors.length - 3}</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
