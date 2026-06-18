// RAW KIGALI - Product Grid Component
// Product grid with filtering and sorting

import { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import type { Product } from '@/types';

interface ProductGridProps {
  products: Product[];
  onQuickView?: (product: Product) => void;
  itemsPerPage?: number;
}

type SortOption = 'newest' | 'price-low' | 'price-high' | 'popular';

export function ProductGrid({
  products,
  onQuickView,
  itemsPerPage = 12,
}: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 500000]);
  const [currentPage, setCurrentPage] = useState(1);

  // Get unique categories
  const categories = useMemo(
    () => [...new Set(products.map((p) => p.category))],
    [products]
  );

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products.filter((p) => {
      const matchesCategory = !selectedCategory || p.category === selectedCategory;
      const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      return matchesCategory && matchesPrice;
    });

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'popular':
        // Placeholder: sort by featured first
        filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
      case 'newest':
      default:
        filtered.sort(
          (a, b) =>
            new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
        );
    }

    return filtered;
  }, [products, selectedCategory, sortBy, priceRange]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-8">
      {/* Filters */}
      <div className="bg-[#1C1C1C] p-6 rounded-lg space-y-6">
        {/* Category Filter */}
        <div>
          <h3 className="text-[#F7F4EF] font-semibold tracking-widest mb-3">
            Category
          </h3>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded text-sm font-light tracking-widest transition-colors ${
                selectedCategory === null
                  ? 'bg-[#2B2D5E] text-[#F7F4EF]'
                  : 'bg-[#0F0E0D] text-[#C9BFA8] hover:text-[#F7F4EF]'
              }`}
            >
              All
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded text-sm font-light tracking-widest transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#2B2D5E] text-[#F7F4EF]'
                    : 'bg-[#0F0E0D] text-[#C9BFA8] hover:text-[#F7F4EF]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Sort */}
        <div>
          <h3 className="text-[#F7F4EF] font-semibold tracking-widest mb-3">
            Sort By
          </h3>
          <select
            value={sortBy}
            onChange={(e) => {
              setSortBy(e.target.value as SortOption);
              setCurrentPage(1);
            }}
            className="w-full md:w-48 px-4 py-2 bg-[#0F0E0D] text-[#F7F4EF] border border-[#2B2D5E] rounded font-light"
          >
            <option value="newest">Newest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="popular">Popular</option>
          </select>
        </div>

        {/* Price Range */}
        <div>
          <h3 className="text-[#F7F4EF] font-semibold tracking-widest mb-3">
            Price Range
          </h3>
          <div className="space-y-2">
            <input
              type="range"
              min="0"
              max="500000"
              step="10000"
              value={priceRange[1]}
              onChange={(e) => {
                setPriceRange([priceRange[0], parseInt(e.target.value)]);
                setCurrentPage(1);
              }}
              className="w-full"
            />
            <div className="flex justify-between text-[#C9BFA8] text-sm font-light">
              <span>RWF {priceRange[0].toLocaleString()}</span>
              <span>RWF {priceRange[1].toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="text-[#C9BFA8] text-sm font-light">
        Showing {paginatedProducts.length} of {filteredProducts.length} products
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {paginatedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onQuickView={onQuickView}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8">
          <button
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-[#2B2D5E] text-[#F7F4EF] rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#3B5070] transition-colors"
          >
            Previous
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`px-3 py-2 rounded font-light ${
                currentPage === page
                  ? 'bg-[#2B2D5E] text-[#F7F4EF]'
                  : 'bg-[#1C1C1C] text-[#C9BFA8] hover:text-[#F7F4EF]'
              }`}
            >
              {page}
            </button>
          ))}

          <button
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-[#2B2D5E] text-[#F7F4EF] rounded disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#3B5070] transition-colors"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default ProductGrid;
