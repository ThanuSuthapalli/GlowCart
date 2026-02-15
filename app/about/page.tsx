'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AppProvider } from '@/lib/appContext';
import Link from 'next/link';
import { Heart, Globe, Sparkles, Users } from 'lucide-react';

function AboutContent() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Hero Section */}
      <section className="bg-white border-b border-border py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            About GlowCart
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dedicated to bringing premium cosmetics and skincare products directly to beauty enthusiasts worldwide.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-serif text-3xl font-bold text-foreground mb-6">
                Our Mission
              </h2>
              <p className="text-foreground mb-4 leading-relaxed">
                At GlowCart, we believe that everyone deserves access to premium cosmetics and skincare products that make them feel confident and beautiful. Our mission is to curate the finest selection of beauty products and deliver them to your doorstep with exceptional customer service.
              </p>
              <p className="text-foreground leading-relaxed">
                We partner with trusted brands and emerging creators to bring you authentic, high-quality products that deliver real results.
              </p>
            </div>
            <div className="bg-secondary rounded-xl h-96" aria-hidden="true" />
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-20 bg-white border-t border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground text-center mb-12">
            Our Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Quality */}
            <div className="text-center">
              <Sparkles className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-serif font-bold text-lg text-foreground mb-2">
                Quality First
              </h3>
              <p className="text-muted-foreground text-sm">
                We only stock products that meet our stringent quality standards and have been tested for effectiveness.
              </p>
            </div>

            {/* Authenticity */}
            <div className="text-center">
              <Heart className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-serif font-bold text-lg text-foreground mb-2">
                100% Authentic
              </h3>
              <p className="text-muted-foreground text-sm">
                Every product is guaranteed to be authentic and sourced directly from authorized distributors.
              </p>
            </div>

            {/* Inclusivity */}
            <div className="text-center">
              <Users className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-serif font-bold text-lg text-foreground mb-2">
                Inclusivity
              </h3>
              <p className="text-muted-foreground text-sm">
                We celebrate beauty in all its forms and offer products for every skin type and tone.
              </p>
            </div>

            {/* Sustainability */}
            <div className="text-center">
              <Globe className="w-12 h-12 text-primary mx-auto mb-4" />
              <h3 className="font-serif font-bold text-lg text-foreground mb-2">
                Sustainability
              </h3>
              <p className="text-muted-foreground text-sm">
                We're committed to eco-friendly packaging and supporting sustainable beauty practices.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-12 text-center">
            Why Choose GlowCart?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-lg border border-border p-6">
              <h3 className="font-serif font-bold text-lg text-foreground mb-3">
                Curated Selection
              </h3>
              <p className="text-muted-foreground">
                Our expert team personally selects each product to ensure you get the best of the best in beauty.
              </p>
            </div>

            <div className="bg-white rounded-lg border border-border p-6">
              <h3 className="font-serif font-bold text-lg text-foreground mb-3">
                Expert Support
              </h3>
              <p className="text-muted-foreground">
                Get personalized recommendations from our beauty experts who understand your unique needs.
              </p>
            </div>

            <div className="bg-white rounded-lg border border-border p-6">
              <h3 className="font-serif font-bold text-lg text-foreground mb-3">
                Fast Shipping
              </h3>
              <p className="text-muted-foreground">
                Free shipping on orders over $50 and fast delivery to get your favorites even faster.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-20 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <p className="font-serif text-4xl font-bold text-primary mb-2">50K+</p>
              <p className="text-muted-foreground">Happy Customers</p>
            </div>
            <div>
              <p className="font-serif text-4xl font-bold text-primary mb-2">2000+</p>
              <p className="text-muted-foreground">Products</p>
            </div>
            <div>
              <p className="font-serif text-4xl font-bold text-primary mb-2">150+</p>
              <p className="text-muted-foreground">Brands</p>
            </div>
            <div>
              <p className="font-serif text-4xl font-bold text-primary mb-2">4.8★</p>
              <p className="text-muted-foreground">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
            Ready to Glow?
          </h2>
          <p className="text-muted-foreground mb-8">
            Explore our collection of premium beauty products and find your new favorites.
          </p>
          <Link
            href="/shop"
            className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
          >
            Start Shopping
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function AboutPage() {
  return <AboutContent />;
}
