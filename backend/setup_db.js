const mysql = require('mysql2/promise');
const dotenv = require('dotenv');

dotenv.config();

async function initializeDatabase() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST || 'localhost',
            user: process.env.DB_USER || 'root',
            password: process.env.DB_PASSWORD || '',
        });

        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'cosmetics_db'}\`;`);
        console.log(`Database "${process.env.DB_NAME || 'cosmetics_db'}" created or already exists.`);

        await connection.end();
    } catch (error) {
        if (error.code === 'ECONNREFUSED') {
            console.error('Error: Could not connect to MySQL. Please make sure XAMPP (MySQL) is running!');
        } else {
            console.error('Database initialization failed:', error);
        }
        process.exit(1);
    }
}

initializeDatabase();
