const goalModel = require("../models/goalModel");

// ================= ADD GOAL =================
const addGoal = (req, res) => {

    const user_id = req.user.userId;
    const { title, description, target_date } = req.body;

    if (!title) {
        return res.status(400).json({
            success: false,
            message: "Title is required"
        });
    }

    const goalData = {
        user_id,
        title,
        description,
        target_date
    };

    goalModel.addGoal(goalData, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        return res.status(201).json({
            success: true,
            message: "Goal added successfully",
            goalId: result.insertId
        });

    });

};

// ================= GET ALL GOALS =================
// ================= GET ALL GOALS =================
const getGoals = (req, res) => {

    const user_id = req.user.userId;

    console.log("========== GET GOALS ==========");
    console.log("Logged In User:", user_id);

    goalModel.getGoals(user_id, (err, results) => {

        if (err) {
            console.log("Database Error:", err);

            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        console.log("Goals Returned:", results);
        console.log("Total Goals:", results.length);
        console.log("===============================");

        return res.status(200).json({
            success: true,
            count: results.length,
            goals: results
        });

    });

};

// ================= UPDATE GOAL =================
const updateGoal = (req, res) => {

    const goal_id = req.params.id;

    const { title, description, status, target_date } = req.body;

    const goalData = {
        title,
        description,
        status,
        target_date
    };

    goalModel.updateGoal(goal_id, goalData, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Goal not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Goal updated successfully"
        });

    });

};

// ================= DISABLE GOAL =================
const disableGoal = (req, res) => {

    const goal_id = req.params.id;
    const user_id = req.user.userId;

    goalModel.disableGoal(goal_id, user_id, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Goal not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Goal disabled successfully"
        });

    });

};

// ================= RESTORE GOAL =================
const restoreGoal = (req, res) => {

    const goal_id = req.params.id;
    const user_id = req.user.userId;

    goalModel.restoreGoal(goal_id, user_id, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Goal not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Goal restored successfully"
        });

    });

};

module.exports = {
    addGoal,
    getGoals,
    updateGoal,
    disableGoal,
    restoreGoal
};