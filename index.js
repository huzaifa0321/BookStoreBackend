import express from 'express';
import dotenv from 'dotenv';
import connection from './db.js';
import router from './Routes/user.js';
import cors from 'cors';
const app = express();
app.use(express.json());
dotenv.config();
app.use(cors())
app.use('/book',router)
connection();
const port = process.env.PORT || 5000;

app.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});