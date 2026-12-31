const generateUserId = require("../utils/generateUserId");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

// ================= REGISTER =================
const register = async (req, res) => {
    try {

       const {
    name,
    email,
    password
    } = req.body;

    // Check if all fields are provided
    if (!name || !email || !password) {
    return res.status(400).json({
        message: "Please fill all fields"
    });
    }
        // Check if user already exists
        userModel.findUserByEmail(email, async (err, results) => {

            try {

                if (err) {
                    console.error("DB error checking existing user:", err);
                    return res.status(500).json({
                        message: "Registration failed"
                    });
                }

                if (results.length > 0) {
                    return res.status(409).json({
                        message: "User already exists"
                    });
                }

                // Encrypt password
                const hashedPassword = await bcrypt.hash(password, 10);

                // Generate unique user ID
                const userId = generateUserId();

                // Save user
                userModel.createUser(
                    userId,
                    name,
                    email,
                    hashedPassword,
                    (err, result) => {

                        if (err) {
                            console.error("Error creating user:", err);
                            return res.status(500).json({
                                message: "Registration failed"
                            });
                        }

                        return res.status(201).json({
                            success: true,
                            message: "User registered successfully",
                            userId: userId
                        });

                    }
                );

            } catch (innerError) {

                console.error("Register error:", innerError);

                return res.status(500).json({
                    message: "Server Error"
                });

            }

        });

    } catch (error) {

        console.error("Register error:", error);

        return res.status(500).json({
            message: "Server Error"
        });

    }
};

// ================= LOGIN =================
const login = (req, res) => {
    const { email, password } = req.body;

    console.log("========== LOGIN REQUEST ==========");
    console.log("Request Body:", req.body);

    if (!email || !password) {
        return res.status(400).json({
            message: "Email and Password are required"
        });
    }

    userModel.findUserByEmail(email, async (err, results) => {
        try {
            console.log("DB Error:", err);
            console.log("DB Results:", results);

            if (err) {
                console.error("DB error during login:", err);
                return res.status(500).json({
                    message: "Database Error"
                });
            }

            if (!results || results.length === 0) {
                console.log("User not found");
                return res.status(404).json({
                    message: "User not found"
                });
            }

            const user = results[0];

            console.log("User Object:", user);
            console.log("Stored Password:", user.password);
            console.log("JWT Secret Exists:", !!process.env.JWT_SECRET);

            const isMatch = await bcrypt.compare(password, user.password);

            console.log("Password Match:", isMatch);

            if (!isMatch) {
                return res.status(401).json({
                    message: "Invalid Password"
                });
            }

            const token = jwt.sign(
                {
                    id: user.id,
                    userId: user.user_id,
                    name: user.name
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: process.env.JWT_EXPIRES_IN || "1h"
                }
            );

            console.log("Token Generated Successfully");

            return res.status(200).json({
                success: true,
                message: "Login Successful",
                token,
                user: {
                    id: user.id,
                    userId: user.user_id,
                    name: user.name
                }
            });

        } catch (error) {
            console.error("========== LOGIN ERROR ==========");
            console.error(error);
            console.error(error.stack);

            return res.status(500).json({
                success: false,
                message: "Server Error",
                error: error.message
            });
        }
    });
};

module.exports = {
    register,
    login
};