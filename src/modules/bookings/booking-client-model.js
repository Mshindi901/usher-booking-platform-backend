import { sequelize } from "../../config/db-config.js";
import { DataTypes } from "sequelize";

const Client = sequelize.define('clients', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    phone: {
        type: DataTypes.STRING,
        unique: true,
        allowNull: false
    },
}, {timestamps: true});

export default Client;