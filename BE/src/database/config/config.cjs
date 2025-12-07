require('dotenv').config();

module.exports = {
    // Cấu hình môi trường Development
    development: {
        username: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        database: process.env.DB_NAME,
        host: process.env.DB_HOST,
        port: process.env.DB_PORT,
        dialect: 'postgres'
    },
    // Cấu hình môi trường Production
    production: {

        dialect: 'postgres'
    }
};