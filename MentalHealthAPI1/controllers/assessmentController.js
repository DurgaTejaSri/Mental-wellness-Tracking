const assessmentModel = require("../models/assessmentModel");

// ================= SUBMIT PHQ-9 ASSESSMENT =================

const submitPHQ9 = (req, res) => {

    const userId = req.user.userId;
    const { answers } = req.body;

    if (!answers || !Array.isArray(answers) || answers.length !== 9) {
        return res.status(400).json({
            success: false,
            message: "PHQ-9 requires exactly 9 answers."
        });
    }

    const score = answers.reduce((sum, value) => sum + Number(value), 0);

    let severity = "";

    if (score <= 4) severity = "Minimal Depression";
    else if (score <= 9) severity = "Mild Depression";
    else if (score <= 14) severity = "Moderate Depression";
    else if (score <= 19) severity = "Moderately Severe Depression";
    else severity = "Severe Depression";

    assessmentModel.saveAssessment(
        userId,
        "PHQ-9",
        score,
        severity,
        (err) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });
            }

            return res.status(201).json({
                success: true,
                score,
                severity,
                message: "PHQ-9 assessment submitted successfully."
            });

        }
    );

};

// ================= SUBMIT GAD-7 ASSESSMENT =================

const submitGAD7 = (req, res) => {

    const userId = req.user.userId;
    const { answers } = req.body;

    if (!answers || !Array.isArray(answers) || answers.length !== 7) {
        return res.status(400).json({
            success: false,
            message: "GAD-7 requires exactly 7 answers."
        });
    }

    const score = answers.reduce((sum, value) => sum + Number(value), 0);

    let severity = "";

    if (score <= 4) severity = "Minimal Anxiety";
    else if (score <= 9) severity = "Mild Anxiety";
    else if (score <= 14) severity = "Moderate Anxiety";
    else severity = "Severe Anxiety";

    assessmentModel.saveAssessment(
        userId,
        "GAD-7",
        score,
        severity,
        (err) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });
            }

            return res.status(201).json({
                success: true,
                score,
                severity,
                message: "GAD-7 assessment submitted successfully."
            });

        }
    );

};

// ================= GET ASSESSMENT HISTORY =================

const getAssessmentHistory = (req, res) => {

    const userId = req.user.userId;

    assessmentModel.getAssessmentHistory(userId, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        return res.status(200).json({
            success: true,
            total: results.length,
            assessments: results
        });

    });

};

// ================= GET QUESTIONNAIRE =================

const getQuestionnaire = (req, res) => {

    const questions = [
        {
            id: 1,
            question: "How long have you been experiencing these feelings?",
            options: [
                "Less than 2 weeks",
                "2-4 weeks",
                "1-3 months",
                "More than 6 months"
            ]
        },
        {
            id: 2,
            question: "How would you describe your current mood?",
            options: [
                "Happy",
                "Calm",
                "Neutral",
                "Sad",
                "Anxious",
                "Stressed"
            ]
        },
        {
            id: 3,
            question: "How many hours do you sleep daily?",
            options: [
                "Less than 4",
                "4-5",
                "6-7",
                "8+"
            ]
        },
        {
            id: 4,
            question: "How would you rate your energy level?",
            options: [
                "1","2","3","4","5","6","7","8","9","10"
            ]
        },
        {
            id: 5,
            question: "How often do you feel stressed?",
            options: [
                "Rarely",
                "Sometimes",
                "Often",
                "Daily"
            ]
        }
    ];

    return res.status(200).json({
        success: true,
        totalQuestions: questions.length,
        questions
    });

};

// ================= SUBMIT QUESTIONNAIRE =================

const submitQuestionnaire = (req, res) => {

    const {
        duration,
        mood,
        sleepHours,
        energy,
        stress
    } = req.body;

    let score = 0;

    if (duration === "1-3 months") score += 2;
    if (duration === "More than 6 months") score += 4;

    if (mood === "Sad") score += 2;
    if (mood === "Anxious") score += 3;
    if (mood === "Stressed") score += 3;

    if (sleepHours === "Less than 4") score += 4;
    else if (sleepHours === "4-5") score += 2;

    if (Number(energy) <= 3) score += 3;
    else if (Number(energy) <= 5) score += 2;

    if (stress === "Often") score += 2;
    if (stress === "Daily") score += 4;

    let risk = "";

    if (score <= 4)
        risk = "Low";
    else if (score <= 8)
        risk = "Moderate";
    else
        risk = "High";

    assessmentModel.saveAssessment(
        req.user.userId,
        "Questionnaire",
        score,
        risk,
        (err) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Database Error"
                });
            }

           let recommendation = "";

if (risk === "Low") {
    recommendation =
        "Your mental health appears stable. Continue exercising, sleeping well, and maintaining healthy habits.";
}
else if (risk === "Moderate") {
    recommendation =
        "You may be experiencing moderate stress. Practice meditation, relaxation techniques, and maintain a healthy routine.";
}
else {
    recommendation =
        "Your responses indicate high stress. Consider speaking with a counselor or mental health professional.";
}

return res.status(201).json({
    success: true,
    message: "Questionnaire submitted successfully.",
    score,
    risk,
    recommendation
});

        }
    );

};

// ================= GET QUESTIONNAIRE ANALYSIS =================

const getQuestionnaireAnalysis = (req, res) => {

    const userId = req.user.userId;

    assessmentModel.getLatestQuestionnaire(userId, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No questionnaire found."
            });
        }

        const assessment = results[0];

        let recommendation = "";

        if (assessment.score <= 4) {
            recommendation =
                "Your mental health appears stable. Continue exercising, sleeping well, and maintaining healthy habits.";
        } else if (assessment.score <= 8) {
            recommendation =
                "You may be experiencing moderate stress. Practice relaxation techniques, meditation, and maintain a healthy routine.";
        } else {
            recommendation =
                "Your responses indicate high stress. Consider speaking with a trusted family member, counselor, or mental health professional.";
        }

        return res.status(200).json({
            success: true,
            assessmentType: assessment.assessment_type,
            score: assessment.score,
            risk: assessment.severity,
            recommendation
        });

    });

};

module.exports = {
    submitPHQ9,
    submitGAD7,
    getAssessmentHistory,
    getQuestionnaire,
    submitQuestionnaire,
    getQuestionnaireAnalysis
};