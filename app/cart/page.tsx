'use client';

import React from "react"

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AppProvider, useApp } from '@/lib/appContext';
import { mockProducts } from '@/lib/mockData';
import Link from 'next/link';
import Image from 'next/image';
import { Trash2, ArrowLeft, Tag } from 'lucide-react';
import { useState } from 'react';

function CartContent() {
  const { cart, removeFromCart, updateCartQuantity, cartTotal } = useApp();
  const [couponCode, setCouponCode] = useState('');
  const [discount, setDiscount] = useState(0);

  const cartItems = cart.map((item) => ({
    ...item,
    product: mockProducts.find((p) => p.id === item.productId),
  }));

  const subtotal = cartTotal;
  const discountAmount = (subtotal * discount) / 100;
  const shipping = subtotal > 50 ? 0 : 10;
  const total = subtotal - discountAmount + shipping;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode === 'GLOW20') {
      setDiscount(20);
    } else {
      setDiscount(0);
      alert('Invalid coupon code');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <div className="flex-1 flex flex-col items-center justify-center py-20">
          <div className="text-center mb-8">
            <h1 className="font-serif text-4xl font-bold text-foreground mb-4">
              Your Cart is Empty
            </h1>
            <p className="text-muted-foreground text-lg mb-8">
              Start shopping to add items to your cart
            </p>
            <Link
              href="/shop"
              className="inline-block px-8 py-3 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
            >
              Continue Shopping
            </Link>
          </div>
        </div>

        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/shop" className="flex items-center gap-2 text-primary hover:underline mb-6">
          <ArrowLeft className="w-4 h-4" />
          Continue Shopping
        </Link>

        <h1 className="font-serif text-4xl font-bold text-foreground mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 bg-white rounded-lg border border-border p-6">
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div
                  key={item.productId}
                  className="flex gap-4 border-b border-border pb-6 last:border-0 last:pb-0"
                >
                  {/* Product Image */}
                  <div className="w-24 h-24 bg-secondary rounded-lg overflow-hidden flex-shrink-0">
                    <Image
                      src={item.product?.image || '/placeholder.svg?height=96&width=96'}
                      alt={item.product?.name || 'Product'}
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="flex-1">
                    <Link
                      href={`/product/${item.productId}`}
                      className="font-serif font-semibold text-foreground hover:text-primary transition-colors mb-2 block"
                    >
                      {item.product?.name}
                    </Link>
                    <p className="text-sm text-muted-foreground mb-3">
                      {item.product?.brand}
                    </p>
                    <p className="font-bold text-foreground">
                      ${item.product?.price}
                    </p>
                  </div>

                  {/* Quantity & Actions */}
                  <div className="flex flex-col items-end justify-between">
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="p-2 text-destructive hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>

                    {/* Quantity Control */}
                    <div className="flex items-center border border-border rounded-lg">
                      <button
                        onClick={() =>
                          updateCartQuantity(
                            item.productId,
                            Math.max(1, item.quantity - 1)
                          )
                        }
                        className="px-3 py-1 text-foreground hover:bg-secondary transition-colors"
                      >
                        −
                      </button>
                      <span className="px-3 py-1 border-l border-r border-border">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateCartQuantity(item.productId, item.quantity + 1)
                        }
                        className="px-3 py-1 text-foreground hover:bg-secondary transition-colors"
                      >
                        +
                      </button>
                    </div>

                    {/* Line Total */}
                    <p className="font-bold text-foreground">
                      ${(item.product?.price || 0) * item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-border p-6 sticky top-20">
              <h2 className="font-serif font-bold text-lg text-foreground mb-6">
                Order Summary
              </h2>

              {/* Coupon */}
              <form onSubmit={handleApplyCoupon} className="mb-6">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Coupon code"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                    className="flex-1 px-3 py-2 border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-secondary text-foreground rounded-lg hover:bg-opacity-70 transition-colors text-sm font-medium flex items-center gap-1"
                  >
                    <Tag className="w-4 h-4" />
                    Apply
                  </button>
                </div>
                {discount > 0 && (
                  <p className="text-sm text-green-600 mt-2">
                    Discount applied: {discount}%
                  </p>
                )}
              </form>

              {/* Summary */}
              <div className="space-y-3 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <span>Discount ({discount}%)</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-6">
                <span className="font-serif font-bold text-lg text-foreground">Total</span>
                <span className="font-serif font-bold text-2xl text-primary">
                  ${total.toFixed(2)}
                </span>
              </div>

              {/* Checkout Button */}
              <Link
                href="/checkout"
                className="block w-full text-center bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold mb-3"
              >
                Proceed to Checkout
              </Link>

              <button className="w-full text-center border-2 border-primary text-primary py-3 rounded-lg hover:bg-primary hover:text-white transition-colors font-semibold">
                Continue Shopping
              </button>

              {/* Info */}
              <p className="text-xs text-muted-foreground text-center mt-4">
                Free shipping on orders over $50
              </p>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function CartPage() {
  return <CartContent />;
}
