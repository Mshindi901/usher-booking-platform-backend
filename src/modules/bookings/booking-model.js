import { sequelize } from "../../config/db-config.js";
import { DataTypes } from "sequelize";
import Client from "./booking-client-model.js";

const Booking = sequelize.define('bookings',{
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
        allowNull: false
    },
    client_id: {
        type: DataTypes.UUID,
        references: {
            model: 'clients',
            key: 'id'
        },
        allowNull: false
    },
    package_id: {
        type: DataTypes.UUID,
        references: {
            model: 'packages',
            key: 'id'
        },
        allowNull: false
    },
    event_name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    event_date: {
        type: DataTypes.DATE,
        allowNull: false
    },
    start_time: {
        type: DataTypes.STRING,
        allowNull: false
    },
    end_time: {
        type: DataTypes.STRING,
        allowNull: false
    },
    venue: {
        type: DataTypes.STRING,
        allowNull: false
    },
    expected_guests: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    ushers_required: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    special_requirements: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    quoted_amount: {
        type:DataTypes.DECIMAL,
        allowNull: false,
    },
    status: {
        type: DataTypes.ENUM('pending', 'under_review', 'quoted', 'confirmed', 'cancelled', 'rejected', 'completed'),
        defaultValue: 'pending',
        allowNull: false
    },
    admin_notes: {
        type: DataTypes.TEXT,
        allowNull: true
    }
},{timestamps: true});

Booking.belongsTo(Client, {foreignKey: 'client_id', as: 'client'});

export default Booking;