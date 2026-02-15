'use client';

import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AppProvider, useApp } from '@/lib/appContext';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { User, MapPin, Package, Heart, LogOut, Edit2, Plus, Settings } from 'lucide-react';

function AccountContent() {
  const router = useRouter();
  const { user, logout } = useApp();
  const [activeTab, setActiveTab] = useState('profile');

  // If not logged in, redirect
  useEffect(() => {
    if (!user) {
      router.push('/login');
    }
  }, [user, router]);

  if (!user) {
    return null; // Don't render anything while redirect happens
  }

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg border border-border p-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="w-10 h-10 text-white" />
                </div>
                <h2 className="font-serif font-bold text-lg text-foreground">{user.name}</h2>
                <p className="text-sm text-muted-foreground">{user.email}</p>
              </div>

              <nav className="space-y-2 border-b border-border pb-6 mb-6">
                <button
                  onClick={() => setActiveTab('profile')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'profile'
                    ? 'bg-primary text-white'
                    : 'text-foreground hover:bg-secondary'
                    }`}
                >
                  <User className="w-4 h-4" />
                  Profile
                </button>
                <button
                  onClick={() => setActiveTab('addresses')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'addresses'
                    ? 'bg-primary text-white'
                    : 'text-foreground hover:bg-secondary'
                    }`}
                >
                  <MapPin className="w-4 h-4" />
                  Addresses
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'orders'
                    ? 'bg-primary text-white'
                    : 'text-foreground hover:bg-secondary'
                    }`}
                >
                  <Package className="w-4 h-4" />
                  Orders
                </button>
                <button
                  onClick={() => setActiveTab('wishlist')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center gap-2 ${activeTab === 'wishlist'
                    ? 'bg-primary text-white'
                    : 'text-foreground hover:bg-secondary'
                    }`}
                >
                  <Heart className="w-4 h-4" />
                  Wishlist
                </button>
                {(user.role === 'admin' || user.role === 'store_admin') && (
                  <Link
                    href="/admin"
                    className="w-full text-left px-4 py-2 rounded-lg transition-colors flex items-center gap-2 text-primary hover:bg-secondary font-semibold border border-primary/20"
                  >
                    <Settings className="w-4 h-4" />
                    Admin Panel
                  </Link>
                )}
              </nav>

              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2 rounded-lg text-destructive hover:bg-red-50 transition-colors flex items-center gap-2 font-medium"
              >
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-3">
            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="bg-white rounded-lg border border-border p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-serif text-2xl font-bold text-foreground">
                    Account Information
                  </h2>
                  <button className="flex items-center gap-2 text-primary hover:text-opacity-70 font-medium">
                    <Edit2 className="w-4 h-4" />
                    Edit
                  </button>
                </div>

                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Full Name</p>
                      <p className="font-medium text-foreground">{user.name}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-2">Email Address</p>
                      <p className="font-medium text-foreground">{user.email}</p>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-border">
                    <h3 className="font-serif font-bold text-foreground mb-4">
                      Password & Security
                    </h3>
                    <button className="px-4 py-2 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors font-medium">
                      Change Password
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div className="bg-white rounded-lg border border-border p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-serif text-2xl font-bold text-foreground">
                    Saved Addresses
                  </h2>
                  <button className="flex items-center gap-2 text-primary hover:text-opacity-70 font-medium">
                    <Plus className="w-4 h-4" />
                    Add Address
                  </button>
                </div>

                {user.addresses.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground mb-4">
                      You haven't saved any addresses yet
                    </p>
                    <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors font-medium">
                      Add Your First Address
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {user.addresses.map((address) => (
                      <div
                        key={address.id}
                        className="border border-border rounded-lg p-4"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="font-semibold text-foreground">{address.name}</h3>
                          {address.isDefault && (
                            <span className="text-xs bg-primary text-white px-2 py-1 rounded">
                              Default
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{address.street}</p>
                        <p className="text-sm text-muted-foreground">
                          {address.city}, {address.state} {address.zipCode}
                        </p>
                        <p className="text-sm text-muted-foreground">{address.country}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div className="bg-white rounded-lg border border-border p-6 md:p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                  My Orders
                </h2>

                {user.orders.length === 0 ? (
                  <div className="text-center py-12">
                    <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                    <p className="text-muted-foreground mb-4 text-lg">
                      You haven't placed any orders yet
                    </p>
                    <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors font-medium">
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {user.orders.map((order) => (
                      <div
                        key={order.id}
                        className="border border-border rounded-lg p-4 flex justify-between items-center"
                      >
                        <div>
                          <p className="font-semibold text-foreground">{order.id}</p>
                          <p className="text-sm text-muted-foreground">{order.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-foreground">${order.total}</p>
                          <span className="text-xs bg-secondary text-foreground px-2 py-1 rounded capitalize">
                            {order.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Wishlist Tab */}
            {activeTab === 'wishlist' && (
              <div className="bg-white rounded-lg border border-border p-6 md:p-8">
                <h2 className="font-serif text-2xl font-bold text-foreground mb-6">
                  My Wishlist
                </h2>

                {user.wishlist.length === 0 ? (
                  <div className="text-center py-12">
                    <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
                    <p className="text-muted-foreground mb-4 text-lg">
                      Your wishlist is empty
                    </p>
                    <p className="text-sm text-muted-foreground mb-4">
                      Add products to your wishlist to save them for later
                    </p>
                    <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-opacity-90 transition-colors font-medium">
                      Continue Shopping
                    </button>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">
                      {user.wishlist.length} item(s) in your wishlist
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function AccountPage() {
  return <AccountContent />;
}
