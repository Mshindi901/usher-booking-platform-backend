import Usher from "./models.js";
import User from "../auth/model.js";

export const get_current_usher = async(req, res) => {
    try {
        const usher = await Usher.findOne({where: {user_id: req.user.id}});
        if(!usher){
            return res.status(404).json({success: false, message: 'No usher record found'});
        };
        return res.status(200).json({success: true, message: 'Usher Fetched', data: usher});
    } catch (error) {
        console.error(`Error with getting current usher ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const toggle_usher_activity = async(req, res) => {
    try {
        const {id} = req.params;
        const usher = await Usher.findByPk(id);
        if(!usher){
            return res.status(404).json({success: false, message: 'No usher record found'});
        };
        await usher.update({is_active: !usher.is_active});
        return res.status(200).json({success: true, message: 'Usher activity updated', data: usher});
    } catch (error) {
        console.error(`Error with updating usher activity ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_all_ushers = async(req, res) => {
    try {
        const all_ushers = await Usher.findAll();
        if(!all_ushers || all_ushers.length === 0){
            return res.status(404).json({success: false, message: 'No Ushers Fetched'});
        };
        const ushers = await Promise.all(all_ushers.map(async (usher) => {
            const user = await User.findByPk(usher.user_id, {attributes: ['id', 'first_name', 'last_name', 'email', 'phone']});
            return {...usher.toJSON(), user: user?.toJSON() ?? null};
        }));
        return res.status(200).json({success: true, message: 'Ushers Fetched', data: ushers})
    } catch (error) {
        console.error(`Error with getting all the ushers ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const get_ushers_by_active = async(req, res) => {
    try {
        const active = req.query.active ?? req.query.q?.active;
        if(active !== 'true' && active !== 'false'){
            return res.status(400).json({success: false, message: 'Provide active status'});
        };
        const all_ushers = await Usher.findAll({where: {is_active: active === 'true'}});
        if(!all_ushers || all_ushers.length === 0){
            return res.status(404).json({success: false, message: 'no ushers fetched'});
        };
        const ushers = await Promise.all(all_ushers.map(async (usher) => {
            const user = await User.findByPk(usher.user_id, {attributes: ['id', 'first_name', 'last_name', 'email', 'phone']});
            return {...usher.toJSON(), user: user?.toJSON() ?? null};
        }));
        return res.status(200).json({success: true, message: 'Ushers Fetched', data: ushers});
    } catch (error) {
        console.error(`Error with getting ushers by active ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const delete_usher = async(req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Provide Record id'});
        };
        const usher = await Usher.findByPk(id);
        if(!usher){
            return res.status(404).json({success: false, message: 'No ushers Fetched'});
        };
        await usher.destroy();
        return res.status(200).json({success: true, message: 'record deleted'});
    } catch (error) {
        console.error(`Error with deleting usher record ${error}`);
        return res.status(500).json({success: false, message:'Internal Server Error'});
    }
};