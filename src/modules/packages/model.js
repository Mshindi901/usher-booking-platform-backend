import {sequelize} from '../../config/db-config.js';
import { DataTypes } from 'sequelize';

const Package = sequelize.define('packages', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    base_price: {
        type: DataTypes.DECIMAL(0, 9),
        allowNull: false
    },
    is_active: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        allowNull: false
    }
}, {timestamps: true});

export default Package;