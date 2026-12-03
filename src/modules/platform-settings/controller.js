import Platform from "./model.js";

export const new_platform_settings = async (req, res) => {
    try {
        const {
            banner_text, 
            hero_section,
            about_us, 
            primary_color, 
            secondary_color, 
            accent_colors, 
            button_color, 
            nav_bar_color, 
            headline_text_size, 
            primary_text_size
        } = req.body;
        if(!banner_text || !hero_section || !primary_color || !secondary_color || !accent_colors || !about_us){
            return res.status(400).json({success: false, message: 'Missing Important Info'});
        };
        const settings = await Platform.findAll();
        if(settings.length > 1){
            return res.status(400).json({success: false, message: 'Platform settings set already'});
        };
        const setting = await Platform.create({
            banner_text,
            hero_section,
            about_us,
            primary_color,
            secondary_color,
            accent_colors,
            button_color: button_color || null,
            nav_bar_color: nav_bar_color || null,
            headline_text_size: headline_text_size || null,
            primary_text_size: primary_text_size || null
        });
        if(!setting){
            return res.status(500).json({success: false, message: "Failed to save settings"});
        };
        return res.status(201).json({success: true, message: "Settings Created"});
    } catch (error) {
        console.error(`Error with creating new platform settings ${error}`);
        return res.status(500).json({success: false, message: 'Internal Server Error'});
    }
};

export const update_platform_settings = async (req, res) => {
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: "Attach ID"});
        };
        const {
            banner_text, 
            hero_section,
            about_us, 
            primary_color, 
            secondary_color, 
            accent_colors, 
            button_color, 
            nav_bar_color, 
            headline_text_size, 
            primary_text_size
        } = req.body;
        const setting = await Platform.findByPk(id);
        if(!setting){
            return res.status(404).json({success: false, message: "Invalid ID"});
        };
        if(setting.status == 'inactive' || 'maintenance'){
            return res.status(400).json({success: false, message: "Cannot Update now"});
        };
        const updated_setting = await setting.update({
            banner_text, 
            hero_section,
            about_us, 
            primary_color, 
            secondary_color, 
            accent_colors, 
            button_color, 
            nav_bar_color, 
            headline_text_size, 
            primary_text_size
        });
        if(!updated_setting){
            return res.status(500).json({success: false, message: "Failed to update setting"});
        };
        return res.status(200).json({success: true, message: "Updated Setting"});
    } catch (error) {
        console.error(`Error with updating a platform setting ${error}`);
        return res.status(500).json({success: false, message: "Internal Server Error"});
    }
};

export const get_platform_settings = async (req, res) => {
    try {
        const setting = await Platform.findAll();
        if(!setting || setting.length === 0 || setting.length > 1){
            return res.status(404).json({success: false, message: "Failed to fetch"});
        };
        return res.status(200).json({success: true, message: "Settings Fetched", data: setting});
    } catch (error) {
        console.error(`Error with getting the platform settings ${error}`);
        return res.status(500).json({success: false, message: "Internal Server Error"});
    }
};

export const toggle_status = async (req, res) => {
    try {
        const {role} = req.user.role;
        if(role != 'admin'){
            return res.status(401).json({success: false, message: "Unauthorized"});
        };
        const {id} = req.params;
        if(!id){
            return res.status(400).json({success: false, message: 'Attach ID'});
        };
        const {status} = req.body;
        if(!status){
            return res.status(400).json({success: false, message: 'Provide status'});
        }
        const setting = await Platform.findByPk(id);
        if(!setting){
            return res.status(404).json({success: false, message: "Invalid ID"});
        };
        const updated_setting = await setting.update({status: status});
        if(!updated_setting){
            return res.status(500).json({success: false, message: "Failed to toggle status"});
        };
        return res.status(200).json({success: true, message: "Toggled status"});
    } catch (error) {
        console.error(`Error with toggle setting status ${error}`);
        return res.status(500).json({success: false, message: "Internal Server Error"});
    }
};