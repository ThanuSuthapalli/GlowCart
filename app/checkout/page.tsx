'use client';

import React from "react"

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AppProvider, useApp } from '@/lib/appContext';
import { mockProducts } from '@/lib/mockData';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Check } from 'lucide-react';
import { useState } from 'react';

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { cart, cartTotal, user, login, clearCart } = useApp();
  const isGuest = searchParams.get('guest') === 'true';

  const [step, setStep] = useState<'info' | 'payment' | 'confirmation'>('info');
  const [formData, setFormData] = useState({
    email: user?.email || '',
    name: user?.name || '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'United States',
    cardName: '',
    cardNumber: '',
    cardExpiry: '',
    cardCVV: '',
    paymentMethod: 'card',
  });

  const [orderId, setOrderId] = useState('');

  const cartItems = cart.map((item) => ({
    ...item,
    product: mockProducts.find((p) => p.id === item.productId),
  }));

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleContinueToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.name || !formData.street || !formData.city) {
      alert('Please fill in all required fields');
      return;
    }
    if (!user && !isGuest) {
      login({ email: formData.email, name: formData.name });
    }
    setStep('payment');
  };

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.cardName ||
      !formData.cardNumber ||
      !formData.cardExpiry ||
      !formData.cardCVV
    ) {
      alert('Please fill in all payment details');
      return;
    }

    // Mock payment processing
    const newOrderId = `ORD-${Date.now()}`;
    setOrderId(newOrderId);
    setStep('confirmation');
    clearCart();
  };

  if (cart.length === 0 && step !== 'confirmation') {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center py-20">
          <h1 className="font-serif text-4xl font-bold text-foreground mb-4">
            Your cart is empty
          </h1>
          <Link
            href="/shop"
            className="px-8 py-3 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
          >
            Continue Shopping
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  if (step === 'confirmation') {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />

        <div className="flex-1 flex items-center justify-center py-20">
          <div className="max-w-md w-full bg-white rounded-lg border border-border p-8 text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-green-600" />
            </div>

            <h1 className="font-serif text-3xl font-bold text-foreground mb-2">
              Order Confirmed!
            </h1>
            <p className="text-muted-foreground mb-6">
              Thank you for your purchase. Your order has been placed successfully.
            </p>

            <div className="bg-secondary rounded-lg p-4 mb-6 text-left">
              <p className="text-sm text-muted-foreground mb-1">Order Number</p>
              <p className="font-mono font-bold text-foreground text-lg">{orderId}</p>
            </div>

            <p className="text-sm text-muted-foreground mb-6">
              A confirmation email has been sent to <strong>{formData.email}</strong>
            </p>

            <div className="space-y-3">
              <Link
                href="/"
                className="block w-full text-center bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
              >
                Back to Home
              </Link>
              {user && (
                <Link
                  href="/orders"
                  className="block w-full text-center border-2 border-primary text-primary py-3 rounded-lg hover:bg-primary hover:text-white transition-colors font-semibold"
                >
                  View Your Orders
                </Link>
              )}
            </div>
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
        <Link href="/cart" className="flex items-center gap-2 text-primary hover:underline mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Cart
        </Link>

        <h1 className="font-serif text-4xl font-bold text-foreground mb-8">Checkout</h1>

        {/* Progress Indicator */}
        <div className="flex gap-4 mb-12">
          <div
            className={`flex-1 h-2 rounded-full ${step === 'info' || step === 'payment' || step === 'confirmation'
              ? 'bg-primary'
              : 'bg-muted'
              }`}
          />
          <div
            className={`flex-1 h-2 rounded-full ${step === 'payment' || step === 'confirmation' ? 'bg-primary' : 'bg-muted'
              }`}
          />
          <div
            className={`flex-1 h-2 rounded-full ${step === 'confirmation' ? 'bg-primary' : 'bg-muted'}`}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2 bg-white rounded-lg border border-border p-8">
            {step === 'info' && (
              <form onSubmit={handleContinueToPayment}>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                  Shipping Information
                </h2>

                {/* Email */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Name */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* Address */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Street Address *
                  </label>
                  <input
                    type="text"
                    name="street"
                    value={formData.street}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  />
                </div>

                {/* City, State, Zip */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      State
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Zip Code
                    </label>
                    <input
                      type="text"
                      name="zipCode"
                      value={formData.zipCode}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Country
                    </label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    >
                      <option>United States</option>
                      <option>Canada</option>
                      <option>United Kingdom</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
                >
                  Continue to Payment
                </button>
              </form>
            )}

            {step === 'payment' && (
              <form onSubmit={handlePayment}>
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                  Payment Method
                </h2>

                {/* Payment Method Selection */}
                <div className="space-y-3 mb-6">
                  {['card', 'upi', 'wallet'].map((method) => (
                    <label key={method} className="flex items-center gap-3 p-4 border border-border rounded-lg cursor-pointer hover:bg-secondary transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method}
                        checked={formData.paymentMethod === method}
                        onChange={handleInputChange}
                        className="w-4 h-4"
                      />
                      <span className="font-medium text-foreground capitalize">
                        {method === 'card' ? 'Credit Card' : method === 'upi' ? 'UPI' : 'Digital Wallet'}
                      </span>
                    </label>
                  ))}
                </div>

                {formData.paymentMethod === 'card' && (
                  <>
                    <div className="mb-6">
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Cardholder Name *
                      </label>
                      <input
                        type="text"
                        name="cardName"
                        value={formData.cardName}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="mb-6">
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Card Number *
                      </label>
                      <input
                        type="text"
                        name="cardNumber"
                        value={formData.cardNumber}
                        onChange={handleInputChange}
                        placeholder="1234 5678 9012 3456"
                        required
                        className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Expiry Date *
                        </label>
                        <input
                          type="text"
                          name="cardExpiry"
                          value={formData.cardExpiry}
                          onChange={handleInputChange}
                          placeholder="MM/YY"
                          required
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          CVV *
                        </label>
                        <input
                          type="text"
                          name="cardCVV"
                          value={formData.cardCVV}
                          onChange={handleInputChange}
                          placeholder="123"
                          required
                          className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                        />
                      </div>
                    </div>
                  </>
                )}

                {formData.paymentMethod === 'upi' && (
                  <div className="mb-6">
                    <label className="block text-sm font-medium text-foreground mb-2">
                      UPI ID *
                    </label>
                    <input
                      type="text"
                      placeholder="your.upi@bank"
                      className="w-full px-4 py-2 border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                )}

                {formData.paymentMethod === 'wallet' && (
                  <div className="mb-6 p-4 bg-secondary rounded-lg">
                    <p className="text-sm text-muted-foreground">
                      You will be redirected to your wallet provider
                    </p>
                  </div>
                )}

                <div className="flex gap-4">
                  <button
                    type="button"
                    onClick={() => setStep('info')}
                    className="flex-1 border-2 border-primary text-primary py-3 rounded-lg hover:bg-primary hover:text-white transition-colors font-semibold"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    className="flex-1 bg-primary text-white py-3 rounded-lg hover:bg-opacity-90 transition-colors font-semibold"
                  >
                    Place Order
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-border p-6 sticky top-20">
              <h2 className="font-serif font-bold text-lg text-foreground mb-4">Order Summary</h2>

              <div className="space-y-4 mb-6 pb-6 border-b border-border max-h-64 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.productId} className="flex gap-3">
                    <div className="w-16 h-16 bg-secondary rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={item.product?.image || '/placeholder.svg?height=64&width=64'}
                        alt={item.product?.name || 'Product'}
                        width={64}
                        height={64}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-foreground line-clamp-2">
                        {item.product?.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Qty: {item.quantity}
                      </p>
                      <p className="font-semibold text-foreground">
                        ${(item.product?.price || 0) * item.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Shipping</span>
                  <span>{cartTotal > 50 ? 'FREE' : '$10.00'}</span>
                </div>
                <div className="flex justify-between font-serif font-bold text-lg text-foreground pt-2 border-t border-border mt-2">
                  <span>Total</span>
                  <span className="text-primary">
                    ${(cartTotal + (cartTotal > 50 ? 0 : 10)).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function CheckoutPage() {
  return <CheckoutContent />;
}
