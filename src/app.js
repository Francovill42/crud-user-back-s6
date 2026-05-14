import express from 'express';

import '.config/env.js';

import connectDB from '.config/db.js';

import userRouter from './routes/user.routes.js';
import { connect } from 'mongoose';



const app = express();

app.use(express.json());

connectDB();

app.use(userRouter)

app.listen(process.env.PORT, () => {
    console.log(`Servidor funcionando ${process.env.PORT}`)
})
