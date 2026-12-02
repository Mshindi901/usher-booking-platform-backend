import {Sequelize} from 'sequelize';

export const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: "./database/storage",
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