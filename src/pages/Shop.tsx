import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, X, ChevronDown, Search } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { useStore } from '../store/useStore';

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { searchQuery } = useStore();
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  
  // Filters state
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'All');
  const [priceRange, setPriceRange] = useState<number>(100);
  const [selectedSize, setSelectedSize] = useState<string>('All');

  const categories = ['All', 'Graphic', 'Basic', 'Oversized', 'Tie-Dye', 'Trending', 'New'];
  const sizes = ['All', 'S', 'M', 'L', 'XL'];

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      // Search query filter
      if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
          !product.description.toLowerCase().includes(searchQuery.toLowerCase())) {
        return false;
      }
      
      // Category filter
      if (selectedCategory !== 'All') {
        if (selectedCategory === 'Trending' && !product.isTrending) return false;
        if (selectedCategory === 'New' && !product.isNew) return false;
        if (selectedCategory !== 'Trending' && selectedCategory !== 'New' && product.category !== selectedCategory) return false;
      }
      
      // Price filter
      if (product.price > priceRange) return false;
      
      // Size filter
      if (selectedSize !== 'All' && !product.sizes.includes(selectedSize)) return false;
      
      return true;
    });
  }, [searchQuery, selectedCategory, priceRange, selectedSize]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', category);
    }
    setSearchParams(searchParams);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 pt-8 pb-24 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-black text-zinc-900 dark:text-white tracking-tight mb-2">
              {searchQuery ? `Search: ${searchQuery}` : 'All Products'}
            </h1>
            <p className="text-zinc-500 dark:text-zinc-400">
              Showing {filteredProducts.length} results
            </p>
          </div>
          
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="md:hidden flex items-center gap-2 bg-zinc-100 dark:bg-zinc-900 px-4 py-2 rounded-lg font-medium text-zinc-900 dark:text-white"
          >
            <Filter className="w-5 h-5" />
            Filters
          </button>
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className={`
            md:w-64 flex-shrink-0 
            ${isFilterOpen ? 'block' : 'hidden md:block'}
          `}>
            <div className="sticky top-24 space-y-8 bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
              <div className="flex justify-between items-center md:hidden mb-4">
                <h2 className="font-bold text-lg dark:text-white">Filters</h2>
                <button onClick={() => setIsFilterOpen(false)} className="p-1 dark:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Categories */}
              <div>
                <h3 className="font-bold text-zinc-900 dark:text-white mb-4 flex items-center justify-between">
                  Category <ChevronDown className="w-4 h-4" />
                </h3>
                <div className="space-y-2">
                  {categories.map(category => (
                    <label key={category} className="flex items-center gap-3 cursor-pointer group">
                      <div className="relative flex items-center justify-center w-5 h-5">
                        <input 
                          type="radio" 
                          name="category" 
                          checked={selectedCategory === category}
                          onChange={() => handleCategoryChange(category)}
                          className="peer appearance-none w-5 h-5 border-2 border-zinc-300 dark:border-zinc-600 rounded-full checked:border-indigo-500 dark:checked:border-indigo-500 transition-colors cursor-pointer"
                        />
                        <div className="absolute w-2.5 h-2.5 rounded-full bg-indigo-500 opacity-0 peer-checked:opacity-100 transition-opacity pointer-events-none" />
                      </div>
                      <span className={`text-sm transition-colors ${selectedCategory === category ? 'text-zinc-900 dark:text-white font-medium' : 'text-zinc-500 dark:text-zinc-400 group-hover:text-zinc-900 dark:group-hover:text-zinc-300'}`}>
                        {category}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <hr className="border-zinc-200 dark:border-zinc-800" />

              {/* Price Range */}
              <div>
                <h3 className="font-bold text-zinc-900 dark:text-white mb-4 flex items-center justify-between">
                  Max Price: ${priceRange} <ChevronDown className="w-4 h-4" />
                </h3>
                <input 
                  type="range" 
                  min="10" 
                  max="100" 
                  step="5"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-indigo-500"
                />
                <div className="flex justify-between text-xs text-zinc-500 dark:text-zinc-400 mt-2">
                  <span>$10</span>
                  <span>$100</span>
                </div>
              </div>

              <hr className="border-zinc-200 dark:border-zinc-800" />

              {/* Size */}
              <div>
                <h3 className="font-bold text-zinc-900 dark:text-white mb-4 flex items-center justify-between">
                  Size <ChevronDown className="w-4 h-4" />
                </h3>
                <div className="flex flex-wrap gap-2">
                  {sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 text-sm font-medium rounded-md border transition-colors ${
                        selectedSize === size 
                          ? 'bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 border-zinc-900 dark:border-white' 
                          : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Reset Filters */}
              <button 
                onClick={() => {
                  setSelectedCategory('All');
                  setPriceRange(100);
                  setSelectedSize('All');
                  searchParams.delete('category');
                  setSearchParams(searchParams);
                }}
                className="w-full py-2 text-sm font-bold text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-1">
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-900 rounded-full flex items-center justify-center mb-6">
                  <Search className="w-10 h-10 text-zinc-400" />
                </div>
                <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-2">No products found</h2>
                <p className="text-zinc-500 dark:text-zinc-400 max-w-md">
                  We couldn't find any products matching your current filters. Try adjusting your search or filter criteria.
                </p>
                <button 
                  onClick={() => {
                    setSelectedCategory('All');
                    setPriceRange(100);
                    setSelectedSize('All');
                  }}
                  className="mt-8 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 px-6 py-3 rounded-full font-bold hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors"
                >
                  Clear Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
