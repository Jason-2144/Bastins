import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { useStore } from '../store/useStore';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity } = useStore();
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 50 ? 0 : 10;
  const total = subtotal + (cart.length > 0 ? shipping : 0);

  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 bg-white dark:bg-zinc-950 transition-colors duration-300">
        <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag className="w-10 h-10 text-zinc-400" />
        </div>
        <h2 className="text-3xl font-black text-zinc-900 dark:text-white mb-4">Your cart is empty</h2>
        <p className="text-zinc-500 dark:text-zinc-400 mb-8 max-w-md">
          Looks like you haven't added anything to your cart yet. Discover our latest drops and find your vibe.
        </p>
        <Link 
          to="/shop" 
          className="bg-indigo-500 text-white px-8 py-4 rounded-full font-bold hover:bg-indigo-600 transition-all transform hover:scale-105 flex items-center gap-2"
        >
          Start Shopping <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 pt-8 pb-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl md:text-4xl font-black text-zinc-900 dark:text-white tracking-tight mb-8">
          Shopping Cart ({cart.reduce((acc, item) => acc + item.quantity, 0)})
        </h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items */}
          <div className="lg:w-2/3">
            <div className="space-y-6">
              {cart.map((item, index) => (
                <div 
                  key={`${item.product.id}-${item.selectedSize}-${item.selectedColor}-${index}`}
                  className="flex flex-col sm:flex-row gap-6 p-4 sm:p-6 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800"
                >
                  {/* Product Image */}
                  <div className="w-full sm:w-32 aspect-square rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 flex-shrink-0">
                    <img 
                      src={item.product.images[0]} 
                      alt={item.product.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  {/* Product Details */}
                  <div className="flex-1 flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <Link to={`/product/${item.product.id}`} className="block">
                        <h3 className="font-bold text-zinc-900 dark:text-white text-lg hover:text-indigo-500 transition-colors">
                          {item.product.name}
                        </h3>
                      </Link>
                      <span className="font-black text-zinc-900 dark:text-white text-lg">${item.product.price}</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-4 text-sm text-zinc-500 dark:text-zinc-400 mb-4">
                      <div className="flex items-center gap-1">
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Size:</span> {item.selectedSize}
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="font-medium text-zinc-700 dark:text-zinc-300">Color:</span> 
                        <div className="w-4 h-4 rounded-full border border-zinc-200 dark:border-zinc-700 ml-1" style={{ backgroundColor: item.selectedColor }} />
                      </div>
                    </div>
                    
                    <div className="mt-auto flex justify-between items-center">
                      <div className="flex items-center border-2 border-zinc-200 dark:border-zinc-800 rounded-lg bg-white dark:bg-zinc-950">
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, Math.max(1, item.quantity - 1))}
                          className="px-3 py-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                        >
                          -
                        </button>
                        <span className="w-8 text-center font-bold text-zinc-900 dark:text-white text-sm">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.product.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                          className="px-3 py-1.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                        >
                          +
                        </button>
                      </div>
                      
                      <button 
                        onClick={() => removeFromCart(item.product.id, item.selectedSize, item.selectedColor)}
                        className="text-rose-500 hover:text-rose-600 p-2 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-500/10 transition-colors flex items-center gap-2 text-sm font-medium"
                      >
                        <Trash2 className="w-4 h-4" /> <span className="hidden sm:inline">Remove</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-zinc-50 dark:bg-zinc-900/50 p-6 sm:p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 sticky top-24">
              <h2 className="text-xl font-black text-zinc-900 dark:text-white mb-6">Order Summary</h2>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                  <span>Subtotal</span>
                  <span className="font-medium text-zinc-900 dark:text-white">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-zinc-600 dark:text-zinc-400">
                  <span>Shipping</span>
                  <span className="font-medium text-zinc-900 dark:text-white">
                    {shipping === 0 ? <span className="text-emerald-500">Free</span> : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 text-right">
                    Add ${(50 - subtotal).toFixed(2)} more for free shipping
                  </p>
                )}
              </div>
              
              <hr className="border-zinc-200 dark:border-zinc-800 mb-6" />
              
              <div className="flex justify-between items-end mb-8">
                <span className="text-lg font-bold text-zinc-900 dark:text-white">Total</span>
                <span className="text-3xl font-black text-zinc-900 dark:text-white">${total.toFixed(2)}</span>
              </div>
              
              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-indigo-500 hover:bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20"
              >
                Proceed to Checkout <ArrowRight className="w-5 h-5" />
              </button>
              
              <div className="mt-6 text-center">
                <Link to="/shop" className="text-sm text-zinc-500 hover:text-indigo-500 dark:text-zinc-400 dark:hover:text-indigo-400 font-medium transition-colors">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
