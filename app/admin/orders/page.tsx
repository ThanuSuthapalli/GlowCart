'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/lib/appContext';
import { fetchStoreOrders } from '@/lib/api';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

export default function AdminOrdersPage() {
    const { user } = useApp();
    const [orders, setOrders] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadOrders = async () => {
            try {
                let url = '';
                if (user?.role === 'store_admin' && user?.storeId) {
                    url = `http://localhost:5000/api/store-admin/orders/${user.storeId}`;
                } else if (user?.role === 'admin') {
                    url = 'http://localhost:5000/api/admin/orders';
                }

                if (url) {
                    const res = await fetch(url);
                    if (res.ok) {
                        const data = await res.json();
                        setOrders(data);
                    }
                }
            } catch (error) {
                console.error("Error loading orders:", error);
            } finally {
                setIsLoading(false);
            }
        };
        loadOrders();
    }, [user]);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'delivered': return 'bg-green-100 text-green-800';
            case 'shipped': return 'bg-blue-100 text-blue-800';
            case 'processing': return 'bg-yellow-100 text-yellow-800';
            case 'pending': return 'bg-gray-100 text-gray-800';
            case 'cancelled': return 'bg-red-100 text-red-800';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Orders</h2>
            </div>

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Order ID</TableHead>
                            <TableHead>Customer</TableHead>
                            {user?.role === 'admin' && <TableHead>Store</TableHead>}
                            <TableHead>Total</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Payment</TableHead>
                            <TableHead>Date</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center">
                                    Loading orders...
                                </TableCell>
                            </TableRow>
                        ) : orders.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center">
                                    No orders found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            orders.map((order) => (
                                <TableRow key={order.id}>
                                    <TableCell className="font-medium">#{order.id}</TableCell>
                                    <TableCell>
                                        <div>{order.User?.name}</div>
                                        <div className="text-xs text-muted-foreground">{order.User?.email}</div>
                                    </TableCell>
                                    {user?.role === 'admin' && (
                                        <TableCell>
                                            <Badge variant="outline">{order.Store?.name || 'Main'}</Badge>
                                        </TableCell>
                                    )}
                                    <TableCell>${order.totalAmount}</TableCell>
                                    <TableCell>
                                        <div className={`px-2 py-1 rounded-full text-xs font-semibold inline-block ${getStatusColor(order.status)}`}>
                                            {order.status}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={order.paymentStatus === 'paid' ? 'default' : 'outline'}>
                                            {order.paymentStatus}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        {new Date(order.createdAt).toLocaleDateString()}
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
