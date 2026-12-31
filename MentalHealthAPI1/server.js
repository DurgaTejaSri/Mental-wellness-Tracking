const express = require("express");
const dotenv = require("dotenv");
dotenv.config();
const cors = require("cors");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger/swagger");
const chatRoutes = require("./routes/chatRoutes");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const moodRoutes = require("./routes/moodRoutes");
const journalRoutes = require("./routes/journalRoutes");
const goalRoutes = require("./routes/goalRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const assessmentRoutes = require("./routes/assessmentRoutes");
const triggerRoutes = require("./routes/triggerRoutes");
const triggerAnalyticsRoutes = require("./routes/triggerAnalyticsRoutes");
const insightRoutes = require("./routes/insightRoutes");
const reminderRoutes = require("./routes/reminderRoutes");
const emergencyContactRoutes = require("./routes/emergencyContactRoutes");
const quoteRoutes = require("./routes/quoteRoutes");
const mentalHealthRoutes = require("./routes/mentalHealthRoutes");
const dailyActivityRoutes = require("./routes/dailyActivityRoutes");
const endOfDayRoutes = require("./routes/endOfDayRoutes");
const emotionalAssessmentRoutes = require("./routes/emotionalAssessmentRoutes");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
const path = require("path");
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// Home Route
app.get("/", (req, res) => {
    res.send("Mental Health API is Running!");
});

// Swagger JSON
app.get("/swagger.json", (req, res) => {
    res.json(swaggerSpec);
});

// Swagger Documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/mood", moodRoutes);
app.use("/api/journal", journalRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/goals", goalRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/assessment", assessmentRoutes);
app.use("/api/triggers", triggerRoutes);
app.use("/api/triggers/analytics", triggerAnalyticsRoutes);
app.use("/api/insights", insightRoutes);
app.use("/api/reminders", reminderRoutes);
app.use("/api/emergency-contacts", emergencyContactRoutes);
app.use("/api/quotes", quoteRoutes);
app.use("/api/mental-health", mentalHealthRoutes);
app.use("/api/daily-activity", dailyActivityRoutes);
app.use("/api/endofday", endOfDayRoutes);
app.use("/api/emotional-assessment", emotionalAssessmentRoutes);
app.use("/uploads", express.static("uploads"));
// Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});