const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const sequelize = require('./config/database');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes');
const { User, Store, Product, Order, OrderItem } = require('./models');

dotenv.config();

const app = express();

// Set up store routes (pseudo admin)
const storeAdminRoutes = require('./routes/storeAdminRoutes');

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/store-admin', storeAdminRoutes);

app.get('/', (req, res) => {
    res.send('API is running...');
});

// Database Connection
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('MySQL Database Connected...');

        // Sync models
        // Use { alter: true } to update tables if they exist without dropping data
        await sequelize.sync({ alter: true });
        console.log('Database Synced');

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
};

startServer();
