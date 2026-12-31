const db = require("../config/db");

// ================= ADD MOOD =================
const addMood = (
    userId,
    mood,
    intensity,
    energy,
    sleepHours,
    moodTrigger,
    notes,
    callback
) => {

    const sql = `
        INSERT INTO mood_logs
        (
            user_id,
            mood,
            intensity,
            energy,
            sleep_hours,
            mood_trigger,
            notes
        )
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            userId,
            mood,
            intensity,
            energy,
            sleepHours,
            moodTrigger,
            notes
        ],
        callback
    );

};

// ================= GET MOOD HISTORY =================
const getMoodHistory = (userId, callback) => {

    const sql = `
        SELECT *
        FROM mood_logs
        WHERE user_id = ?
        AND record_status = 'Active'
        ORDER BY created_at DESC
    `;

    db.query(sql, [userId], callback);

};

// ================= UPDATE MOOD =================
const updateMood = (
    moodId,
    userId,
    mood,
    intensity,
    energy,
    sleepHours,
    moodTrigger,
    notes,
    callback
) => {

    const sql = `
        UPDATE mood_logs
        SET
            mood = ?,
            intensity = ?,
            energy = ?,
            sleep_hours = ?,
            mood_trigger = ?,
            notes = ?
        WHERE id = ?
        AND user_id = ?
        AND record_status = 'Active'
    `;

    db.query(
        sql,
        [
            mood,
            intensity,
            energy,
            sleepHours,
            moodTrigger,
            notes,
            moodId,
            userId
        ],
        callback
    );

};

// ================= DISABLE MOOD =================
const disableMood = (moodId, userId, callback) => {

    const sql = `
        UPDATE mood_logs
        SET record_status = 'Disabled'
        WHERE id = ?
        AND user_id = ?
    `;

    db.query(sql, [moodId, userId], callback);

};

// ================= RESTORE MOOD =================
const restoreMood = (moodId, userId, callback) => {

    const sql = `
        UPDATE mood_logs
        SET record_status = 'Active'
        WHERE id = ?
        AND user_id = ?
    `;

    db.query(sql, [moodId, userId], callback);

};

// ================= EXPORTS =================
module.exports = {
    addMood,
    getMoodHistory,
    updateMood,
    disableMood,
    restoreMood
};