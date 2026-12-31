const db = require("../config/db");

// ================= SUMMARY ANALYTICS =================
const getSummary = (user_id) => {
    return new Promise((resolve, reject) => {

        const sql = `
            SELECT
                COUNT(*) AS total_triggers,
                AVG(intensity) AS average_intensity,
                MAX(intensity) AS highest_intensity,
                MIN(intensity) AS lowest_intensity
            FROM triggers
            WHERE user_id = ?
        `;

        db.query(sql, [user_id], (err, rows) => {
            if (err) return reject(err);

            resolve(rows[0]);
        });

    });
};

// ================= TRIGGER TYPE ANALYTICS =================
const getTriggerTypeAnalytics = (user_id) => {
    return new Promise((resolve, reject) => {

        const sql = `
            SELECT
                trigger_type,
                COUNT(*) AS total
            FROM triggers
            WHERE user_id = ?
            GROUP BY trigger_type
        `;

        db.query(sql, [user_id], (err, rows) => {
            if (err) return reject(err);

            resolve(rows);
        });

    });
};

// ================= MOOD ANALYTICS =================
const getMoodAnalytics = (user_id) => {
    return new Promise((resolve, reject) => {

        const sql = `
            SELECT
                mood,
                COUNT(*) AS total
            FROM triggers
            WHERE user_id = ?
            GROUP BY mood
        `;

        db.query(sql, [user_id], (err, rows) => {
            if (err) return reject(err);

            resolve(rows);
        });

    });
};

// ================= MONTHLY ANALYTICS =================
const getMonthlyAnalytics = (user_id) => {
    return new Promise((resolve, reject) => {

        const sql = `
            SELECT
                MONTHNAME(created_at) AS month,
                COUNT(*) AS total
            FROM triggers
            WHERE user_id = ?
            GROUP BY YEAR(created_at), MONTH(created_at), MONTHNAME(created_at)
            ORDER BY YEAR(created_at), MONTH(created_at)
        `;

        db.query(sql, [user_id], (err, rows) => {
            if (err) return reject(err);

            resolve(rows);
        });

    });
};

module.exports = {
    getSummary,
    getTriggerTypeAnalytics,
    getMoodAnalytics,
    getMonthlyAnalytics
};