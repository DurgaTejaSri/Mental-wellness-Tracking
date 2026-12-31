const db = require("../config/db");

// ==========================================
// Save Assessment
// ==========================================

const saveAssessment = (
    userId,
    assessmentType,
    score,
    severity,
    callback
) => {

    const sql = `
        INSERT INTO assessments
        (
            user_id,
            assessment_type,
            score,
            severity
        )
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [userId, assessmentType, score, severity],
        (err, result) => {

            if (err) {
                console.log("MySQL Error:", err);
                return callback(err);
            }

            callback(null, result);
        }
    );

};


// ==========================================
// Get Assessment History
// ==========================================

const getAssessmentHistory = (userId, callback) => {

    const sql = `
        SELECT
            assessment_id,
            assessment_type,
            score,
            severity,
            created_at
        FROM assessments
        WHERE user_id = ?
        ORDER BY created_at DESC
    `;

    db.query(sql, [userId], (err, result) => {

        if (err) {
            console.log("MySQL Error:", err);
            return callback(err);
        }

        callback(null, result);

    });

};


// ==========================================
// Get Latest Questionnaire
// ==========================================

const getLatestQuestionnaire = (userId, callback) => {

    const sql = `
        SELECT
            assessment_type,
            score,
            severity,
            created_at
        FROM assessments
        WHERE user_id = ?
        AND assessment_type='Questionnaire'
        ORDER BY created_at DESC
        LIMIT 1
    `;

    db.query(sql, [userId], (err, result) => {

        if (err) {
            console.log("MySQL Error:", err);
            return callback(err);
        }

        callback(null, result);

    });

};


// ==========================================
// Get Latest Assessment
// ==========================================

const getLatestAssessment = (userId, callback) => {

    const sql = `
        SELECT
            assessment_id,
            assessment_type,
            score,
            severity,
            created_at
        FROM assessments
        WHERE user_id = ?
        ORDER BY created_at DESC
        LIMIT 1
    `;

    db.query(sql, [userId], (err, result) => {

        if (err) {
            console.log("MySQL Error:", err);
            return callback(err);
        }

        callback(null, result);

    });

};


// ==========================================
// Assessment Analytics
// ==========================================

const getAssessmentAnalytics = (userId, callback) => {

    const sql = `
        SELECT
            COUNT(*) AS totalAssessments,
            ROUND(AVG(score),1) AS averageScore,
            MAX(score) AS highestScore,
            MIN(score) AS lowestScore
        FROM assessments
        WHERE user_id = ?
    `;

    db.query(sql, [userId], (err, result) => {

        if (err) {
            console.log("MySQL Error:", err);
            return callback(err);
        }

        callback(null, result);

    });

};


// ==========================================
// Weekly Assessment Trend
// ==========================================

const getWeeklyAssessmentTrend = (userId, callback) => {

    const sql = `
        SELECT
            DATE(created_at) AS date,
            score
        FROM assessments
        WHERE user_id = ?
        AND created_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
        ORDER BY created_at
    `;

    db.query(sql, [userId], callback);

};


// ==========================================
// Monthly Assessment Trend
// ==========================================

const getMonthlyAssessmentTrend = (userId, callback) => {

    const sql = `
        SELECT
            DATE(created_at) AS date,
            score
        FROM assessments
        WHERE user_id = ?
        AND created_at >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
        ORDER BY created_at
    `;

    db.query(sql, [userId], callback);

};


module.exports = {
    saveAssessment,
    getAssessmentHistory,
    getLatestQuestionnaire,
    getLatestAssessment,
    getAssessmentAnalytics,
    getWeeklyAssessmentTrend,
    getMonthlyAssessmentTrend
};