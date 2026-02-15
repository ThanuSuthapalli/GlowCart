'use client';

import { useState, useEffect } from 'react';
import { useApp } from '@/lib/appContext';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, ShieldAlert, UserPlus, UserMinus } from 'lucide-react';

export default function ManageAdminsPage() {
    const { user: currentUser } = useApp();
    const [users, setUsers] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await fetch('http://localhost:5000/api/admin/users');
                if (res.ok) {
                    const data = await res.json();
                    setUsers(data);
                }
            } catch (error) {
                console.error("Error fetching users:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchUsers();
    }, []);

    const handleToggleAdmin = async (userId: number, currentRole: string) => {
        const newRole = currentRole === 'store_admin' ? 'customer' : 'store_admin';
        const isStoreAdmin = newRole === 'store_admin';

        try {
            const res = await fetch(`http://localhost:5000/api/admin/users/${userId}/role`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ role: newRole, isStoreAdmin })
            });

            if (res.ok) {
                setUsers(users.map(u =>
                    u.id === userId ? { ...u, role: newRole, isStoreAdmin } : u
                ));
            } else {
                alert("Failed to update user role");
            }
        } catch (error) {
            console.error("Error toggling admin role:", error);
        }
    };

    if (currentUser?.role !== 'admin') {
        return <div className="p-8 text-center text-red-500 font-bold">Access Denied</div>;
    }

    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Manage Pseudo Admins</h2>
            </div>

            <div className="rounded-md border bg-white">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Current Role</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={5} className="text-center py-10">Loading users...</TableCell>
                            </TableRow>
                        ) : users.map((user) => (
                            <TableRow key={user.id}>
                                <TableCell className="font-medium">{user.name}</TableCell>
                                <TableCell>{user.email}</TableCell>
                                <TableCell>
                                    <Badge variant={user.role === 'admin' ? 'default' : (user.role === 'store_admin' ? 'secondary' : 'outline')}>
                                        {user.role}
                                    </Badge>
                                </TableCell>
                                <TableCell>
                                    {user.isStoreAdmin ? (
                                        <Badge className="bg-green-100 text-green-800 border-green-200">
                                            <Shield className="w-3 h-3 mr-1" /> Active Admin
                                        </Badge>
                                    ) : (
                                        <Badge variant="outline" className="text-muted-foreground">
                                            Standard User
                                        </Badge>
                                    )}
                                </TableCell>
                                <TableCell>
                                    {user.role !== 'admin' && (
                                        <Button
                                            size="sm"
                                            variant={user.role === 'store_admin' ? 'destructive' : 'default'}
                                            onClick={() => handleToggleAdmin(user.id, user.role)}
                                        >
                                            {user.role === 'store_admin' ? (
                                                <><UserMinus className="w-4 h-4 mr-1" /> Revoke Admin</>
                                            ) : (
                                                <><UserPlus className="w-4 h-4 mr-1" /> Make Admin</>
                                            )}
                                        </Button>
                                    )}
                                    {user.role === 'admin' && (
                                        <span className="text-xs text-muted-foreground italic">System Admin</span>
                                    )}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
