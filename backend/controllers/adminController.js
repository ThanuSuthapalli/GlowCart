const Store = require('../models/Store');
const User = require('../models/User');
const Order = require('../models/Order');

// @desc    Get all stores (Super Admin)
// @route   GET /api/admin/stores
// @access  Private/Admin
const getStores = async (req, res) => {
    try {
        const stores = await Store.findAll();
        res.json(stores);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all users (for admin selection)
// @route   GET /api/admin/users
// @access  Private/Admin
const getUsers = async (req, res) => {
    try {
        const users = await User.findAll({
            attributes: ['id', 'name', 'email', 'role', 'isStoreAdmin', 'storeId', 'createdAt']
        });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get all orders (Super Admin)
// @route   GET /api/admin/orders
// @access  Private/Admin
const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.findAll({
            include: [
                { model: User, attributes: ['name', 'email'] },
                { model: Store, attributes: ['name'] }
            ],
            order: [['createdAt', 'DESC']]
        });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Toggle a user's admin role (Super Admin)
// @route   PUT /api/admin/users/:id/role
// @access  Private/Admin
const toggleAdminRole = async (req, res) => {
    try {
        const { id } = req.params;
        const { role, isStoreAdmin } = req.body;

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        user.role = role || user.role;
        if (typeof isStoreAdmin !== 'undefined') {
            user.isStoreAdmin = isStoreAdmin;
        }

        await user.save();
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Create a new store and assign a pseudo-admin
// @route   POST /api/admin/stores
// @access  Private/Admin
const createStore = async (req, res) => {
    console.log('Create Store Request Body:', req.body);
    try {
        const { name, ownerId } = req.body;

        if (!name || !ownerId) {
            return res.status(400).json({ message: 'Store name and owner ID are required' });
        }

        // Ensure owner exists
        const owner = await User.findByPk(ownerId);
        if (!owner) {
            console.log('Owner not found for ID:', ownerId);
            return res.status(404).json({ message: 'Owner user not found' });
        }

        // Promote user
        owner.isStoreAdmin = true;
        if (owner.role === 'customer') {
            owner.role = 'store_admin';
        }
        await owner.save();

        const slug = name.toLowerCase().replace(/ /g, '-');

        // Check if slug exists
        const existingStore = await Store.findOne({ where: { slug } });
        if (existingStore) {
            return res.status(400).json({ message: 'Store with this name already exists' });
        }

        const store = await Store.create({
            name,
            slug,
            ownerId
        });

        console.log('Store created:', store.toJSON());
        res.status(201).json(store);
    } catch (error) {
        console.error('Create Store Error:', error);
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getStores,
    getUsers,
    getAllOrders,
    toggleAdminRole,
    createStore
};
