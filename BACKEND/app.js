import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import cookieParser from 'cookie-parser';
dotenv.config(); 
const app = express();
app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true}));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

import userRegisterRoute from './ROUTES/userRegisterRoute.js';
import { pagination } from './CONTROLLER/paginationController.js';
app.use('/api/auth',userRegisterRoute);
app.use('/api/get',pagination);

export default app;
