const insightModel = require("../models/insightModel");

exports.getInsights = async (req, res) => {
    try {
        const user_id = req.user.userId;

        const summary = await insightModel.getSummary(user_id);
        const mood = await insightModel.getMostCommonMood(user_id);
        const trigger = await insightModel.getMostCommonTrigger(user_id);

        let insights = [];

        insights.push(`You have logged ${summary.total_triggers} triggers.`);
        insights.push(`Your average intensity is ${Math.round(summary.average_intensity)}.`);

        if (mood) {
            insights.push(`Your most common mood is ${mood.mood}.`);
        }

        if (trigger) {
            insights.push(`Your most common trigger is ${trigger.trigger_type}.`);
        }

        if (summary.average_intensity >= 4) {
            insights.push("Consider taking regular breaks and practicing relaxation techniques.");
        } else {
            insights.push("Keep maintaining healthy habits and monitoring your mood.");
        }

        res.status(200).json({
            success: true,
            insights
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};