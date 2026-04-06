import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Star, ShoppingBag, Heart, ArrowLeft, Check, Truck, RotateCcw } from 'lucide-react';
import { products } from '../data/products';
import { useStore } from '../store/useStore';

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = products.find(p => p.id === id);
  
  const { addToCart, wishlist, toggleWishlist } = useStore();
  
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
        <h2 className="text-3xl font-bold text-zinc-900 dark:text-white mb-4">Product Not Found</h2>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8">The product you're looking for doesn't exist or has been removed.</p>
        <Link to="/shop" className="bg-indigo-500 text-white px-6 py-3 rounded-full font-bold hover:bg-indigo-600 transition-colors">
          Back to Shop
        </Link>
      </div>
    );
  }

  const isWishlisted = wishlist.includes(product.id);

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    if (!selectedColor && product.colors.length > 0) {
      alert('Please select a color');
      return;
    }

    addToCart({
      product,
      quantity,
      selectedSize,
      selectedColor: selectedColor || product.colors[0]
    });

    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 pt-8 pb-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors mb-8 font-medium"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="flex flex-col md:flex-row gap-12 lg:gap-16">
          {/* Image Gallery */}
          <div className="md:w-1/2 flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-4 overflow-x-auto sm:overflow-y-auto sm:w-24 flex-shrink-0 hide-scrollbar">
              {product.images.map((img, idx) => (
                <button 
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`relative aspect-[4/5] rounded-xl overflow-hidden flex-shrink-0 w-20 sm:w-full border-2 transition-all ${
                    selectedImage === idx ? 'border-indigo-500' : 'border-transparent hover:border-zinc-300 dark:hover:border-zinc-700'
                  }`}
                >
                  <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
            
            {/* Main Image */}
            <div className="relative flex-1 aspect-[4/5] bg-zinc-100 dark:bg-zinc-900 rounded-2xl overflow-hidden group cursor-zoom-in">
              <img 
                src={product.images[selectedImage]} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              
              <button
                onClick={() => toggleWishlist(product.id)}
                className="absolute top-4 right-4 p-3 rounded-full bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm text-zinc-900 dark:text-white hover:text-rose-500 dark:hover:text-rose-500 transition-colors z-10 shadow-sm"
              >
                <Heart className={`w-6 h-6 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
              </button>
            </div>
          </div>

          {/* Product Info */}
          <div className="md:w-1/2 flex flex-col">
            <div className="mb-2 flex items-center gap-2">
              <span className="text-indigo-500 font-bold uppercase tracking-wider text-sm">{product.category}</span>
              {product.isNew && <span className="bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300 text-xs font-bold px-2 py-0.5 rounded">NEW</span>}
              {product.isTrending && <span className="bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300 text-xs font-bold px-2 py-0.5 rounded">HOT</span>}
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black text-zinc-900 dark:text-white tracking-tight mb-4">
              {product.name}
            </h1>
            
            <div className="flex items-center gap-4 mb-6">
              <span className="text-3xl font-black text-zinc-900 dark:text-white">${product.price}</span>
              <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-900 px-3 py-1 rounded-full">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-bold text-zinc-900 dark:text-white text-sm">{product.rating}</span>
                <span className="text-zinc-500 dark:text-zinc-400 text-sm">({product.reviews.length} reviews)</span>
              </div>
            </div>

            <p className="text-zinc-600 dark:text-zinc-300 text-lg mb-8 leading-relaxed">
              {product.description}
            </p>

            <hr className="border-zinc-200 dark:border-zinc-800 mb-8" />

            {/* Color Selection */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-zinc-900 dark:text-white">Color</h3>
                <span className="text-sm text-zinc-500 dark:text-zinc-400">{selectedColor || 'Select a color'}</span>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      selectedColor === color 
                        ? 'border-indigo-500 scale-110 shadow-md' 
                        : 'border-transparent hover:scale-110 shadow-sm'
                    }`}
                    style={{ backgroundColor: color }}
                    aria-label={`Select color ${color}`}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-zinc-900 dark:text-white">Size</h3>
                <button className="text-sm text-indigo-500 font-medium hover:underline">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 text-center font-bold rounded-xl border-2 transition-all ${
                      selectedSize === size 
                        ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-zinc-900 dark:border-white' 
                        : 'bg-white dark:bg-zinc-950 text-zinc-900 dark:text-white border-zinc-200 dark:border-zinc-800 hover:border-zinc-900 dark:hover:border-white'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Add to Cart */}
            <div className="flex gap-4 mb-8">
              <div className="flex items-center border-2 border-zinc-200 dark:border-zinc-800 rounded-xl bg-white dark:bg-zinc-950">
                <button 
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-3 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                >
                  -
                </button>
                <span className="w-8 text-center font-bold text-zinc-900 dark:text-white">{quantity}</span>
                <button 
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-3 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                >
                  +
                </button>
              </div>
              
              <button
                onClick={handleAddToCart}
                disabled={addedToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-lg transition-all ${
                  addedToCart 
                    ? 'bg-emerald-500 text-white' 
                    : 'bg-indigo-500 hover:bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                }`}
              >
                {addedToCart ? (
                  <>
                    <Check className="w-5 h-5" /> Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" /> Add to Cart
                  </>
                )}
              </button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <div className="flex items-center gap-3">
                <Truck className="w-5 h-5 text-indigo-500" />
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Free shipping over $50</span>
              </div>
              <div className="flex items-center gap-3">
                <RotateCcw className="w-5 h-5 text-indigo-500" />
                <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">30-day return policy</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-24">
          <h2 className="text-2xl md:text-3xl font-black text-zinc-900 dark:text-white mb-8">Customer Reviews</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {product.reviews.map(review => (
              <div key={review.id} className="bg-zinc-50 dark:bg-zinc-900 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-bold text-zinc-900 dark:text-white">{review.user}</h4>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400">{review.date}</span>
                  </div>
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'fill-zinc-200 text-zinc-200 dark:fill-zinc-700 dark:text-zinc-700'}`} 
                      />
                    ))}
                  </div>
                </div>
                <p className="text-zinc-600 dark:text-zinc-300">{review.comment}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
