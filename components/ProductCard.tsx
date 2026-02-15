'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Product } from '@/lib/mockData';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { useState } from 'react';
import { useApp } from '@/lib/appContext';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useApp();
  const [isAdded, setIsAdded] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleAddToCart = () => {
    addToCart(product.id, 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const discountPercent = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="bg-white rounded-xl overflow-hidden group hover:shadow-lg transition-all duration-300">
      {/* Image Container */}
      <div className="relative h-64 bg-secondary overflow-hidden">
        <Image
          src={product.image || "/placeholder.svg"}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-300"
        />

        {/* Badge */}
        {product.badge && (
          <div className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
            {product.badge}
          </div>
        )}

        {/* Discount Badge */}
        {discountPercent > 0 && (
          <div className="absolute top-3 right-3 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">
            -{discountPercent}%
          </div>
        )}

        {/* Quick Actions */}
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100">
          <button
            onClick={handleAddToCart}
            className="bg-primary hover:bg-opacity-90 text-white p-3 rounded-full transition-all transform hover:scale-110"
            title="Add to cart"
          >
            <ShoppingBag className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className={`${isWishlisted ? 'bg-red-500' : 'bg-white'} ${
              isWishlisted ? 'text-white' : 'text-primary'
            } p-3 rounded-full transition-all transform hover:scale-110`}
            title="Add to wishlist"
          >
            <Heart className="w-5 h-5" fill="currentColor" />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">
          {product.brand}
        </p>

        <Link href={`/product/${product.id}`}>
          <h3 className="font-serif text-lg font-semibold text-foreground hover:text-primary transition-colors mb-2 line-clamp-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 ${
                  i < Math.round(product.rating)
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground ml-1">
            ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-foreground">${product.price}</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>

        {/* Stock Status */}
        <p className="text-xs text-muted-foreground mt-2">
          {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
        </p>

        {/* Added to Cart Message */}
        {isAdded && (
          <p className="text-xs text-primary font-medium mt-2 animate-pulse">
            Added to cart!
          </p>
        )}
      </div>
    </div>
  );
}
