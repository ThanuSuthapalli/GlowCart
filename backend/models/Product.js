const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Product = sequelize.define('Product', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    description: {
        type: DataTypes.TEXT,
    },
    price: {
        type: DataTypes.FLOAT,
        allowNull: false
    },
    image: {
        type: DataTypes.STRING,
        allowNull: true
    },
    category: {
        type: DataTypes.STRING,
        allowNull: false
    },
    stock: {
        type: DataTypes.INTEGER,
        defaultValue: 0
    },
    rating: { // Keep existing 'rating' if you want compatibility
        type: DataTypes.FLOAT,
        defaultValue: 0
    },
    storeId: {
        type: DataTypes.INTEGER,
        allowNull: true // Allow null for now or false if every product must belong to a store
    }
}, {
    timestamps: true
});

module.exports = Product;
