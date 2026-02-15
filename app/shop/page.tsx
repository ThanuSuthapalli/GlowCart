'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { categories } from '@/lib/mockData';
import { AppProvider, useApp } from '@/lib/appContext';
import { useState, useMemo } from 'react';
import { ChevronDown } from 'lucide-react';

function ShopContent() {
  const { products } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [sortBy, setSortBy] = useState('popular');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = products;

    // Filter by category
    if (selectedCategory) {
      result = result.filter((p) => p.category === selectedCategory);
    }

    // Filter by price
    result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    // Sort
    switch (sortBy) {
      case 'price-low':
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result = [...result].reverse(); // Assuming products are fetched by ID/creation order
        break;
      default:
        // Popular (default order)
        break;
    }

    return result;
  }, [products, selectedCategory, priceRange, sortBy]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Header */}
      <section className="bg-white border-b border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-2">Shop</h1>
          <p className="text-muted-foreground">Browse our complete collection of premium cosmetics</p>
        </div>
      </section>

      {/* Main Content */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar Filters */}
          <div
            className={`${isFilterOpen ? 'block' : 'hidden'
              } md:block md:col-span-1 bg-white rounded-lg p-6 h-fit border border-border`}
          >
            <div className="flex items-center justify-between mb-6 md:block">
              <h2 className="font-serif text-lg font-bold text-foreground">Filters</h2>
              <button
                className="md:hidden text-muted-foreground"
                onClick={() => setIsFilterOpen(false)}
              >
                ✕
              </button>
            </div>

            {/* Category Filter */}
            <div className="mb-6 pb-6 border-b border-border">
              <h3 className="font-semibold text-foreground mb-4">Category</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedCategory(null)}
                  className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedCategory === null
                    ? 'bg-primary text-white'
                    : 'hover:bg-secondary text-foreground'
                    }`}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`block w-full text-left px-3 py-2 rounded-lg transition-colors ${selectedCategory === cat.id
                      ? 'bg-primary text-white'
                      : 'hover:bg-secondary text-foreground'
                      }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="mb-6 pb-6 border-b border-border">
              <h3 className="font-semibold text-foreground mb-4">Price Range</h3>
              <input
                type="range"
                min="0"
                max="100"
                value={priceRange[1]}
                onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                className="w-full"
              />
              <div className="flex items-center justify-between mt-3 text-sm">
                <span className="text-muted-foreground">${priceRange[0]}</span>
                <span className="text-muted-foreground">${priceRange[1]}</span>
              </div>
            </div>

            {/* Rating Filter */}
            <div>
              <h3 className="font-semibold text-foreground mb-4">Rating</h3>
              <div className="space-y-2">
                {[5, 4, 3].map((rating) => (
                  <label key={rating} className="flex items-center gap-3 cursor-pointer">
                    <input type="checkbox" className="w-4 h-4 rounded" />
                    <span className="text-sm text-foreground">
                      {rating} Star{rating !== 1 ? 's' : ''} & Up
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="md:col-span-3">
            {/* Sort Bar */}
            <div className="flex items-center justify-between mb-6">
              <p className="text-muted-foreground text-sm">
                Showing {filteredProducts.length} products
              </p>

              <div className="flex items-center gap-2">
                <button
                  className="md:hidden px-4 py-2 bg-white border border-border rounded-lg text-foreground text-sm"
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                >
                  Filters
                </button>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="px-4 py-2 bg-white border border-border rounded-lg text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="popular">Most Popular</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Product Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No products found matching your filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function ShopPage() {
  return <ShopContent />;
}
