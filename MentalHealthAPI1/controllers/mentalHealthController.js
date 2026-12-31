const { validationResult } = require("express-validator");
const mentalHealthModel = require("../models/mentalHealthModel");

// ================= ADD DETAILS =================
const addMentalHealthDetails = (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            errors: errors.array()
        });
    }
    const userId = req.user.userId;

    const {
        depression,
        angry,
        short_temper,
        sleep_problem,
        self_harm
    } = req.body;

    mentalHealthModel.addMentalHealthDetails(
        userId,
        depression,
        angry,
        short_temper,
        sleep_problem,
        self_harm,
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });
            }

            return res.status(201).json({
                success: true,
                message: "Mental health details added successfully"
            });

        }
    );

};

// ================= GET DETAILS =================
const getMentalHealthDetails = (req, res) => {

    const userId = req.user.userId;

    mentalHealthModel.getMentalHealthDetails(userId, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No details found"
            });
        }

        return res.status(200).json({
            success: true,
            data: results[0]
        });

    });

};

// ================= UPDATE DETAILS =================
const updateMentalHealthDetails = (req, res) => {

    const userId = req.user.userId;

    const {
        depression,
        angry,
        short_temper,
        sleep_problem,
        self_harm
    } = req.body;

    mentalHealthModel.updateMentalHealthDetails(
        userId,
        depression,
        angry,
        short_temper,
        sleep_problem,
        self_harm,
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });
            }

            return res.status(200).json({
                success: true,
                message: "Mental health details updated successfully"
            });

        }
    );

};

module.exports = {
    addMentalHealthDetails,
    getMentalHealthDetails,
    updateMentalHealthDetails
};