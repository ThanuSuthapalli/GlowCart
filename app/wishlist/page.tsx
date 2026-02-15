'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AppProvider } from '@/lib/appContext';
import Link from 'next/link';
import { Heart } from 'lucide-react';

function WishlistContent() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Header */}
      <section className="bg-white border-b border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-2">
            My Wishlist
          </h1>
          <p className="text-muted-foreground">
            Save your favorite products for later
          </p>
        </div>
      </section>

      {/* Empty State */}
      <div className="flex-1 flex items-center justify-center py-20">
        <div className="text-center max-w-md">
          <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-6 opacity-30" />
          <h2 className="font-serif text-3xl font-bold text-foreground mb-4">
            Your Wishlist is Empty
          </h2>
          <p className="text-muted-foreground mb-8">
            Add products to your wishlist to save them for later. Heart any product to get started.
          </p>
          <Link
            href="/shop"
            className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
          >
            Start Shopping
          </Link>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function WishlistPage() {
  return <WishlistContent />;
}
