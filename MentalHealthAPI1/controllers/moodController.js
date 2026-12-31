const moodModel = require("../models/moodModel");

// ================= ADD MOOD =================
const addMood = (req, res) => {

    const userId = req.user.userId;

    const {
        mood,
        intensity,
        energy,
        sleep_hours,
        mood_trigger,
        notes
    } = req.body;

    if (!mood || !intensity || !energy) {
        return res.status(400).json({
            success: false,
            message: "Mood, Intensity and Energy are required"
        });
    }

    moodModel.addMood(
        userId,
        mood,
        intensity,
        energy,
        sleep_hours,
        mood_trigger,
        notes,
        (err, result) => {

            if (err) {
                console.error(err);

                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });
            }

            return res.status(201).json({
                success: true,
                message: "Mood saved successfully"
            });

        }
    );

};

// ================= GET MOOD HISTORY =================
const getMoodHistory = (req, res) => {

    const userId = req.user.userId;

    moodModel.getMoodHistory(userId, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        return res.status(200).json({
            success: true,
            total: results.length,
            data: results
        });

    });

};

// ================= UPDATE MOOD =================
const updateMood = (req, res) => {

    const moodId = req.params.id;
    const userId = req.user.userId;

    const {
        mood,
        intensity,
        energy,
        sleep_hours,
        mood_trigger,
        notes
    } = req.body;

    if (!mood || !intensity || !energy) {
        return res.status(400).json({
            success: false,
            message: "Mood, Intensity and Energy are required"
        });
    }

    moodModel.updateMood(
        moodId,
        userId,
        mood,
        intensity,
        energy,
        sleep_hours,
        mood_trigger,
        notes,
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Mood not found"
                });
            }

            return res.status(200).json({
                success: true,
                message: "Mood updated successfully"
            });

        }
    );
};

// ================= DISABLE MOOD =================
const disableMood = (req, res) => {

    const moodId = req.params.id;
    const userId = req.user.userId;

    moodModel.disableMood(moodId, userId, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Mood not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Mood disabled successfully"
        });

    });

};

// ================= RESTORE MOOD =================
const restoreMood = (req, res) => {

    const moodId = req.params.id;
    const userId = req.user.userId;

    moodModel.restoreMood(moodId, userId, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Mood not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Mood restored successfully"
        });

    });

};

module.exports = {
    addMood,
    getMoodHistory,
    updateMood,
    disableMood,
    restoreMood
};