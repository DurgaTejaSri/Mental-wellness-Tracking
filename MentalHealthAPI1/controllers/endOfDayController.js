const EndOfDay = require("../models/endOfDayModel");

// ================= SUBMIT END OF DAY CHECK-IN =================

const submitCheckin = (req, res) => {

    const userId = req.user.userId;

    const {
        overallMood,
        difficultMoment,
        strongestTrigger,
        responseTaken,
        helped,
        tomorrowGoal
    } = req.body;

    const activityDate = new Date().toISOString().split("T")[0];

    EndOfDay.saveCheckin(
        userId,
        activityDate,
        overallMood,
        difficultMoment,
        strongestTrigger,
        responseTaken,
        helped,
        tomorrowGoal,
        (err) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Failed to save end-of-day check-in",
                    error: err.message
                });
            }

            res.status(201).json({
                success: true,
                message: "End-of-day check-in saved successfully"
            });

        }
    );

};

// ================= GET LATEST CHECK-IN =================

const getLatestCheckin = (req, res) => {

    const userId = req.user.userId;

    EndOfDay.getLatestCheckin(userId, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to fetch latest check-in",
                error: err.message
            });
        }

        res.json({
            success: true,
            checkin: result.length > 0 ? result[0] : null
        });

    });

};

// ================= GET CHECK-IN HISTORY =================

const getCheckinHistory = (req, res) => {

    const userId = req.user.userId;

    EndOfDay.getCheckinHistory(userId, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to fetch check-in history",
                error: err.message
            });
        }

        res.json({
            success: true,
            history: result
        });

    });

};

module.exports = {
    submitCheckin,
    getLatestCheckin,
    getCheckinHistory
};