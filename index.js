import express from 'express';
import {connectDB} from './src/config/db-config.js';
import dotenv from 'dotenv';

import userRoutes from './src/modules/auth/routes.js';
import servicesRoutes from './src/modules/packages/routes.js';
import usherRoutes from './src/modules/ushers/routes.js';
import bookingRoutes from './src/modules/bookings/routes.js';
dotenv.config();

const app = express();

app.use(express.json());

app.use('/api', userRoutes);
app.use('/api', servicesRoutes);
app.use('/api', usherRoutes);
app.use('/api', bookingRoutes);

app.listen(process.env.PORT, async() => {
    await connectDB();
    console.log('Server is running')
});