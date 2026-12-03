import express from 'express';
import {connectDB} from './src/config/db-config.js';
import dotenv from 'dotenv';

import userRoutes from './src/modules/auth/routes.js';
import servicesRoutes from './src/modules/packages/routes.js';
import usherRoutes from './src/modules/ushers/routes.js';
import bookingRoutes from './src/modules/bookings/routes.js';
import platformRoutes from './src/modules/platform-settings/routes.js';
dotenv.config();

const app = express();

app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(204);
    }
    next();
});

app.use(express.json());

app.use('/api', userRoutes);
app.use('/api', servicesRoutes);
app.use('/api', usherRoutes);
app.use('/api', bookingRoutes);
app.use('/api', platformRoutes);

app.listen(process.env.PORT, async() => {
    await connectDB();
    console.log('Server is running')
});