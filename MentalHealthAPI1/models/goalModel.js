const db = require("../config/db");

// ================= ADD GOAL =================
const addGoal = (goalData, callback) => {

    const sql = `
        INSERT INTO goals (user_id, title, description, target_date)
        VALUES (?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            goalData.user_id,
            goalData.title,
            goalData.description,
            goalData.target_date
        ],
        callback
    );
};

// ================= GET ALL GOALS =================
const getGoals = (user_id, callback) => {

    const sql = `
        SELECT *
        FROM goals
        WHERE user_id = ?
        AND record_status = 'Active'
        ORDER BY created_at DESC
    `;

    db.query(sql, [user_id], callback);
};

// ================= UPDATE GOAL =================
const updateGoal = (goal_id, goalData, callback) => {

    const sql = `
        UPDATE goals
        SET
            title = ?,
            description = ?,
            status = ?,
            target_date = ?
        WHERE goal_id = ?
    `;

    db.query(
        sql,
        [
            goalData.title,
            goalData.description,
            goalData.status,
            goalData.target_date,
            goal_id
        ],
        callback
    );
};

// ================= DISABLE GOAL =================
const disableGoal = (goal_id, user_id, callback) => {

    const sql = `
        UPDATE goals
        SET record_status = 'Disabled'
        WHERE goal_id = ?
        AND user_id = ?
    `;

    db.query(sql, [goal_id, user_id], callback);
};

// ================= RESTORE GOAL =================
const restoreGoal = (goal_id, user_id, callback) => {

    const sql = `
        UPDATE goals
        SET record_status = 'Active'
        WHERE goal_id = ?
        AND user_id = ?
    `;

    db.query(sql, [goal_id, user_id], callback);
};

module.exports = {
    addGoal,
    getGoals,
    updateGoal,
    disableGoal,
    restoreGoal
};