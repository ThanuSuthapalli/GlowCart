import { Product } from './mockData';

const API_URL = 'http://localhost:5000/api';

export const fetchProducts = async (storeId?: string): Promise<Product[]> => {
    try {
        const url = storeId ? `${API_URL}/products?storeId=${storeId}` : `${API_URL}/products`;
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error('Failed to fetch products');
        }
        const data = await response.json();

        // Map backend data to frontend Product interface
        return data.map((item: any) => ({
            id: item.id.toString(),
            name: item.title,
            price: item.price,
            originalPrice: item.price * 1.2, // Mock original price
            image: item.image || '/placeholder.svg?height=300&width=300',
            category: item.category,
            brand: 'Generic', // Mock brand
            rating: item.rating || 0,
            reviews: 0, // Mock reviews
            description: item.description,
            ingredients: [], // Mock ingredients
            usage: '', // Mock usage
            stock: item.stock,
            badge: item.stock < 5 ? 'Low Stock' : undefined
        }));
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
};

export const fetchProductById = async (id: string): Promise<Product | null> => {
    try {
        const response = await fetch(`${API_URL}/products/${id}`);
        if (!response.ok) {
            throw new Error('Failed to fetch product');
        }
        const item = await response.json();

        return {
            id: item.id.toString(),
            name: item.title,
            price: item.price,
            originalPrice: item.price * 1.2,
            image: item.image || '/placeholder.svg?height=300&width=300',
            category: item.category,
            brand: 'Generic',
            rating: item.rating || 0,
            reviews: 0,
            description: item.description,
            ingredients: [],
            usage: '',
            stock: item.stock,
            badge: item.stock < 5 ? 'Low Stock' : undefined
        };
    } catch (error) {
        console.error('Error fetching product:', error);
        return null;
    }
};

export const fetchStoreStats = async (storeId: string) => {
    try {
        const response = await fetch(`${API_URL}/store-admin/stats/${storeId}`);
        if (!response.ok) throw new Error('Failed to fetch store stats');
        return await response.json();
    } catch (error) {
        console.error('Error fetching store stats:', error);
        return null;
    }
};

export const fetchStoreCustomers = async (storeId: string) => {
    try {
        const response = await fetch(`${API_URL}/store-admin/customers/${storeId}`);
        if (!response.ok) throw new Error('Failed to fetch store customers');
        return await response.json();
    } catch (error) {
        console.error('Error fetching store customers:', error);
        return [];
    }
};

export const fetchStoreOrders = async (storeId: string) => {
    try {
        const response = await fetch(`${API_URL}/store-admin/orders/${storeId}`);
        if (!response.ok) throw new Error('Failed to fetch store orders');
        return await response.json();
    } catch (error) {
        console.error('Error fetching store orders:', error);
        return [];
    }
};

export const loginUser = async (email: string, password: string) => {
    try {
        const response = await fetch(`${API_URL}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Login failed');
        }

        const data = await response.json();
        return data;
    } catch (error: any) {
        console.error('Error logging in:', error);
        throw error;
    }
};

export const registerUser = async (userData: any) => {
    try {
        const response = await fetch(`${API_URL}/auth/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData),
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message || 'Registration failed');
        }

        const data = await response.json();
        return data;
    } catch (error: any) {
        console.error('Error registering:', error);
        throw error;
    }
};
