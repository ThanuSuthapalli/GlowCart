const Sequelize = require('sequelize');
const dotenv = require('dotenv');

dotenv.config();

const sequelize = new Sequelize(
    process.env.DB_NAME || 'cosmetics_db',
    process.env.DB_USER || 'root',
    process.env.DB_PASSWORD || '', // Default XAMPP password is empty
    {
        host: process.env.DB_HOST || 'localhost',
        dialect: 'mysql',
        logging: false, // Set to console.log to see SQL queries
    }
);

module.exports = sequelize;
