const db = require("../config/db");

// ================= ADD TRIGGER =================
const addTrigger = (
    user_id,
    trigger_type,
    description,
    mood,
    intensity
) => {
    return new Promise((resolve, reject) => {
        const sql = `
            INSERT INTO triggers
            (user_id, trigger_type, description, mood, intensity)
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [user_id, trigger_type, description, mood, intensity],
            (err, result) => {
                if (err) return reject(err);
                resolve(result);
            }
        );
    });
};

// ================= GET ACTIVE TRIGGERS =================
const getTriggers = (user_id) => {
    return new Promise((resolve, reject) => {
        const sql = `
            SELECT *
            FROM triggers
            WHERE user_id = ?
            AND status = 'Active'
            ORDER BY created_at DESC
        `;

        db.query(sql, [user_id], (err, rows) => {
            if (err) return reject(err);
            resolve(rows);
        });
    });
};

// ================= UPDATE TRIGGER =================
const updateTrigger = (
    trigger_id,
    user_id,
    trigger_type,
    description,
    mood,
    intensity
) => {
    return new Promise((resolve, reject) => {
        const sql = `
            UPDATE triggers
            SET
                trigger_type = ?,
                description = ?,
                mood = ?,
                intensity = ?
            WHERE trigger_id = ?
            AND user_id = ?
            AND status = 'Active'
        `;

        db.query(
            sql,
            [
                trigger_type,
                description,
                mood,
                intensity,
                trigger_id,
                user_id
            ],
            (err, result) => {
                if (err) return reject(err);
                resolve(result);
            }
        );
    });
};

// ================= DISABLE TRIGGER (SOFT DELETE) =================
const deleteTrigger = (trigger_id, user_id) => {
    return new Promise((resolve, reject) => {
        const sql = `
            UPDATE triggers
            SET status = 'Disabled'
            WHERE trigger_id = ?
            AND user_id = ?
            AND status = 'Active'
        `;

        db.query(sql, [trigger_id, user_id], (err, result) => {
            if (err) return reject(err);
            resolve(result);
        });
    });
};

module.exports = {
    addTrigger,
    getTriggers,
    updateTrigger,
    deleteTrigger
};