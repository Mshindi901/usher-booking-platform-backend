import User from "./model.js";
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
import Usher from "../ushers/models.js";
import booked_usher from "../bookings/booking-usher-model.js";
dotenv.config();

export const admin_sign_up = async(req, res) => {
    try {
        const {first_name, last_name, email, phone, password} = req.body;
        if(!first_name || !last_name || !email || !phone || !password){
            return res.status(400).json({success: false, message: 'Missing Info'});
        };
        const is_user = await User.findOne({where: {email: email}});
        if(is_user){
            return res.status(400).json({success: false, message: 'Email in use'});
        };
        const hashed_password = await bcrypt.hash(password, 12);
        const new_admin = await User.create({
            first_name,
            last_name,
            email,
            phone,
            password: hashed_password,
            role: 'admin'
        });
        if(!new_admin){
            return res.status(500).json({success: false, message: 'Failed to add admin record to Database'});
        };
        return res.status(201).json({success: true, message: 'Admin created'});
    } catch (error) {
        console.error(`Error with creating admin account ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const owner_sign_up = async(req, res) => {
    try {
        const {role} = req.user;
        if(!role || role!== "admin"){
            return res.status(403).json({success: false, message: 'Unauthorized'});
        };
        const {first_name, last_name, email, phone, password} = req.body;
        if(!first_name || !last_name || !email || !phone || !password){
            return res.status(400).json({success: false, message: 'Missing Info'});
        };
        const is_user = await User.findOne({where: {email: email}});
        if(is_user){
            return res.status(400).json({success: false, message: 'Email in use'});
        };
        const hashed_password = await bcrypt.hash(password, 12);
        const new_owner = await User.create({
            first_name,
            last_name,
            email,
            phone,
            password: hashed_password,
            role: 'owner'
        });
        if(!new_owner){
            return res.status(500).json({success: false, message: 'Failed to add owner record to Database'});
        };
        return res.status(201).json({success: true, message: 'Owner created'});
    } catch (error) {
        console.error(`Error with creating admin account ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const staff_sign_up = async(req, res) => {
    try {
        const {role} = req.user;
        if(!role || !["admin", "owner"].includes(role)){
            return res.status(403).json({success: false, message: 'Unauthorized'});
        };
        const {first_name, last_name, email, phone, password} = req.body;
        if(!first_name || !last_name || !email || !phone || !password){
            return res.status(400).json({success: false, message: 'Missing Info'});
        };
        const is_user = await User.findOne({where: {email: email}});
        if(is_user){
            return res.status(400).json({success: false, message: 'Email in use'});
        };
        const hashed_password = await bcrypt.hash(password, 12);
        const new_staff = await User.create({
            first_name,
            last_name,
            email,
            phone,
            password: hashed_password,
            role: 'staff'
        });
        if(!new_staff){
            return res.status(500).json({success: false, message: 'Failed to add staff record to Database'});
        };
        const new_usher = await Usher.create({user_id: new_staff.id});
        if(!new_usher){
            return res.status(500).json({success: false, message: 'Saved Staff account, Failed to record as usher'});
        };
        return res.status(201).json({success: true, message: 'Staff Account created and Usher Saved'});
    } catch (error) {
        console.error(`Error with creating admin account ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const sign_in = async(req, res) => {
    try {
        const {email, password} = req.body;
        if(!email || !password){
            return res.status(400).json({success: false, message: 'Missing Info'});
        };
        const is_user = await User.findOne({where:{email: email}});
        if(!is_user){
            return res.status(404).json({success: false, message: 'Email not in use'});
        };
        const is_password = await bcrypt.compare(password, is_user.password);
        if(!is_password){
            return res.status(400).json({success: false, message: 'Invalid Password'});
        };
        const token = jwt.sign({id: is_user.id, role: is_user.role, email: is_user.email}, process.env.JWT_SECRET, {expiresIn: '1h'});
        return res.status(200).json({success: true, message: 'User signed in', data: token});
    } catch (error) {
        console.log(`Error with user sign in ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_all_user_by_role = async(req, res) => {
    try {
        const role = req.query.role ?? req.query.q?.role;
        if(!role){
            return res.status(400).json({success: false, message: 'Provide role'});
        };
        const users = await User.findAll({where:{role:role}, attributes: {exclude: ['password']}});
        if(!users || users.length === 0){
            return res.status(404).json({success: false, message: 'No users Fetched'});
        };
        return res.status(200).json({success: true, message: 'Users Fetched', data: users});
    } catch (error) {
        console.error(`Error with getting users by role ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_all_users = async(req, res) => {
    try {
        const users = await User.findAll({attributes: {exclude: ['password']}});
        if(!users || users.length === 0){
            return res.status(404).json({success: false, message: 'No users Fetched'});
        };
        return res.status(200).json({success: true, message: 'Users Fetched', data: users});
    } catch (error) {
        console.error(`Error with getting all users ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_user_by_id = async(req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Attach Record id'});
        };
        const user = await User.findByPk(id, {attributes: {exclude: ['password']}});
        if(!user){
            return res.status(404).json({success: false, message: 'No user Found'});
        };
        return res.status(200).json({success: true, message: 'User Fetched', data: user});
    } catch (error) {
        console.error(`Error with getting user record by id ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const update_user = async(req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Attach Record id'});
        };
        const {first_name, last_name, email, phone, password} = req.body;
        const user = await User.findByPk(id);
        if(!user){
            return res.status(404).json({success: false, message: 'No user Found'});
        };
        const updates = Object.fromEntries(
            Object.entries({first_name, last_name, email, phone}).filter(([, value]) => value !== undefined)
        );
        if(password){
            updates.password = await bcrypt.hash(password, 12);
        };
        if(Object.keys(updates).length === 0){
            return res.status(400).json({success: false, message: 'Provide fields to update'});
        };
        const updated_record = await user.update(updates);
        if(!updated_record){
            return res.status(500).json({success: false, message: 'Failed to update user'});
        };
        return res.status(200).json({success: true, message: 'User updated'});
    } catch (error) {
        console.error(`Error with updating the user record ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const delete_user = async(req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Attach Record id'});
        };
        const user = await User.findByPk(id);
        if(!user){
            return res.status(404).json({success: false, message: 'No user Found'});
        };
        const usher = await Usher.findOne({where: {user_id: user.id}});
        if(usher){
            const assigned_bookings = await booked_usher.count({where: {usher_id: usher.id}});
            if(assigned_bookings > 0){
                return res.status(409).json({success: false, message: 'This user is assigned to bookings and cannot be deleted'});
            };
            await usher.destroy();
        };
        await user.destroy();
        return res.status(200).json({success: true, message: 'User Deleted'});
    } catch (error) {
        console.error(`Error with deleting the record ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};