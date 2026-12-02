import Booking from "./booking-model.js";
import booked_usher from "./booking-usher-model.js";
import Client from "./booking-client-model.js";

const queryValue = (req, key) => req.query[key] ?? req.query.q?.[key];
const includeClient = {model: Client, as: 'client', attributes: ['name', 'phone']};

export const new_booking = async(req, res) => {
    try {
        const {client_name, phone, event_name, package_id, event_date, start_time, end_time, venue, expected_guests, expected_guest, ushers_required, special_requirements, quoted_amount} = req.body;
        const guest_count = expected_guests ?? expected_guest;
        if(!client_name || !phone || !event_name || !event_date || !package_id || !start_time || !end_time || !venue || !guest_count || !ushers_required || quoted_amount == null){
            return res.status(400).json({success: false, message: 'Missing Info'});
        };
        //save client info
        const [new_client] = await Client.findOrCreate({
            where: {phone},
            defaults: {name: client_name, phone}
        });
        if(!new_client){
            return res.status(500).json({success: false, message: 'Failed to add client'});
        };
        const new_bookings = await Booking.create({
            client_id: new_client.id,
            package_id: package_id,
            event_name,
            event_date,
            start_time,
            end_time,
            venue,
            expected_guests: guest_count,
            ushers_required,
            special_requirements: special_requirements || null,
            quoted_amount
        });
        if(!new_bookings){
            return res.status(500).json({success: false, message: 'Failed to add booking to Database'});
        };
        return res.status(201).json({success: true, message: 'Booking added'});
    } catch (error) {
        console.error(`Error with adding a new booking record ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const admin_notes = async(req, res) => {
    try {
        const {notes, booking_id: body_booking_id} = req.body;
        const booking_id = req.params.booking_id ?? body_booking_id;
        if(!booking_id || notes === undefined || notes === null){
            return res.status(400).json({success: false, message: 'Missing Info'});
        };
        const booking = await Booking.findByPk(booking_id);
        if(!booking){
            return res.status(404).json({success: false, message: 'Invalid ID'});
        };
        const updated_booking = await booking.update({admin_notes: notes});
        if(!updated_booking){
            return res.status(500).json({success: false, message: 'Failed to add admin notes to booking'});
        };
        return res.status(200).json({success: true, message: 'Admin notes added'});
    } catch (error) {
        console.error(`Error with adding admin notes to a booking record ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_client_by_phone = async(req, res) => {
    try {
        const phone = req.query.phone ?? req.body.phone;
        if(!phone){
            return res.status(400).json({success: false, message: 'Provide phone number'});
        };
        const client = await Client.findOne({where:{phone: phone}});
        if(!client){
            return res.status(404).json({success: false, message: 'Phone Invalid'});
        };
        return res.status(200).json({success: true, message: 'Fetched Client', data: client});
    } catch (error) {
        console.error(`Error with getting client by phone ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_client_bookings = async(req, res) => {
    try {
        const client_id = queryValue(req, 'client_id');
        if(!client_id){
            return res.status(400).json({success: false, message: 'Provide Client ID'});
        };
        const bookings = await Booking.findAll({where: {client_id: client_id}, include: [includeClient]});
        if(!bookings || bookings.length === 0){
            return res.status(404).json({success: false, message: 'No Bookings'});
        };
        return res.status(200).json({success: true, message: 'Fetched Bookings', data:bookings});
    } catch (error) {
        console.error(`Error with getting all the client bookings ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_booking_by_packages = async (req, res) => {
    try {
        const id = queryValue(req, 'package_id') ?? queryValue(req, 'id');
        if(!id){
            return res.status(400).json({success: false, message: 'provide package id'});
        };
        const bookings = await Booking.findAll({where: {package_id: id}, include: [includeClient]});
        if(!bookings || bookings.length === 0){
            return res.status(404).json({success: false, message: 'No bookings'});
        };
        return res.status(200).json({success: true, message: 'Fetched bookings', data: bookings});
    } catch (error) {
        console.error(`Error with getting booking by package ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_booking_by_status = async(req, res) => {
    try {
        const status = queryValue(req, 'status');
        if(!status){
            return res.status(400).json({success: false, message: 'Provide Status'});
        };
        const bookings = await Booking.findAll({where: {status: status}, include: [includeClient]});
        if(!bookings || bookings.length === 0){
            return res.status(404).json({success: false, message: 'No bookings Fetched'});
        };
        return res.status(200).json({success: true, message: 'Bookings Fetched', data: bookings});
    } catch (error) {
        console.error(`Error getting booking by status ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_booking_by_date = async(req, res) => {
    try {
        const date = queryValue(req, 'date');
        if(!date){
            return res.status(400).json({success: false, message: 'Provide Date'});
        };
        const bookings = await Booking.findAll({where: {event_date: date}, include: [includeClient]});
        if(!bookings || bookings.length === 0){
            return res.status(404).json({success: false, message: 'No bookings Fetched'});
        };
        return res.status(200).json({success: true, message: 'Bookings Fetched', data: bookings});
    } catch(error){
        console.error(`Error with getting bookings by date ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const assign_ushers_for_booking = async(req, res) => {
    try {
        const {booking_id, usher_id} = req.params;
        if(!booking_id || !usher_id){
            return res.status(400).json({success: false, message: 'Missing Info'});
        };
        const booking = await Booking.findByPk(booking_id);
        if(!booking){
            return res.status(404).json({success: false, message: 'Invalid Booking ID'});
        };
        const existing_assignment = await booked_usher.findOne({where: {booking_id, usher_id}});
        if(existing_assignment){
            return res.status(409).json({success: false, message: 'Usher is already assigned to this booking'});
        };
        const ushers = await booked_usher.findAll({where: {booking_id: booking.id}});
        if(ushers.length >= booking.ushers_required){
            return res.status(400).json({success: false, message: 'Booking has Enough ushers'});
        };
        const assign_usher = await booked_usher.create({booking_id: booking_id, usher_id: usher_id});
        if(!assign_usher){
            return res.status(500).json({success: false, message: 'Failed to assign usher'});
        };
        return res.status(200).json({success: true, message: 'Usher Assigned'});
    } catch (error) {
        console.error(`Error with assigning ushers for a booking ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const toggle_booking_status = async (req, res) => {
    try {
        const {status, quoted_amount} = req.body;
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Missing Info'});
        };
        const updates = {};
        if(status !== undefined){
            const allowed_statuses = ['pending', 'under_review', 'quoted', 'confirmed', 'cancelled', 'rejected', 'completed'];
            if(!allowed_statuses.includes(status)){
                return res.status(400).json({success: false, message: 'Invalid booking status'});
            };
            updates.status = status;
        };
        if(quoted_amount !== undefined){
            const amount = Number(quoted_amount);
            if((typeof quoted_amount !== 'number' && typeof quoted_amount !== 'string') || String(quoted_amount).trim() === '' || !Number.isFinite(amount) || amount < 0){
                return res.status(400).json({success: false, message: 'Quoted amount must be a non-negative number'});
            };
            updates.quoted_amount = amount;
        };
        if(Object.keys(updates).length === 0){
            return res.status(400).json({success: false, message: 'Provide a status or quoted amount to update'});
        };
        const booking = await Booking.findByPk(id);
        if(!booking){
            return res.status(404).json({success: false, message: "Invalid Booking ID"});
        };
        const updated_booking = await booking.update(updates);
        if(!updated_booking){
            return res.status(500).json({success: false, message: 'Failed to update booking'});
        };
        return res.status(200).json({success: true, message: "Booking updated"});
    } catch (error) {
        console.error(`Error with toggling a booking status ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_booking_ushers = async (req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Missing Info'});
        };
        const ushers = await booked_usher.findAll({where: {booking_id: id}});
        if(!ushers || ushers.length === 0){
            return res.status(404).json({success: false, message: "No ushers Fetched"});
        };
        return res.status(200).json({success: true, message: "Ushers Fetched", data: ushers});
    } catch (error) {
        console.error(`Error with getting ushers of a booking ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_ushers_booking = async(req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: "Missing Info"});
        };
        const bookings = await booked_usher.findAll({where: {usher_id: id}});
        if(!bookings || bookings.length === 0){
            return res.status(404).json({success: false, message: "No bookings Fetched"});
        };
        let bookings_info = []
        for (const booking of bookings){
            const info = await Booking.findByPk(booking.booking_id);
            if(!info){
                throw new Error('A booking Id is Invalid');
                break
            };
            bookings_info.push(info);
        };
        if(bookings_info.length === 0){
            return res.status(404).json({success: false, message: "No booking info Fetched"});
        };
        return res.status(200).json({success: true, message: "Fetched ushers booking info", data: bookings_info});
    } catch (error) {
        console.error(`Error with getting usher bookings ${error}`);
        return res.status(500).json({success: false, message: "Internal Server Error"});
    }
};