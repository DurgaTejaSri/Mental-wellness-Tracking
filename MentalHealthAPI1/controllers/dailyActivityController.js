const DailyActivity = require("../models/dailyActivityModel");

// Score Mapping
const scoreMap = {
    // Question 1
    "Very Happy": 10,
    "Happy": 8,
    "Neutral": 6,
    "Sad": 4,
    "Very Sad": 2,

    // Question 2
    "Excellent": 10,
    "Good": 8,
    "Average": 6,
    "Poor": 4,
    "Very Poor": 2,

    // Question 3
    "Not at all": 10,
    "A little": 8,
    "Moderate": 6,
    "High": 4,
    "Very High": 2,

    // Yes / No Questions
    "Yes": 10,
    "No": 0,

    // Rating
    "1": 1,
    "2": 2,
    "3": 3,
    "4": 4,
    "5": 5,
    "6": 6,
    "7": 7,
    "8": 8,
    "9": 9,
    "10": 10
};

// Submit Daily Activity
exports.submitDailyActivity = (req, res) => {

    const userId = req.user.userId;
    const { answers } = req.body;

    let totalScore = 0;

    answers.forEach((item) => {
        totalScore += scoreMap[item.answer] || 0;
    });

    const overallScore = Math.round(
        (totalScore / (answers.length * 10)) * 10
    );

    const activityDate = new Date().toISOString().split("T")[0];

    DailyActivity.submitDailyActivity(
        userId,
        activityDate,
        answers,
        overallScore,
        (err) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: err.message,
                });
            }

            return res.status(201).json({
                success: true,
                message: "Daily Activity Submitted Successfully",
                data: {
                    date: activityDate,
                    overall_score: `${overallScore}/10`
                }
            });

        }
    );
};

// Get Daily Activity Questions
exports.getDailyActivityQuestions = (req, res) => {

    const questions = [
        {
            id: 1,
            question: "How are you feeling today?",
            options: ["Very Happy", "Happy", "Neutral", "Sad", "Very Sad"]
        },
        {
            id: 2,
            question: "How well did you sleep last night?",
            options: ["Excellent", "Good", "Average", "Poor", "Very Poor"]
        },
        {
            id: 3,
            question: "How stressed do you feel today?",
            options: ["Not at all", "A little", "Moderate", "High", "Very High"]
        },
        {
            id: 4,
            question: "Did you exercise today?",
            options: ["Yes", "No"]
        },
        {
            id: 5,
            question: "Did you drink enough water today?",
            options: ["Yes", "No"]
        },
        {
            id: 6,
            question: "Did you eat healthy meals today?",
            options: ["Yes", "No"]
        },
        {
            id: 7,
            question: "Did you spend time relaxing today?",
            options: ["Yes", "No"]
        },
        {
            id: 8,
            question: "How would you rate your overall day?",
            options: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10"]
        }
    ];

    return res.status(200).json({
        success: true,
        questions
    });

};

// Get Daily Activity History
exports.getDailyActivities = (req, res) => {

    const userId = req.user.userId;

    DailyActivity.getDailyActivities(userId, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message,
            });
        }

        const data = results.map((item) => ({
    activity_id: item.activity_id,
    activity_date: item.activity_date,
    answers:
        typeof item.answers === "string"
            ? JSON.parse(item.answers)
            : item.answers,
    overall_score: `${item.overall_score}/10`,
    created_at: item.created_at
}));

        return res.status(200).json({
            success: true,
            data,
        });

    });

};
// Daily Activity Analytics
exports.getAnalytics = (req, res) => {

    const userId = req.user.userId;

    DailyActivity.getAnalytics(userId, (err, results) => {

        if (err) {
            return res.status(500).json({
                success: false,
                message: err.message
            });
        }

        const analytics = results[0];

        return res.status(200).json({
            success: true,
            data: {
                total_days: analytics.total_days,
                average_score: `${analytics.average_score}/10`,
                highest_score: `${analytics.highest_score}/10`,
                lowest_score: `${analytics.lowest_score}/10`
            }
        });

    });

};
