const db = require("../config/db");

// ================= ADD DETAILS =================
const addMentalHealthDetails = (
    userId,
    depression,
    angry,
    short_temper,
    sleep_problem,
    self_harm,
    callback
) => {

    const sql = `
        INSERT INTO mental_health_details
        (
            user_id,
            depression,
            angry,
            short_temper,
            sleep_problem,
            self_harm
        )
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            userId,
            depression,
            angry,
            short_temper,
            sleep_problem,
            self_harm
        ],
        (err, result) => {

            if (err) {
                console.error(err);
                return callback(err, null);
            }

            callback(null, result);

        }
    );

};

// ================= GET DETAILS =================
const getMentalHealthDetails = (userId, callback) => {

    const sql = `
        SELECT *
        FROM mental_health_details
        WHERE user_id = ?
        LIMIT 1
    `;

    db.query(sql, [userId], (err, results) => {

        if (err) {
            console.error(err);
            return callback(err, null);
        }

        callback(null, results);

    });

};

// ================= UPDATE DETAILS =================
const updateMentalHealthDetails = (
    userId,
    depression,
    angry,
    short_temper,
    sleep_problem,
    self_harm,
    callback
) => {

    const sql = `
        UPDATE mental_health_details
        SET
            depression = ?,
            angry = ?,
            short_temper = ?,
            sleep_problem = ?,
            self_harm = ?
        WHERE user_id = ?
    `;

    db.query(
        sql,
        [
            depression,
            angry,
            short_temper,
            sleep_problem,
            self_harm,
            userId
        ],
        (err, result) => {

            if (err) {
                console.error(err);
                return callback(err, null);
            }

            callback(null, result);

        }
    );

};

module.exports = {
    addMentalHealthDetails,
    getMentalHealthDetails,
    updateMentalHealthDetails
};