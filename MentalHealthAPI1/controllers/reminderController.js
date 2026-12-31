const reminderModel = require("../models/reminderModel");

exports.addReminder = async (req, res) => {
    try {
        const user_id = req.user.userId;
        const { title, reminder_date, reminder_time } = req.body;

        await reminderModel.addReminder(
            user_id,
            title,
            reminder_date,
            reminder_time
        );

        res.status(201).json({
            success: true,
            message: "Reminder added successfully."
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
exports.getAllReminders = async (req, res) => {
    try {
        const user_id = req.user.userId;

        const reminders = await reminderModel.getAllReminders(user_id);

        res.status(200).json({
            success: true,
            total: reminders.length,
            reminders
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
exports.updateReminder = async (req, res) => {
    try {
        const user_id = req.user.userId;
        const { reminder_id } = req.params;
        const { title, reminder_date, reminder_time, status } = req.body;

        await reminderModel.updateReminder(
            reminder_id,
            user_id,
            title,
            reminder_date,
            reminder_time,
            status
        );

        res.status(200).json({
            success: true,
            message: "Reminder updated successfully."
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
exports.deleteReminder = async (req, res) => {
    try {
        const user_id = req.user.userId;
        const { reminder_id } = req.params;

        await reminderModel.deleteReminder(reminder_id, user_id);

        res.status(200).json({
            success: true,
            message: "Reminder deleted successfully."
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};