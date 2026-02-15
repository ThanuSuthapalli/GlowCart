const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('User', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    role: {
        type: DataTypes.ENUM('customer', 'admin', 'store_admin'),
        defaultValue: 'customer',
    },
    isAdmin: { // Super Admin
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    isStoreAdmin: { // Pseudo Admin
        type: DataTypes.BOOLEAN,
        defaultValue: false,
    },
    storeId: { // Link to Store for Pseudo Admin
        type: DataTypes.INTEGER,
        allowNull: true,
    }
}, {
    timestamps: true,
});

module.exports = User;
