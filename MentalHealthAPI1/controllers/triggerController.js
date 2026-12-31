const triggerModel = require("../models/triggerModel");

exports.addTrigger = async (req, res) => {
    try {
        const { trigger_type, description, mood, intensity } = req.body;
        const user_id = req.user?.userId;

        // Debug Logs
        console.log("========== ADD TRIGGER ==========");
        console.log("req.user:", req.user);
        console.log("req.body:", req.body);
        console.log("user_id:", user_id);
        console.log("trigger_type:", trigger_type);
        console.log("description:", description);
        console.log("mood:", mood);
        console.log("intensity:", intensity);
        console.log("=================================");

        if (!user_id) {
            return res.status(401).json({
                success: false,
                message: "Invalid token: user_id missing"
            });
        }

        if (!trigger_type || !description || !mood || intensity === undefined) {
            return res.status(400).json({
                success: false,
                message: "trigger_type, description, mood, and intensity are required"
            });
        }

        await triggerModel.addTrigger(
            user_id,
            trigger_type,
            description,
            mood,
            intensity
        );

        res.status(201).json({
            success: true,
            message: "Trigger logged successfully"
        });

    } catch (err) {
        console.error("ADD TRIGGER ERROR:", err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

exports.getTriggers = async (req, res) => {
    try {
        const user_id = req.user?.userId;

        if (!user_id) {
            return res.status(401).json({
                success: false,
                message: "Invalid token: user_id missing"
            });
        }

        const triggers = await triggerModel.getTriggers(user_id);

        res.json({
            success: true,
            total: triggers.length,
            triggers
        });

    } catch (err) {
        console.error("GET TRIGGERS ERROR:", err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

exports.updateTrigger = async (req, res) => {
    try {
        const { trigger_type, description, mood, intensity } = req.body;
        const user_id = req.user?.userId;

        if (!user_id) {
            return res.status(401).json({
                success: false,
                message: "Invalid token: user_id missing"
            });
        }

        const result = await triggerModel.updateTrigger(
            req.params.id,
            user_id,
            trigger_type,
            description,
            mood,
            intensity
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Trigger not found"
            });
        }

        res.json({
            success: true,
            message: "Trigger updated successfully"
        });

    } catch (err) {
        console.error("UPDATE TRIGGER ERROR:", err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// ================= DISABLE TRIGGER (SOFT DELETE) =================
exports.deleteTrigger = async (req, res) => {
    try {

        const user_id = req.user?.userId;

        if (!user_id) {
            return res.status(401).json({
                success: false,
                message: "Invalid token: user_id missing"
            });
        }

        const result = await triggerModel.deleteTrigger(
            req.params.id,
            user_id
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Trigger not found or already disabled"
            });
        }

        res.status(200).json({
            success: true,
            message: "Trigger disabled successfully"
        });

    } catch (err) {

        console.error("DISABLE TRIGGER ERROR:", err);

        res.status(500).json({
            success: false,
            message: err.message
        });

    }
};