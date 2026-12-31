const journalModel = require("../models/journalModel");

// ================= ADD JOURNAL =================

const addJournal = (req, res) => {

    const userId = req.user.userId;
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({
            success: false,
            message: "Title and content are required"
        });
    }

    journalModel.addJournal(userId, title, content, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        return res.status(201).json({
            success: true,
            message: "Journal added successfully",
            journalId: result.insertId
        });

    });

};

// ================= GET ALL JOURNALS =================

const getAllJournals = (req, res) => {

    const userId = req.user.userId;

    journalModel.getAllJournals(userId, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        return res.status(200).json({
            success: true,
            journals: results
        });

    });

};

// ================= GET JOURNAL BY ID =================

const getJournalById = (req, res) => {

    const journalId = req.params.id;
    const userId = req.user.userId;

    journalModel.getJournalById(journalId, userId, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Journal not found"
            });
        }

        return res.status(200).json({
            success: true,
            journal: results[0]
        });

    });

};

// ================= UPDATE JOURNAL =================

const updateJournal = (req, res) => {

    const journalId = req.params.id;
    const userId = req.user.userId;
    const { title, content } = req.body;

    if (!title || !content) {
        return res.status(400).json({
            success: false,
            message: "Title and content are required"
        });
    }

    journalModel.updateJournal(
        journalId,
        userId,
        title,
        content,
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Journal not found"
                });
            }

            return res.status(200).json({
                success: true,
                message: "Journal updated successfully"
            });

        }
    );
};

// ================= DISABLE JOURNAL =================

const disableJournal = (req, res) => {

    const journalId = req.params.id;
    const userId = req.user.userId;

    journalModel.disableJournal(journalId, userId, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Journal not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Journal disabled successfully"
        });

    });

};

// ================= RESTORE JOURNAL =================

const restoreJournal = (req, res) => {

    const journalId = req.params.id;
    const userId = req.user.userId;

    journalModel.restoreJournal(journalId, userId, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Journal not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Journal restored successfully"
        });

    });

};

module.exports = {
    addJournal,
    getAllJournals,
    getJournalById,
    updateJournal,
    disableJournal,
    restoreJournal
};