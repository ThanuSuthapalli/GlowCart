'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ProductCard } from '@/components/ProductCard';
import { useApp, AppProvider } from '@/lib/appContext';
import { testimonials } from '@/lib/mockData';
import Link from 'next/link';
import { ChevronRight, Star, Truck, Shield, RotateCcw } from 'lucide-react';

function HomepageContent() {
  const { products } = useApp();
  const featuredProducts = products.slice(0, 4);
  const newArrivals = products.slice(4, 8);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Hero Section */}
      <section className="relative h-96 md:h-[500px] overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-r from-primary to-accent opacity-10"
          aria-hidden="true"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="w-full md:w-1/2">
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-4 text-balance">
              Glow Within Reach
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-md text-pretty">
              Discover premium cosmetics and skincare products curated for your natural beauty.
            </p>
            <div className="flex gap-4">
              <Link
                href="/shop"
                className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors font-semibold flex items-center gap-2"
              >
                Shop Now
                <ChevronRight className="w-4 h-4" />
              </Link>
              <Link
                href="/about"
                className="px-8 py-3 border-2 border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors font-semibold"
              >
                Learn More
              </Link>
            </div>
          </div>
          <div
            className="hidden md:block w-1/2 h-full bg-gradient-to-bl from-primary to-accent opacity-20"
            aria-hidden="true"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-white border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Truck className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-foreground mb-1">Free Shipping</h3>
                <p className="text-sm text-muted-foreground">
                  On orders over $50. Fast delivery to your doorstep.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-foreground mb-1">Secure Payment</h3>
                <p className="text-sm text-muted-foreground">
                  Your payment is secure and protected at all times.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <RotateCcw className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-foreground mb-1">Easy Returns</h3>
                <p className="text-sm text-muted-foreground">
                  30-day return policy for your peace of mind.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
                Trending Now
              </h2>
              <p className="text-muted-foreground">
                Discover our most popular products loved by customers
              </p>
            </div>
            <Link
              href="/shop"
              className="text-primary hover:text-opacity-70 font-semibold flex items-center gap-1 transition-colors"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Promo Banner */}
      <section className="py-12 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Limited Time Offer
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Get 20% off on your first purchase. Use code GLOW20 at checkout.
          </p>
          <Link
            href="/shop"
            className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
          >
            Shop Collection
          </Link>
        </div>
      </section>

      {/* New Arrivals */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
                New Arrivals
              </h2>
              <p className="text-muted-foreground">
                Fresh additions to our premium collection
              </p>
            </div>
            <Link
              href="/shop"
              className="text-primary hover:text-opacity-70 font-semibold flex items-center gap-1 transition-colors"
            >
              View All
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 md:py-20 bg-white border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
              Loved by Customers
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              See what our customers have to say about our products
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-secondary rounded-lg p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-foreground mb-4 italic">{testimonial.text}</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-muted rounded-full flex-shrink-0" />
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Stay Updated
          </h2>
          <p className="text-muted-foreground mb-8">
            Subscribe to get exclusive offers and beauty tips delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              required
              className="flex-1 px-4 py-3 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors font-semibold whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function HomePage() {
  return <HomepageContent />;
}
