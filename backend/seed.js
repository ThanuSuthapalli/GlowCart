const { User, Store, Product, Order, OrderItem } = require('./models');
const sequelize = require('./config/database');
const bcrypt = require('bcryptjs');

const seed = async () => {
    try {
        await sequelize.sync({ force: true }); // Careful: this drops tables
        console.log('Database synced');

        // 1. Create Super Admin
        const superAdmin = await User.create({
            name: 'Super Admin',
            email: 'admin@glowcart.com',
            password: await bcrypt.hash('admin123', 10),
            role: 'admin',
            isAdmin: true
        });

        // 2. Create Pseudo Admin (Store Admin)
        const storeAdmin = await User.create({
            name: 'Glow Admin',
            email: 'pseudo@glowcart.com',
            password: await bcrypt.hash('pseudo123', 10),
            role: 'store_admin',
            isStoreAdmin: true
        });

        // 3. Create Store
        const glowcart = await Store.create({
            name: 'GlowCart Cosmetics',
            slug: 'glowcart',
            ownerId: storeAdmin.id
        });

        // Link storeAdmin to store
        storeAdmin.storeId = glowcart.id;
        await storeAdmin.save();

        // 4. Create some products
        const products = await Product.bulkCreate([
            { title: 'Velvet Matte Lipstick', price: 28, category: 'makeup', stock: 50, storeId: glowcart.id },
            { title: 'Hydrating Face Serum', price: 45, category: 'skincare', stock: 35, storeId: glowcart.id },
            { title: 'Luminous Highlighter', price: 32, category: 'makeup', stock: 42, storeId: glowcart.id }
        ]);

        // 5. Create some Customers
        const customer1 = await User.create({
            name: 'Sarah Miller',
            email: 'sarah@example.com',
            password: await bcrypt.hash('customer123', 10),
            role: 'customer'
        });

        const customer2 = await User.create({
            name: 'John Doe',
            email: 'john@example.com',
            password: await bcrypt.hash('customer123', 10),
            role: 'customer'
        });

        // 6. Create some Orders
        const order1 = await Order.create({
            userId: customer1.id,
            storeId: glowcart.id,
            totalAmount: 73,
            status: 'delivered',
            paymentStatus: 'paid'
        });

        await OrderItem.bulkCreate([
            { orderId: order1.id, productId: products[0].id, quantity: 1, price: 28 },
            { orderId: order1.id, productId: products[1].id, quantity: 1, price: 45 }
        ]);

        const order2 = await Order.create({
            userId: customer2.id,
            storeId: glowcart.id,
            totalAmount: 32,
            status: 'pending',
            paymentStatus: 'paid'
        });

        await OrderItem.create({
            orderId: order2.id, productId: products[2].id, quantity: 1, price: 32
        });

        console.log('Seed data created successfully!');
        process.exit();
    } catch (error) {
        console.error('Seed Error:', error);
        process.exit(1);
    }
};

seed();
