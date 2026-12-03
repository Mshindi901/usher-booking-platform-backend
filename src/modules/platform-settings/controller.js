import Platform from "./model.js";

const requiredFields = [
    "banner_text",
    "hero_section",
    "about_us",
    "primary_color",
    "secondary_color",
    "accent_colors"
];
const optionalFields = [
    "button_color",
    "nav_bar_color",
    "headline_text_size",
    "primary_text_size"
];
const allowedStatuses = ["active", "inactive", "maintenance"];

const getSettingsInput = (body, partial = false) => {
    if (!body || typeof body !== "object" || Array.isArray(body)) return null;

    const values = {};
    for (const field of [...requiredFields, ...optionalFields]) {
        if (partial && !Object.prototype.hasOwnProperty.call(body, field)) continue;
        const value = body[field];
        if (optionalFields.includes(field) && (value === null || value === "")) {
            values[field] = null;
        } else if (typeof value !== "string" || !value.trim()) {
            return null;
        } else {
            values[field] = value.trim();
        }
    }

    return values;
};

export const new_platform_settings = async (req, res) => {
    try {
        const values = getSettingsInput(req.body);
        if (!values) {
            return res.status(400).json({ success: false, message: "Provide all required platform settings" });
        }

        if (await Platform.count() > 0) {
            return res.status(409).json({ success: false, message: "Platform settings already exist" });
        }

        const setting = await Platform.create(values);
        return res.status(201).json({ success: true, message: "Settings created", data: setting });
    } catch (error) {
        console.error(`Error with creating new platform settings ${error}`);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export const update_platform_settings = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ success: false, message: "Attach ID" });
        }

        const values = getSettingsInput(req.body, true);
        if (!values || Object.keys(values).length === 0) {
            return res.status(400).json({ success: false, message: "Provide valid platform settings to update" });
        }

        const setting = await Platform.findByPk(id);
        if (!setting) {
            return res.status(404).json({ success: false, message: "Invalid ID" });
        }

        await setting.update(values);
        return res.status(200).json({ success: true, message: "Settings updated", data: setting });
    } catch (error) {
        console.error(`Error with updating platform settings ${error}`);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export const get_platform_settings = async (_req, res) => {
    try {
        const setting = await Platform.findOne();
        if (!setting) {
            return res.status(404).json({ success: false, message: "Platform settings not found" });
        }

        return res.status(200).json({ success: true, message: "Settings fetched", data: [setting] });
    } catch (error) {
        console.error(`Error with getting the platform settings ${error}`);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};

export const toggle_status = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id) {
            return res.status(400).json({ success: false, message: "Attach ID" });
        }

        const { status } = req.body || {};
        if (!allowedStatuses.includes(status)) {
            return res.status(400).json({ success: false, message: "Provide a valid platform status" });
        }

        const setting = await Platform.findByPk(id);
        if (!setting) {
            return res.status(404).json({ success: false, message: "Invalid ID" });
        }

        await setting.update({ status });
        return res.status(200).json({ success: true, message: "Status updated", data: setting });
    } catch (error) {
        console.error(`Error with toggling platform setting status ${error}`);
        return res.status(500).json({ success: false, message: "Internal Server Error" });
    }
};
