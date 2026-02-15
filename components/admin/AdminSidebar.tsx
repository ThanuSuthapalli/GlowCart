'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    ShoppingBag,
    Users,
    BarChart3,
    Settings,
    LogOut,
    Package
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useApp } from '@/lib/appContext';

export function AdminSidebar() {
    const pathname = usePathname();
    const { user, logout } = useApp();

    const isSuperAdmin = user?.role === 'admin';
    const isStoreAdmin = user?.role === 'store_admin';

    const sidebarItems = [
        { icon: LayoutDashboard, label: 'Dashboard', href: '/admin', show: true },
        { icon: Users, label: 'Pseudo Admins', href: '/admin/manage-admins', show: isSuperAdmin },
        { icon: Users, label: 'Stores', href: '/admin/stores', show: isSuperAdmin },
        { icon: Package, label: 'Products', href: '/admin/products', show: true },
        { icon: ShoppingBag, label: 'Orders', href: '/admin/orders', show: true },
        { icon: Users, label: 'Customers', href: '/admin/customers', show: isStoreAdmin || isSuperAdmin },
        { icon: BarChart3, label: 'Analytics', href: '/admin/analytics', show: true },
        { icon: Settings, label: 'Settings', href: '/admin/settings', show: true },
    ];

    const handleLogout = () => {
        logout();
        window.location.href = '/';
    };

    return (
        <div className="w-64 bg-card border-r border-border h-screen flex flex-col sticky top-0">
            <div className="p-6 border-b border-border">
                <h1 className="font-serif text-2xl font-bold text-primary">Admin Panel</h1>
            </div>

            <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
                {sidebarItems.filter(item => item.show).map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium",
                                isActive
                                    ? "bg-primary text-primary-foreground"
                                    : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                            )}
                        >
                            <item.icon className="w-5 h-5" />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-border">
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 px-4 py-3 w-full text-muted-foreground hover:text-destructive hover:bg-red-50 rounded-lg transition-colors font-medium"
                >
                    <LogOut className="w-5 h-5" />
                    Logout
                </button>
            </div>
        </div>
    );
}
