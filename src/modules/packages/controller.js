import Package from "./model.js";
import Booking from "../bookings/booking-model.js";

export const new_package = async(req, res) => {
    try {
        const {name, description, base_price} = req.body;
        if(!name || !description || !base_price){
            return res.status(400).json({success: false, message: 'Missing Fields'});
        };
        const service = await Package.create({name, description, base_price});
        if(!service){
            return res.status(500).json({success: false, message: 'Failed to add new package'});
        };
        return res.status(201).json({success: true, message: 'Package Added'});
    } catch (error) {
        console.error(`Error with adding a new package ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_all_packages = async(req, res) => {
    try {
        const all_packages = await Package.findAll();
        if(!all_packages || all_packages.length === 0){
            return res.status(404).json({success: false, message: 'No Packages Fetched'});
        };
        return res.status(200).json({success: true, message: 'Packages Fetched', data: all_packages});
    } catch (error) {
        console.error(`Error fetching all the service packages ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_package_by_activity = async(req, res) => {
    try {
        const status = req.query.status ?? req.query.q?.status;
        if(status !== 'true' && status !== 'false'){
            return res.status(400).json({success: false, message: 'Missing Status'});
        };
        const all_packages = await Package.findAll({where:{is_active: status === 'true'}});
        if(!all_packages || all_packages.length === 0){
            return res.status(404).json({success: false, message: 'No Packages Fetched'});
        };
        return res.status(200).json({success: true, message: 'Packages Fetched', data: all_packages});
    } catch (error) {
        console.error(`Error with fetching packages by status ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_package_by_id = async(req, res) => {
    try {
        const {id}  = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Missing Record id'});
        };
        const service = await Package.findByPk(id);
        if(!service){
            return res.status(404).json({success: false, message: 'No Package Found'});
        };
        return res.status(200).json({success: true, message: 'Package Fetched', data: service});
    } catch (error) {
        console.error(`Error with getting the package by ID ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const toggle_package_activity = async(req, res) => {
    try {
        const {id}  = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Missing Record id'});
        };
        const service = await Package.findByPk(id);
        if(!service){
            return res.status(404).json({success: false, message: 'No Package Found'});
        };
        const updated_package = await service.update({is_active: !service.is_active});
        if(!updated_package){
            return res.status(500).json({success: false, message: 'Failed to update Package Status'});
        };
        return res.status(200).json({success: true, message: 'Package Status Updated'});
    } catch (error) {
        console.error(`Error with updating package status ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const update_package = async(req, res) => {
    try {
        const {id}  = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Missing Record id'});
        };
        const {name, description, base_price} = req.body;
        const service = await Package.findByPk(id);
        if(!service){
            return res.status(404).json({success: false, message: 'No Package Found'});
        };
        const updated_package = await service.update({name, description, base_price});
        if(!updated_package){
            return res.status(500).json({success: false, message: 'Failed to update package record'});
        };
        return res.status(200).json({success: true, message: 'Package Updated'});
    } catch (error) {
        console.error(`Error with updating package info ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const delete_package = async(req, res) => {
    try {
        const {id}  = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Missing Record id'});
        };
        const service = await Package.findByPk(id);
        if(!service){
            return res.status(404).json({success: false, message: 'No Package Found'});
        };
        const bookings_using_package = await Booking.count({where: {package_id: id}});
        if(bookings_using_package > 0){
            return res.status(409).json({success: false, message: 'This package is used by existing bookings and cannot be deleted'});
        };
        await service.destroy();
        return res.status(200).json({success: true, message: 'Package Deleted'});
    } catch (error) {
        console.error(`Error with deleting package record ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};