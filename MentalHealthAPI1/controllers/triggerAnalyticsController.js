const triggerAnalyticsModel = require("../models/triggerAnalyticsModel");

// ================= SUMMARY ANALYTICS =================
exports.getSummary = async (req, res) => {
    try {
        console.log("req.user =", req.user);

        const user_id = req.user.userId;   // Change to user_id if your JWT uses user_id

        const summary = await triggerAnalyticsModel.getSummary(user_id);

        res.status(200).json({
            success: true,
            analytics: summary
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// ================= TRIGGER TYPE ANALYTICS =================
exports.getTriggerTypeAnalytics = async (req, res) => {
    try {
        const user_id = req.user.userId;

        const data = await triggerAnalyticsModel.getTriggerTypeAnalytics(user_id);

        res.status(200).json({
            success: true,
            analytics: data
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// ================= MOOD ANALYTICS =================
exports.getMoodAnalytics = async (req, res) => {
    try {
        const user_id = req.user.userId;

        const data = await triggerAnalyticsModel.getMoodAnalytics(user_id);

        res.status(200).json({
            success: true,
            analytics: data
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};

// ================= MONTHLY ANALYTICS =================
exports.getMonthlyAnalytics = async (req, res) => {
    try {
        const user_id = req.user.userId;

        const data = await triggerAnalyticsModel.getMonthlyAnalytics(user_id);

        res.status(200).json({
            success: true,
            analytics: data
        });

    } catch (err) {
        console.error(err);

        res.status(500).json({
            success: false,
            message: err.message
        });
    }
};