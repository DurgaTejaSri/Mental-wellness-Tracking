const db = require("../config/db");

exports.addContact = (user_id, contact_name, relationship, phone_number) => {
    return new Promise((resolve, reject) => {
        db.query(
            `INSERT INTO emergency_contacts
            (user_id, contact_name, relationship, phone_number)
            VALUES (?, ?, ?, ?)`,
            [user_id, contact_name, relationship, phone_number],
            (err, result) => {
                if (err) return reject(err);
                resolve(result);
            }
        );
    });
};
exports.getAllContacts = (user_id) => {
    return new Promise((resolve, reject) => {
        db.query(
            `SELECT *
             FROM emergency_contacts
             WHERE user_id = ? AND is_deleted = 0
             ORDER BY created_at DESC`,
            [user_id],
            (err, results) => {
                if (err) return reject(err);
                resolve(results);
            }
        );
    });
};
exports.updateContact = (contact_id, user_id, contact_name, relationship, phone_number) => {
    return new Promise((resolve, reject) => {
        db.query(
            `UPDATE emergency_contacts
             SET contact_name = ?,
                 relationship = ?,
                 phone_number = ?
             WHERE contact_id = ? AND user_id = ? AND is_deleted = 0`,
            [contact_name, relationship, phone_number, contact_id, user_id],
            (err, result) => {
                if (err) return reject(err);
                resolve(result);
            }
        );
    });
};
exports.deleteContact = (contact_id, user_id) => {
    return new Promise((resolve, reject) => {
        db.query(
            `UPDATE emergency_contacts
             SET is_deleted = 1
             WHERE contact_id = ? AND user_id = ?`,
            [contact_id, user_id],
            (err, result) => {
                if (err) return reject(err);
                resolve(result);
            }
        );
    });
};