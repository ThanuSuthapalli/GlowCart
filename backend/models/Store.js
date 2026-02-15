const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Store = sequelize.define('Store', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    slug: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
    },
    ownerId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        // references: { // Optional: Enforce FK constraint at DB level if desired
        //     model: 'Users',
        //     key: 'id',
        // }
    }
}, {
    timestamps: true,
});

module.exports = Store;
