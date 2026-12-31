const db = require("../config/db");

exports.getSummary = (user_id) => {
    return new Promise((resolve, reject) => {
        db.query(
            `SELECT
                COUNT(*) AS total_triggers,
                AVG(intensity) AS average_intensity,
                MAX(intensity) AS highest_intensity,
                MIN(intensity) AS lowest_intensity
             FROM triggers
             WHERE user_id = ?`,
            [user_id],
            (err, results) => {
                if (err) return reject(err);
                resolve(results[0]);
            }
        );
    });
};

exports.getMostCommonMood = (user_id) => {
    return new Promise((resolve, reject) => {
        db.query(
            `SELECT
                mood,
                COUNT(*) AS total
             FROM triggers
             WHERE user_id = ?
             GROUP BY mood
             ORDER BY total DESC
             LIMIT 1`,
            [user_id],
            (err, results) => {
                if (err) return reject(err);
                resolve(results[0]);
            }
        );
    });
};

exports.getMostCommonTrigger = (user_id) => {
    return new Promise((resolve, reject) => {
        db.query(
            `SELECT
                trigger_type,
                COUNT(*) AS total
             FROM triggers
             WHERE user_id = ?
             GROUP BY trigger_type
             ORDER BY total DESC
             LIMIT 1`,
            [user_id],
            (err, results) => {
                if (err) return reject(err);
                resolve(results[0]);
            }
        );
    });
};