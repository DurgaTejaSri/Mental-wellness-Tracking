const bcrypt = require("bcrypt");
const userModel = require("../models/userModel");

// ================= GET PROFILE =================
const getProfile = (req, res) => {
    const userId = req.user.userId;

    userModel.getUserProfile(userId, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "User Not Found"
            });
        }

        // Don't send email
        // const { email, ...userData } = results[0];
        return res.status(200).json({
    success: true,
    data: results[0]
});
        return res.status(200).json({
            success: true,
            data: userData
        });

    });
};

// ================= UPDATE PROFILE =================
const updateProfile = (req, res) => {

    const userId = req.user.userId;

    const {
        name,
        email,
        age,
        dob,
        gender
    } = req.body;

    let photo = null;

    // If user selected an image
    if (req.file) {
        photo = "uploads/" + req.file.filename;
    }

    userModel.updateProfile(
        userId,
        name,
        email,
        age,
        dob,
        gender,
        photo,
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });
            }

            return res.status(200).json({
                success: true,
                message: "Profile updated successfully"
            });

        }
    );
};

module.exports = {
    getProfile,
    updateProfile
};