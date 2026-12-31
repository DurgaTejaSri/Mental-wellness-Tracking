const db = require("../config/db");

// ================= ADD JOURNAL =================

const addJournal = (userId, title, content, callback) => {

    const sql = `
        INSERT INTO journals(user_id, title, content)
        VALUES (?, ?, ?)
    `;

    db.query(sql, [userId, title, content], callback);
};

// ================= GET ALL JOURNALS =================

const getAllJournals = (userId, callback) => {

    const sql = `
        SELECT journal_id, title, content, created_at, updated_at, status
        FROM journals
        WHERE user_id = ?
        AND status = 'Active'
        ORDER BY created_at DESC
    `;

    db.query(sql, [userId], callback);
};

// ================= GET JOURNAL BY ID =================

const getJournalById = (journalId, userId, callback) => {

    const sql = `
        SELECT *
        FROM journals
        WHERE journal_id = ?
        AND user_id = ?
        AND status = 'Active'
    `;

    db.query(sql, [journalId, userId], callback);
};

// ================= UPDATE JOURNAL =================

const updateJournal = (journalId, userId, title, content, callback) => {

    const sql = `
        UPDATE journals
        SET title = ?, content = ?
        WHERE journal_id = ?
        AND user_id = ?
    `;

    db.query(sql, [title, content, journalId, userId], callback);
};

// ================= DISABLE JOURNAL =================

const disableJournal = (journalId, userId, callback) => {

    const sql = `
        UPDATE journals
        SET status = 'Disabled'
        WHERE journal_id = ?
        AND user_id = ?
    `;

    db.query(sql, [journalId, userId], callback);
};
// ================= RESTORE JOURNAL =================

const restoreJournal = (journalId, userId, callback) => {

    const sql = `
        UPDATE journals
        SET status = 'Active'
        WHERE journal_id = ?
        AND user_id = ?
    `;

    db.query(sql, [journalId, userId], callback);
};

// ================= EXPORTS =================

module.exports = {
    addJournal,
    getAllJournals,
    getJournalById,
    updateJournal,
    disableJournal,
    restoreJournal
};