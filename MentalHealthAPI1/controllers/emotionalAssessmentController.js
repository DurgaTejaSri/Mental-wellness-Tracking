const emotionalQuestions = require("../data/emotionalQuestions");

// Get questions by stage
exports.getQuestionsByStage = (req, res) => {
    try {
        const stage = req.params.stage;

        const stageKey = `stage${stage}`;

        // Check if the stage exists
        if (!emotionalQuestions[stageKey]) {
            return res.status(404).json({
                success: false,
                message: "Stage not found"
            });
        }

        return res.status(200).json({
            success: true,
            stage: Number(stage),
            questions: emotionalQuestions[stageKey]
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};
const EmotionalAssessment = require("../models/emotionalAssessmentModel");

// Start Assessment
exports.startAssessment = (req, res) => {

    const { user_id } = req.body;

    if (!user_id) {
        return res.status(400).json({
            success: false,
            message: "User ID is required"
        });
    }

    EmotionalAssessment.startAssessment(user_id, (err, result) => {

        if (err) {
            console.error(err);

            return res.status(500).json({
                success: false,
                message: "Failed to start assessment"
            });
        }

        return res.status(201).json({
            success: true,
            message: "Assessment started successfully",
            session_id: result.session_id
        });

    });

};
exports.submitAnswer = (req, res) => {

    const {
        session_id,
        stage,
        question,
        answer,
        score
    } = req.body;

    if (!session_id || !stage || !question || !answer) {

        return res.status(400).json({
            success: false,
            message: "All required fields must be provided"
        });

    }

    EmotionalAssessment.saveAnswer(
        {
            session_id,
            stage,
            question,
            answer,
            score
        },
        (err) => {

            if (err) {

                console.error(err);

                return res.status(500).json({
                    success: false,
                    message: "Failed to save answer"
                });

            }

            return res.status(201).json({
                success: true,
                message: "Answer saved successfully"
            });

        }
    );

};
exports.completeAssessment = (req, res) => {

    const { session_id } = req.body;

    EmotionalAssessment.completeAssessment(session_id, (err, result) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Failed to complete assessment"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Assessment completed successfully",
            totalScore: result.totalScore,
            riskLevel: result.riskLevel,
            recommendation: result.recommendation
        });

    });

};