import 'dotenv/config';
import express from "express";
import { connectDB } from "./src/connect.js";

const app = express();
const port = process.env.PORT;

// app.get('/', (req, res) => {
//     try {
//         return res.status(200).send('Hello World from BE!');
//     } catch (error) {
//         console.log(error)
//     }
// })

// Kết nối 
connectDB(app);

app.listen(port, () => {
    console.log(`Server is running on port ${port}!`);
});