const db = require("../config/db");

const EmotionalAssessment = {};

// Create new assessment session
EmotionalAssessment.startAssessment = (userId, callback) => {

    const sql = `
        INSERT INTO emotional_assessment_sessions
        (user_id)
        VALUES (?)
    `;

    db.query(sql, [userId], (err, result) => {
        if (err) {
            return callback(err, null);
        }

        callback(null, {
            session_id: result.insertId
        });
    });

};
// Save Answer
EmotionalAssessment.saveAnswer = (data, callback) => {

    const sql = `
        INSERT INTO emotional_assessment_answers
        (session_id, stage, question, answer, score)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            data.session_id,
            data.stage,
            data.question,
            data.answer,
            data.score || null
        ],
        (err, result) => {
            if (err) return callback(err);

            callback(null, result);
        }
    );
};
EmotionalAssessment.completeAssessment = (sessionId, callback) => {

    const scoreSql = `
        SELECT SUM(score) AS totalScore
        FROM emotional_assessment_answers
        WHERE session_id = ?
    `;

    db.query(scoreSql, [sessionId], (err, result) => {

        if (err) {
            return callback(err);
        }

        const totalScore = result[0].totalScore || 0;

        let riskLevel = "";
        let recommendation = "";

        if (totalScore <= 15) {
            riskLevel = "Low";
            recommendation = "Your emotional health looks stable. Keep maintaining healthy habits.";
        } else if (totalScore <= 30) {
            riskLevel = "Moderate";
            recommendation = "Practice meditation, exercise regularly and take breaks.";
        } else {
            riskLevel = "High";
            recommendation = "Please consider consulting a mental health professional.";
        }

        const updateSql = `
            UPDATE emotional_assessment_sessions
            SET
                total_score = ?,
                summary = ?,
                status = 'COMPLETED',
                completed_at = NOW()
            WHERE session_id = ?
        `;

        db.query(
            updateSql,
            [
                totalScore,
                recommendation,
                sessionId
            ],
            (err) => {

                if (err) {
                    return callback(err);
                }

                callback(null, {
                    totalScore,
                    riskLevel,
                    recommendation
                });

            }
        );

    });

};
module.exports = EmotionalAssessment;