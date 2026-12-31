const db = require("../config/db");

const getDashboard = (user_id, callback) => {
    // ===========================
    // Dashboard Summary
    // ===========================

    const summaryQuery = `
        SELECT
            (SELECT COUNT(*) FROM mood_logs
                WHERE user_id=? AND record_status='Active') AS totalMoods,

            (SELECT COUNT(*) FROM journals
                WHERE user_id=? AND status='Active') AS totalJournals,

            (SELECT COUNT(*) FROM goals
                WHERE user_id=? AND record_status='Active') AS totalGoals,

            (SELECT COUNT(*) FROM goals
                WHERE user_id=? AND status='Completed'
                AND record_status='Active') AS completedGoals,

            (SELECT COUNT(*) FROM goals
                WHERE user_id=? AND status='Pending'
                AND record_status='Active') AS pendingGoals
    `;

    // ===========================
    // Recent Mood Logs
    // ===========================

    const recentMoodQuery = `
        SELECT
            id,
            mood,
            intensity,
            energy,
            sleep_hours,
            mood_trigger,
            created_at
        FROM mood_logs
        WHERE user_id=?
        AND record_status='Active'
        ORDER BY created_at DESC
        LIMIT 5
    `;

    // ===========================
    // Recent Journals
    // ===========================

    const recentJournalQuery = `
        SELECT
            journal_id,
            title,
            content,
            created_at
        FROM journals
        WHERE user_id=?
        AND status='Active'
        ORDER BY created_at DESC
        LIMIT 5
    `;

    // ===========================
    // Recent Goals
    // ===========================

    const recentGoalQuery = `
        SELECT
            goal_id,
            title,
            description,
            status,
            target_date,
            created_at
        FROM goals
        WHERE user_id=?
        AND record_status='Active'
        ORDER BY created_at DESC
        LIMIT 5
    `;

    // ===========================
    // Mood Statistics
    // ===========================

    const moodStatsQuery = `
        SELECT
            mood,
            COUNT(*) AS count
        FROM mood_logs
        WHERE user_id=?
        AND record_status='Active'
        GROUP BY mood
        ORDER BY count DESC
    `;

    // ===========================
    // Weekly Mood Trend
    // ===========================

    const weeklyMoodTrendQuery = `
        SELECT
            DATE(created_at) AS date,
            COUNT(*) AS entries,
            ROUND(AVG(intensity),1) AS averageIntensity
        FROM mood_logs
        WHERE user_id=?
        AND record_status='Active'
        AND created_at >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
        GROUP BY DATE(created_at)
        ORDER BY DATE(created_at)
    `;

    // ===========================
    // Latest Daily Activity
    // ===========================

    const latestActivityQuery = `
        SELECT
            activity_date,
            overall_score
        FROM daily_activities
        WHERE user_id=?
        ORDER BY activity_date DESC
        LIMIT 1
    `;

    // ===========================
    // Latest Assessment
    // ===========================

    const latestAssessmentQuery = `
        SELECT
            assessment_type,
            score,
            severity,
            created_at
        FROM assessments
        WHERE user_id=?
        ORDER BY created_at DESC
        LIMIT 1
    `;
        // ===========================
    // Reminders
    // ===========================

    const reminderQuery = `
        SELECT
            reminder_id,
            title,
            reminder_time
        FROM reminders
        WHERE user_id=?
        AND is_deleted=0
        ORDER BY reminder_time ASC
        LIMIT 5
    `;

    // ===========================
    // Latest End-of-Day Check-in
    // ===========================

    const latestCheckinQuery = `
        SELECT
            activity_date,
            answers,
            overall_score
        FROM daily_activities
        WHERE user_id=?
        ORDER BY activity_date DESC
        LIMIT 1
    `;

    // ===========================
    // Latest AI Analysis
    // ===========================

    const aiAnalysisQuery = `
        SELECT
            analysis_id,
            summary,
            coping_strategy,
            relaxation_exercise,
            improvement_goal,
            created_at
        FROM ai_analysis
        WHERE user_id=?
        ORDER BY created_at DESC
        LIMIT 1
    `;

    // ===========================
    // Weekly Progress
    // ===========================

    const weeklyProgressQuery = `
        SELECT
            DATE(activity_date) AS date,
            overall_score
        FROM daily_activities
        WHERE user_id=?
        AND activity_date >= DATE_SUB(CURDATE(), INTERVAL 7 DAY)
        ORDER BY activity_date
    `;

    // ===========================
    // Monthly Progress
    // ===========================

    const monthlyProgressQuery = `
        SELECT
            DATE(activity_date) AS date,
            overall_score
        FROM daily_activities
        WHERE user_id=?
        AND activity_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
        ORDER BY activity_date
    `;

    // ===========================
    // Trigger Statistics
    // ===========================

    const triggerStatsQuery = `
        SELECT
            mood_trigger,
            COUNT(*) AS count
        FROM mood_logs
        WHERE user_id=?
        AND record_status='Active'
        GROUP BY mood_trigger
        ORDER BY count DESC
    `;
    const triggerQuery = `
    SELECT
        trigger_id,
        user_id,
        trigger_type,
        description,
        mood,
        intensity,
        created_at,
        status
    FROM triggers
    WHERE user_id = ?
    AND status = 'Active'
    ORDER BY created_at DESC
    LIMIT 5
`;

    // ===========================
    // Execute Queries
    // ===========================

    db.query(
        summaryQuery,
        [user_id, user_id, user_id, user_id, user_id],
        (err, summaryResult) => {

            if (err) return callback(err);

            db.query(recentMoodQuery, [user_id], (err, moodResult) => {

                if (err) return callback(err);

                db.query(recentJournalQuery, [user_id], (err, journalResult) => {

                    if (err) return callback(err);

                    db.query(recentGoalQuery, [user_id], (err, goalResult) => {

                        if (err) return callback(err);

                        db.query(moodStatsQuery, [user_id], (err, moodStatsResult) => {

                            if (err) return callback(err);

                            db.query(weeklyMoodTrendQuery, [user_id], (err, weeklyTrendResult) => {

                                if (err) return callback(err);

                                db.query(latestActivityQuery, [user_id], (err, activityResult) => {

                                    if (err) return callback(err);

                                    db.query(latestAssessmentQuery, [user_id], (err, assessmentResult) => {
                                                    if (err) return callback(err);

                                        db.query(reminderQuery, [user_id], (err, reminderResult) => {

                                            if (err) return callback(err);

                                            db.query(latestCheckinQuery, [user_id], (err, checkinResult) => {

                                                if (err) return callback(err);

                                                db.query(aiAnalysisQuery, [user_id], (err, analysisResult) => {

                                                    if (err) return callback(err);

                                                    db.query(weeklyProgressQuery, [user_id], (err, weeklyProgress) => {

                                                        if (err) return callback(err);

                                                        db.query(monthlyProgressQuery, [user_id], (err, monthlyProgress) => {

                                                            if (err) return callback(err);

                                                            db.query(triggerStatsQuery, [user_id], (err, triggerStats) => {

    if (err) return callback(err);

    db.query(triggerQuery, [user_id], (err, triggerResult) => {

        if (err) return callback(err);

        const data = summaryResult[0];

        const completionPercentage =
            data.totalGoals === 0
                ? 0
                : Math.round(
                    (data.completedGoals / data.totalGoals) * 100
                );

        callback(null, {

            summary: {
                totalMoods: data.totalMoods,
                totalJournals: data.totalJournals,
                totalGoals: data.totalGoals,
                completedGoals: data.completedGoals,
                pendingGoals: data.pendingGoals,
                completionPercentage,

                totalTriggers: triggerResult.length,
                totalAssessments: assessmentResult.length,
                pendingReminders: reminderResult.length
            },

            recentMoods: moodResult,
            recentJournals: journalResult,
            recentGoals: goalResult,
            moodStats: moodStatsResult,
            weeklyMoodTrend: weeklyTrendResult,

            latestActivity:
                activityResult.length > 0 ? activityResult[0] : null,

            latestAssessment:
                assessmentResult.length > 0 ? assessmentResult[0] : null,

            reminders: reminderResult,

            latestCheckin:
                checkinResult.length > 0 ? checkinResult[0] : null,

            aiAnalysis:
                analysisResult.length > 0 ? analysisResult[0] : null,

            weeklyProgress,
            monthlyProgress,

            triggerStatistics: triggerStats,
            triggers: triggerResult
        });
       }); // triggerQuery

}); // triggerStatsQuery

}); // monthlyProgressQuery

}); // weeklyProgressQuery

}); // aiAnalysisQuery

}); // latestCheckinQuery

}); // reminderQuery

}); // latestAssessmentQuery

}); // latestActivityQuery

}); // weeklyMoodTrendQuery

}); // moodStatsQuery

}); // recentGoalQuery

}); // recentJournalQuery

}); // recentMoodQuery

}); // summaryQuery

}; // end getDashboard

module.exports = {
    getDashboard
};