'use client';

import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { Plus } from 'lucide-react';
import Link from 'next/link';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function StoresPage() {
    const [stores, setStores] = useState<any[]>([]);
    const [users, setUsers] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isOpen, setIsOpen] = useState(false);
    const [newStoreName, setNewStoreName] = useState('');
    const [selectedOwnerId, setSelectedOwnerId] = useState('');

    // Fetch stores and users
    useEffect(() => {
        const fetchData = async () => {
            try {
                setIsLoading(true);
                const [storesRes, usersRes] = await Promise.all([
                    fetch('http://localhost:5000/api/admin/stores'),
                    fetch('http://localhost:5000/api/admin/users')
                ]);

                if (storesRes.ok) {
                    const storesData = await storesRes.json();
                    setStores(storesData);
                }

                if (usersRes.ok) {
                    const usersData = await usersRes.json();
                    setUsers(usersData);
                }
            } catch (error) {
                console.error("Error fetching data:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleCreateStore = async () => {
        try {
            console.log("Creating store with:", { name: newStoreName, ownerId: selectedOwnerId });

            if (!newStoreName || !selectedOwnerId) {
                alert("Please fill in both Store Name and Owner");
                return;
            }

            const res = await fetch('http://localhost:5000/api/admin/stores', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: newStoreName, ownerId: selectedOwnerId })
            });

            console.log("Response status:", res.status);

            if (res.ok) {
                const newStore = await res.json();
                console.log("Store created:", newStore);
                setStores([...stores, newStore]);
                setIsOpen(false);
                setNewStoreName('');
                setSelectedOwnerId('');
            } else {
                const text = await res.text();
                console.error("Failed to create store (raw):", text);
                try {
                    const errorData = JSON.parse(text);
                    alert(`Failed to create store: ${errorData.message}`);
                } catch (e) {
                    alert(`Failed to create store: ${text}`);
                }
            }
        } catch (error) {
            console.error("Error submitting create store:", error);
            alert("An error occurred. Check console for details.");
        }
    };

    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <h2 className="text-3xl font-bold tracking-tight">Stores (Pseudo-Admins)</h2>
                <div className="flex items-center space-x-2">
                    <Dialog open={isOpen} onOpenChange={setIsOpen}>
                        <DialogTrigger asChild>
                            <Button>
                                <Plus className="mr-2 h-4 w-4" /> Create Store
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Create New Store</DialogTitle>
                                <DialogDescription>
                                    Create a store and assign a Pseudo-Admin to manage it.
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="name" className="text-right">
                                        Store Name
                                    </Label>
                                    <Input
                                        id="name"
                                        value={newStoreName}
                                        onChange={(e) => setNewStoreName(e.target.value)}
                                        className="col-span-3"
                                    />
                                </div>
                                <div className="grid grid-cols-4 items-center gap-4">
                                    <Label htmlFor="owner" className="text-right">
                                        Owner
                                    </Label>
                                    <div className="col-span-3">
                                        <select
                                            className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                                            value={selectedOwnerId}
                                            onChange={(e) => setSelectedOwnerId(e.target.value)}
                                        >
                                            <option value="">Select a User</option>
                                            {users.map(user => (
                                                <option key={user.id} value={user.id}>
                                                    {user.name} ({user.email}) - {user.role}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <DialogFooter>
                                <Button onClick={handleCreateStore}>Create Store</Button>
                            </DialogFooter>
                        </DialogContent>
                    </Dialog>
                </div>
            </div>

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Store Name</TableHead>
                            <TableHead>Slug</TableHead>
                            <TableHead>Owner ID</TableHead>
                            <TableHead>Created At</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            <TableRow>
                                <TableCell colSpan={4} className="text-center">Loading...</TableCell>
                            </TableRow>
                        ) : stores.map((store) => (
                            <TableRow key={store.id}>
                                <TableCell className="font-medium">{store.name}</TableCell>
                                <TableCell>{store.slug}</TableCell>
                                <TableCell>{store.ownerId}</TableCell>
                                <TableCell>{new Date(store.createdAt).toLocaleDateString()}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </div>
        </div>
    );
}
