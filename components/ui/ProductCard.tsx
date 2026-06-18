// RAW KIGALI - Product Card Component
// Product card with CSS 3D tilt hover effect

import { useState, useRef } from 'react';
import { Link } from 'wouter';
import { ShoppingCart, Eye } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import type { Product } from '@/types';

interface ProductCardProps {
  product: Product;
  onQuickView?: (product: Product) => void;
}

export function ProductCard({ product, onQuickView }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;

    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`
    );
  };

  const handleMouseLeave = () => {
    setTransform('');
    setIsHovered(false);
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setIsHovered(true)}
      style={{
        transform,
        transition: 'transform 0.3s ease-out',
      }}
      className="relative group"
    >
      <Link href={`/shop/${product.slug}`}>
        <a className="block bg-[#1C1C1C] rounded-lg overflow-hidden cursor-pointer">
          {/* Image */}
          <div className="relative w-full aspect-square overflow-hidden bg-[#0F0E0D]">
            <img
              src={product.images?.[0] || '/placeholder.jpg'}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />

            {/* Stock Badge */}
            <div className="absolute top-3 right-3">
              <span
                className={`px-3 py-1 rounded text-xs font-semibold tracking-widest ${
                  product.stock_status === 'in_stock'
                    ? 'bg-[#2B2D5E] text-[#F7F4EF]'
                    : product.stock_status === 'low_stock'
                      ? 'bg-[#F7E8C0] text-[#0F0E0D]'
                      : 'bg-[#C9BFA8] text-[#0F0E0D]'
                }`}
              >
                {product.stock_status === 'in_stock'
                  ? 'In Stock'
                  : product.stock_status === 'low_stock'
                    ? 'Low Stock'
                    : 'Out of Stock'}
              </span>
            </div>

            {/* Featured Badge */}
            {product.featured && (
              <div className="absolute top-3 left-3">
                <span className="px-3 py-1 bg-[#2B2D5E] text-[#F7F4EF] rounded text-xs font-semibold tracking-widest">
                  Featured
                </span>
              </div>
            )}

            {/* Quick Actions */}
            <div
              className={`absolute inset-0 flex items-center justify-center gap-4 transition-opacity duration-300 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <button
                onClick={(e) => {
                  e.preventDefault();
                  onQuickView?.(product);
                }}
                className="p-3 bg-[#F7F4EF] text-[#0F0E0D] rounded-full hover:bg-[#C9BFA8] transition-colors"
              >
                <Eye size={20} />
              </button>
              <button className="p-3 bg-[#F7F4EF] text-[#0F0E0D] rounded-full hover:bg-[#C9BFA8] transition-colors">
                <ShoppingCart size={20} />
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="p-4">
            <h3 className="text-[#F7F4EF] font-semibold tracking-widest mb-2 line-clamp-2">
              {product.name}
            </h3>
            <p className="text-[#C9BFA8] text-sm font-light mb-3 line-clamp-2">
              {product.description}
            </p>
            <div className="flex items-center justify-between">
              <span className="text-[#F7F4EF] font-bold tracking-widest">
                {formatPrice(product.price)}
              </span>
              <span className="text-[#C9BFA8] text-xs font-light">
                {product.sizes?.length || 0} sizes
              </span>
            </div>
          </div>
        </a>
      </Link>
    </div>
  );
}

export default ProductCard;
