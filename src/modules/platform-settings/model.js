import {sequelize} from '../../config/db-config.js';
import { DataTypes } from 'sequelize';

const Platform = sequelize.define('platform_settings', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false
    },
    banner_text: {
        type: DataTypes.STRING,
        allowNull: false
    },
    hero_section: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    about_us:{
        type: DataTypes.TEXT,
        allowNull: false
    },
    primary_color: {
        type: DataTypes.STRING,
        allowNull: false
    },
    secondary_color: {
        type: DataTypes.STRING,
        allowNull: false
    },
    accent_colors: {
        type: DataTypes.STRING,
        allowNull: false
    },
    button_color: {
        type: DataTypes.STRING,
        allowNull: true
    },
    nav_bar_color: {
        type: DataTypes.STRING,
        allowNull: true
    },
    headline_text_size: {
        type: DataTypes.STRING,
        allowNull: true
    },
    primary_text_size: {
        type: DataTypes.STRING,
        allowNull: true
    },
    status: {
        type: DataTypes.ENUM('active', 'inactive', 'maintenance'),
        defaultValue: 'active',
        allowNull: false
    }
}, {timestamps: true});

export default Platform;