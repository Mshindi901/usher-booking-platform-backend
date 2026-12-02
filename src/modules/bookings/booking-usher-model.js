import { sequelize } from "../../config/db-config.js";
import { DataTypes } from "sequelize";


const booked_usher = sequelize.define('booked_ushers', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false
    },
    booking_id: {
        type: DataTypes.UUID,
        references: {
            model: 'bookings',
            key: 'id'
        },
        allowNull: false
    },
    usher_id: {
        type: DataTypes.UUID,
        references: {
            model: 'ushers',
            key: 'id'
        },
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('upcoming', 'completed'),
        defaultValue: 'upcoming',
        allowNull: false
    }
}, {timestamps: true});

export default booked_usher;
