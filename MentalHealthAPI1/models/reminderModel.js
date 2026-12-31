const db = require("../config/db");

// ==========================================
// Add Reminder
// ==========================================

exports.addReminder = (user_id, title, reminder_date, reminder_time) => {
    return new Promise((resolve, reject) => {

        db.query(
            `INSERT INTO reminders
            (user_id, title, reminder_date, reminder_time)
            VALUES (?, ?, ?, ?)`,
            [user_id, title, reminder_date, reminder_time],
            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }
        );

    });
};


// ==========================================
// Get All Reminders
// ==========================================

exports.getAllReminders = (user_id) => {
    return new Promise((resolve, reject) => {

        db.query(
            `SELECT *
             FROM reminders
             WHERE user_id = ?
             AND is_deleted = 0
             ORDER BY reminder_date ASC, reminder_time ASC`,
            [user_id],
            (err, results) => {

                if (err) return reject(err);

                resolve(results);

            }
        );

    });
};


// ==========================================
// Update Reminder
// ==========================================

exports.updateReminder = (
    reminder_id,
    user_id,
    title,
    reminder_date,
    reminder_time,
    status
) => {

    return new Promise((resolve, reject) => {

        db.query(
            `UPDATE reminders
             SET
                title = ?,
                reminder_date = ?,
                reminder_time = ?,
                status = ?
             WHERE reminder_id = ?
             AND user_id = ?
             AND is_deleted = 0`,
            [
                title,
                reminder_date,
                reminder_time,
                status,
                reminder_id,
                user_id
            ],
            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }
        );

    });

};


// ==========================================
// Soft Delete Reminder
// ==========================================

exports.deleteReminder = (reminder_id, user_id) => {

    return new Promise((resolve, reject) => {

        db.query(
            `UPDATE reminders
             SET is_deleted = 1
             WHERE reminder_id = ?
             AND user_id = ?`,
            [reminder_id, user_id],
            (err, result) => {

                if (err) return reject(err);

                resolve(result);

            }
        );

    });

};


// ==========================================
// Latest Upcoming Reminder
// ==========================================

exports.getUpcomingReminder = (user_id, callback) => {

    const sql = `
        SELECT
            reminder_id,
            title,
            reminder_date,
            reminder_time,
            status
        FROM reminders
        WHERE user_id = ?
        AND is_deleted = 0
        AND status = 'Pending'
        ORDER BY reminder_date ASC, reminder_time ASC
        LIMIT 1
    `;

    db.query(sql, [user_id], callback);

};


// ==========================================
// Next 5 Upcoming Reminders
// ==========================================

exports.getUpcomingReminders = (user_id, callback) => {

    const sql = `
        SELECT
            reminder_id,
            title,
            reminder_date,
            reminder_time,
            status
        FROM reminders
        WHERE user_id = ?
        AND is_deleted = 0
        AND status = 'Pending'
        ORDER BY reminder_date ASC, reminder_time ASC
        LIMIT 5
    `;

    db.query(sql, [user_id], callback);

};


// ==========================================
// Reminder Statistics
// ==========================================

exports.getReminderStatistics = (user_id, callback) => {

    const sql = `
        SELECT
            COUNT(*) AS totalReminders,

            SUM(
                CASE
                    WHEN status='Pending'
                    THEN 1
                    ELSE 0
                END
            ) AS pendingReminders,

            SUM(
                CASE
                    WHEN status='Completed'
                    THEN 1
                    ELSE 0
                END
            ) AS completedReminders

        FROM reminders

        WHERE user_id = ?
        AND is_deleted = 0
    `;

    db.query(sql, [user_id], callback);

};


// ==========================================
// Reminder Analytics
// ==========================================

exports.getReminderAnalytics = (user_id, callback) => {

    const sql = `
        SELECT
            reminder_date,
            COUNT(*) AS reminders
        FROM reminders
        WHERE user_id = ?
        AND is_deleted = 0
        GROUP BY reminder_date
        ORDER BY reminder_date
    `;

    db.query(sql, [user_id], callback);

};