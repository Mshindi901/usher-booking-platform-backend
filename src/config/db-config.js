import {Sequelize} from 'sequelize';
import dotenv from 'dotenv';
dotenv.config();

export const sequelize = new Sequelize(process.env.DB_URL, {
    host: "localhost",
    dialect: 'postgres',
    logging: false
});

export const connectDB = async() => {
    try {
        await sequelize.authenticate();
        console.log('Database connected');
        await sequelize.sync({alter: true});
        console.log('Tables Synchronized');
    } catch (error) {
        console.error(`Error with connecting to database ${error}`);
        return null;
    }
};