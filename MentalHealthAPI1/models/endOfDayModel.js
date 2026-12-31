const db = require("../config/db");

// Save End of Day Check-in
const saveCheckin = (
    userId,
    activityDate,
    overallMood,
    difficultMoment,
    strongestTrigger,
    responseTaken,
    helped,
    tomorrowGoal,
    callback
) => {

    const sql = `
        INSERT INTO end_of_day_checkins
        (
            user_id,
            activity_date,
            overall_mood,
            difficult_moment,
            strongest_trigger,
            response_taken,
            helped,
            tomorrow_goal
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            userId,
            activityDate,
            overallMood,
            difficultMoment,
            strongestTrigger,
            responseTaken,
            helped,
            tomorrowGoal
        ],
        (err, result) => {
            if (err) return callback(err);
            callback(null, result);
        }
    );
};

// Get Latest Check-in
const getLatestCheckin = (userId, callback) => {

    const sql = `
        SELECT *
        FROM end_of_day_checkins
        WHERE user_id = ?
        ORDER BY activity_date DESC
        LIMIT 1
    `;

    db.query(sql, [userId], (err, result) => {
        if (err) return callback(err);
        callback(null, result);
    });

};

// Get Check-in History
const getCheckinHistory = (userId, callback) => {

    const sql = `
        SELECT *
        FROM end_of_day_checkins
        WHERE user_id = ?
        ORDER BY activity_date DESC
    `;

    db.query(sql, [userId], (err, result) => {
        if (err) return callback(err);
        callback(null, result);
    });

};

module.exports = {
    saveCheckin,
    getLatestCheckin,
    getCheckinHistory
};