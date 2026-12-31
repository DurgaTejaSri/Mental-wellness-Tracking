const db = require("../config/db");

// ================= CREATE USER =================
    const createUser = (
    userId,
    name,
    email,
    password,
    callback ) => {
    const sql = `
        INSERT INTO users (user_id, name, email, password)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [userId, name, email, password], (err, result) => {

        if (err) {
            console.error("Error creating user:", err);

            // Duplicate Email
            if (err.code === "ER_DUP_ENTRY") {
                return callback(
                    {
                        message: "Email already registered",
                        code: 409
                    },
                    null
                );
            }

            return callback(err, null);
        }

        callback(null, result);

    });

};

// ================= FIND USER BY EMAIL =================
const findUserByEmail = (email, callback) => {

    const sql = `
        SELECT *
        FROM users
        WHERE email = ?
        LIMIT 1
    `;

    db.query(sql, [email], (err, results) => {

        if (err) {
            console.error("Error finding user:", err);
            return callback(err, null);
        }

        callback(null, results);

    });

};

// ================= GET USER PROFILE =================
const getUserProfile = (userId, callback) => {

    const sql = `
        SELECT
            id,
            user_id,
            name,
            email,
            age,
            dob,
            gender,
            photo
        FROM users
        WHERE user_id = ?
        LIMIT 1
    `;

    db.query(sql, [userId], (err, results) => {

        if (err) {
            console.error("Error fetching profile:", err);
            return callback(err, null);
        }

        callback(null, results);

    });

};
// ================= UPDATE PROFILE =================
const updateProfile = (
    userId,
    name,
    email,
    age,
    dob,
    gender,
    photo,
    callback
) => {

    let sql;
    let values;

    if (photo) {
        sql = `
            UPDATE users
            SET
                name = ?,
                email = ?,
                age = ?,
                dob = ?,
                gender = ?,
                photo = ?
            WHERE user_id = ?
        `;

        values = [
            name,
            email,
            age,
            dob,
            gender,
            photo,
            userId
        ];
    } else {
        sql = `
            UPDATE users
            SET
                name = ?,
                email = ?,
                age = ?,
                dob = ?,
                gender = ?
            WHERE user_id = ?
        `;

        values = [
            name,
            email,
            age,
            dob,
            gender,
            userId
        ];
    }

    db.query(sql, values, (err, result) => {

        if (err) {
            console.error("Error updating profile:", err);
            return callback(err, null);
        }

        callback(null, result);

    });

};
// ================= CHANGE PASSWORD =================
const changePassword = (userId, newPassword, callback) => {

    const sql = `
        UPDATE users
        SET password = ?
        WHERE user_id = ?
    `;

    db.query(sql, [newPassword, userId], (err, result) => {

        if (err) {
            console.error("Error changing password:", err);
            return callback(err, null);
        }

        callback(null, result);

    });

};

// ================= EXPORT =================
module.exports = {
    createUser,
    findUserByEmail,
    getUserProfile,
    updateProfile,
    changePassword
};