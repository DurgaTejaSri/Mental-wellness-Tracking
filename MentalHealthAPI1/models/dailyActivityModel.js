const db = require("../config/db");

// ==========================================
// Submit Daily Activity
// ==========================================
exports.submitDailyActivity = (
    userId,
    activityDate,
    answers,
    overallScore,
    callback
) => {

    const query = `
        INSERT INTO daily_activities
        (
            user_id,
            activity_date,
            answers,
            overall_score
        )
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        query,
        [
            userId,
            activityDate,
            JSON.stringify(answers),
            overallScore
        ],
        callback
    );

};


// ==========================================
// Get All Daily Activities
// ==========================================
exports.getDailyActivities = (userId, callback) => {

    const query = `
        SELECT
            activity_id,
            activity_date,
            answers,
            overall_score,
            created_at
        FROM daily_activities
        WHERE user_id = ?
        ORDER BY activity_date DESC
    `;

    db.query(query, [userId], callback);

};


// ==========================================
// Get Latest Daily Activity
// ==========================================
exports.getLatestDailyActivity = (userId, callback) => {

    const query = `
        SELECT
            activity_id,
            activity_date,
            overall_score,
            created_at
        FROM daily_activities
        WHERE user_id = ?
        ORDER BY activity_date DESC
        LIMIT 1
    `;

    db.query(query, [userId], callback);

};


// ==========================================
// Daily Activity Analytics
// ==========================================
exports.getAnalytics = (userId, callback) => {

    const query = `
        SELECT
            COUNT(*) AS total_days,
            ROUND(AVG(overall_score),1) AS average_score,
            MAX(overall_score) AS highest_score,
            MIN(overall_score) AS lowest_score
        FROM daily_activities
        WHERE user_id = ?
    `;

    db.query(query, [userId], callback);

};


// ==========================================
// Weekly Activity Trend
// ==========================================
exports.getWeeklyActivityTrend = (userId, callback) => {

    const query = `
        SELECT
            DATE(activity_date) AS date,
            overall_score
        FROM daily_activities
        WHERE user_id = ?
        AND activity_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
        ORDER BY activity_date
    `;

    db.query(query, [userId], callback);

};


// ==========================================
// Monthly Activity Trend
// ==========================================
exports.getMonthlyActivityTrend = (userId, callback) => {

    const query = `
        SELECT
            DATE(activity_date) AS date,
            overall_score
        FROM daily_activities
        WHERE user_id = ?
        AND activity_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
        ORDER BY activity_date
    `;

    db.query(query, [userId], callback);

};