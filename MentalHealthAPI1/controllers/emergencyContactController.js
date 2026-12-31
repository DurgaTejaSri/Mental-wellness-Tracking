const emergencyContactModel = require("../models/emergencyContactModel");

exports.addContact = async (req, res) => {
    try {
        const user_id = req.user.userId;

        const {
            contact_name,
            relationship,
            phone_number
        } = req.body;

        await emergencyContactModel.addContact(
            user_id,
            contact_name,
            relationship,
            phone_number
        );

        res.status(201).json({
            success: true,
            message: "Emergency contact added successfully."
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
exports.getAllContacts = async (req, res) => {
    try {
        const user_id = req.user.userId;

        const contacts = await emergencyContactModel.getAllContacts(user_id);

        res.status(200).json({
            success: true,
            total: contacts.length,
            contacts
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
exports.updateContact = async (req, res) => {
    try {
        const user_id = req.user.userId;
        const { contact_id } = req.params;
        const { contact_name, relationship, phone_number } = req.body;

        await emergencyContactModel.updateContact(
            contact_id,
            user_id,
            contact_name,
            relationship,
            phone_number
        );

        res.status(200).json({
            success: true,
            message: "Emergency contact updated successfully."
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
exports.deleteContact = async (req, res) => {
    try {
        const user_id = req.user.userId;
        const { contact_id } = req.params;

        await emergencyContactModel.deleteContact(contact_id, user_id);

        res.status(200).json({
            success: true,
            message: "Emergency contact deleted successfully."
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};