const { Order, User, Product, OrderItem, Store } = require('../models');
const { Sequelize } = require('sequelize');

// @desc    Get store dashboard stats
// @route   GET /api/store-admin/stats/:storeId
const getStoreStats = async (req, res) => {
    try {
        const { storeId } = req.params;

        const totalRevenue = await Order.sum('totalAmount', {
            where: { storeId, status: 'delivered' }
        }) || 0;

        const totalOrders = await Order.count({
            where: { storeId }
        });

        const totalProducts = await Product.count({
            where: { storeId }
        });

        // Count users registered for this store
        const registeredCount = await User.count({
            where: { storeId, role: 'customer' }
        });

        // Count users who ordered but might not be "registered" with this specific storeId
        // This is a bit more complex, for now let's just combine or fetch the count of the list logic
        const customers = await User.findAll({
            include: [{
                model: Order,
                where: { storeId },
                required: false
            }],
            where: {
                [Sequelize.Op.or]: [
                    { storeId: storeId, role: 'customer' },
                    { '$Orders.storeId$': storeId }
                ]
            },
            distinct: true,
            col: 'id'
        });

        const uniqueCustomers = customers.length;

        res.json({
            totalRevenue,
            totalOrders,
            totalProducts,
            uniqueCustomers
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get customers who have ordered from this store
// @route   GET /api/store-admin/customers/:storeId
const getStoreCustomers = async (req, res) => {
    try {
        const { storeId } = req.params;

        // 1. Get users registered for this store
        const registeredUsers = await User.findAll({
            where: {
                storeId: storeId,
                role: 'customer'
            },
            attributes: ['id', 'name', 'email', 'createdAt']
        });

        // 2. Get users who have ordered from this store
        const orders = await Order.findAll({
            where: { storeId },
            include: [{
                model: User,
                attributes: ['id', 'name', 'email', 'createdAt']
            }],
            group: ['userId']
        });

        const orderingUsers = orders.map(order => order.User).filter(u => u !== null);

        // Merge and de-duplicate
        const allCustomersMap = new Map();
        registeredUsers.forEach(u => allCustomersMap.set(u.id, u));
        orderingUsers.forEach(u => allCustomersMap.set(u.id, u));

        res.json(Array.from(allCustomersMap.values()));
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Get orders for this store
// @route   GET /api/store-admin/orders/:storeId
const getStoreOrders = async (req, res) => {
    try {
        const { storeId } = req.params;
        const orders = await Order.findAll({
            where: { storeId },
            include: [{
                model: User,
                attributes: ['name', 'email']
            }],
            order: [['createdAt', 'DESC']]
        });
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    getStoreStats,
    getStoreCustomers,
    getStoreOrders
};
