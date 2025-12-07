import { Sequelize } from 'sequelize';

// Trích xuất thông tin kết nối
const DB_NAME = process.env.DB_NAME;
const DB_USER = process.env.DB_USER;
const DB_PASSWORD = process.env.DB_PASSWORD;
const DB_HOST = process.env.DB_HOST || 'localhost'; // Giá trị mặc định
const DB_PORT = process.env.DB_PORT || 5432;       // Cổng mặc định PostgreSQL

// B1: Khởi tạo đối tượng Sequelize
const sequelize = new Sequelize(
    DB_NAME, // database name
    DB_USER, // username
    DB_PASSWORD, // password
    
    // Cấu hình đối tượng (options object)
    {
        host: DB_HOST, 
        port: DB_PORT,
        dialect: 'postgres',
        logging: false, // Tùy chọn: Tắt logging SQL ra console
        pool: { // Tùy chọn: Cấu hình Connection Pool
            max: 5, 
            min: 0,
            acquire: 30000,
            idle: 10000
        }
    }
);

// B2: Kết nối app bên server.js
export const connectDB = async () => {
    try {
        await sequelize.authenticate();

        console.log('Kết nối với DB thành công!')
    } catch (error) {
        console.error('kết nối thất bại!', error.message)
    }
}