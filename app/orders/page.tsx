'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AppProvider, useApp } from '@/lib/appContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import React, { useEffect } from 'react';
import { Package } from 'lucide-react';

function OrdersContent() {
  const router = useRouter();
  const { user } = useApp();

  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Header */}
      <section className="bg-white border-b border-border py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-2">
            My Orders
          </h1>
          <p className="text-muted-foreground">
            Track and manage your orders
          </p>
        </div>
      </section>

      {/* Orders List */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        {user.orders.length === 0 ? (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h2 className="font-serif text-2xl font-bold text-foreground mb-4">
              No Orders Yet
            </h2>
            <p className="text-muted-foreground mb-6">
              You haven't placed any orders yet. Start shopping to see your orders here.
            </p>
            <Link
              href="/shop"
              className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {user.orders.map((order) => (
              <div
                key={order.id}
                className="bg-white border border-border rounded-lg p-6"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <h3 className="font-serif font-bold text-lg text-foreground">
                      {order.id}
                    </h3>
                    <p className="text-muted-foreground text-sm">{order.date}</p>
                  </div>
                  <div className="flex flex-col md:flex-row md:items-center gap-6">
                    <div>
                      <p className="text-sm text-muted-foreground">Total</p>
                      <p className="font-bold text-foreground text-lg">
                        ${order.total}
                      </p>
                    </div>
                    <span
                      className={`px-4 py-1 rounded-full text-sm font-medium capitalize ${order.status === 'delivered'
                        ? 'bg-green-100 text-green-700'
                        : order.status === 'shipped'
                          ? 'bg-blue-100 text-blue-700'
                          : 'bg-yellow-100 text-yellow-700'
                        }`}
                    >
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default function OrdersPage() {
  return <OrdersContent />;
}
