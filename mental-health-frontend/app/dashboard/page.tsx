"use client";

import { useEffect, useState } from "react";
import { getDashboard } from "../services/dashboardService";
import MoodStatsCard from "../components/MoodStatsCard";
import MoodTrendCard from "../components/MoodTrendCard";
import RecentGoalsCard from "../components/RecentGoalsCard";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import SummaryCard from "../components/SummaryCard";
import TriggerCard from "../components/TriggerCard";

export default function DashboardPage() {
  const [dashboard, setDashboard] = useState<any>(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        const data = await getDashboard();
        console.log(data);
        setDashboard(data);
      } catch (err) {
        console.error(err);
      }
    }

    loadDashboard();
  }, []);

  if (!dashboard) {
    return (
      <div className="flex min-h-screen bg-[#f5f7fb]">
        <Sidebar />

        <main className="flex-1 flex justify-center items-center">
          <h1 className="text-3xl font-bold text-blue-600">
            Loading Dashboard...
          </h1>
        </main>
      </div>
    );
  }

  const show = (text: string) =>
    text.toLowerCase().includes(search.toLowerCase());

  return (
    <div className="flex min-h-screen bg-[#f5f7fb]">
      <Sidebar />

      <main className="flex-1 min-w-0 w-full px-3 sm:px-5 md:px-6 lg:px-8 xl:px-10 pt-20 md:pt-5 pb-5 md:pb-8 overflow-x-hidden">

        <Navbar
          search={search}
          setSearch={setSearch}
        />

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-blue-600 mt-6 md:mt-8 mb-6 md:mb-8">
          Dashboard
        </h1>

        {/* Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 w-full">

          {show("moods total moods") && (
            <SummaryCard
              title="😊 Total Moods"
              value={dashboard.summary?.totalMoods ?? 0}
              color="border-blue-500"
            />
          )}

          {show("triggers") && (
            <SummaryCard
              title="⚡ Total Triggers"
              value={dashboard.summary?.totalTriggers ?? 0}
              color="border-red-500"
            />
          )}

          {show("journals") && (
            <SummaryCard
              title="📝 Journals"
              value={dashboard.summary?.totalJournals ?? 0}
              color="border-green-500"
            />
          )}

          {show("goals") && (
            <SummaryCard
              title="🎯 Goals"
              value={dashboard.summary?.totalGoals ?? 0}
              color="border-purple-500"
            />
          )}

          {show("assessments") && (
            <SummaryCard
              title="🧠 Assessments"
              value={dashboard.summary?.totalAssessments ?? 0}
              color="border-orange-500"
            />
          )}

          {show("reminders") && (
            <SummaryCard
              title="🔔 Reminders"
              value={dashboard.summary?.pendingReminders ?? 0}
              color="border-pink-500"
            />
          )}

        </div>

        {/* Daily Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 mt-6 md:mt-8 w-full">

          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-5 lg:p-6 min-w-0">

            <h2 className="text-xl sm:text-2xl font-bold text-blue-600 mb-4">
              📅 Daily Activity
            </h2>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-green-600">
              {dashboard.latestActivity?.overall_score ?? 0}/10
            </h1>

            <p className="mt-6 text-gray-500">
              Activity Date
            </p>

            <p className="font-bold">
              {dashboard.latestActivity?.activity_date
                ? new Date(
                    dashboard.latestActivity.activity_date
                  ).toLocaleDateString()
                : "N/A"}
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-5 lg:p-6 min-w-0">

            <h2 className="text-xl sm:text-2xl font-bold text-blue-600 mb-4">
              🌙 End-of-Day Check-In
            </h2>

            <p className="font-semibold">
              Overall Score:
              {" "}
              {dashboard.latestCheckin?.overall_score ?? 0}/10
            </p>

            <p className="mt-2">
              Date:
              {" "}
              {dashboard.latestCheckin?.activity_date
                ? new Date(
                    dashboard.latestCheckin.activity_date
                  ).toLocaleDateString()
                : "N/A"}
            </p>

          </div>

          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-5 lg:p-6 min-w-0">

            <h2 className="text-xl sm:text-2xl font-bold text-blue-600 mb-4">
              🤖 AI Emotional Analysis
            </h2>

            <div className="bg-blue-50 rounded-xl p-4">

              <h3 className="font-bold text-blue-700 mb-3">
                Emotional Summary
              </h3>

              <p className="text-gray-700">
                {dashboard.aiAnalysis?.summary ??
                  "No summary available."}
              </p>

            </div>

          </div>

        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-6 md:mt-8 w-full">

          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-5 lg:p-6 min-w-0">
            <MoodStatsCard moodStats={dashboard.moodStats} />
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-5 lg:p-6 min-w-0">
            <MoodTrendCard trend={dashboard.weeklyMoodTrend} />
          </div>

        </div>

        {/* Bottom Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mt-6 md:mt-8 w-full">

          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-5 lg:p-6 min-w-0">
            <TriggerCard triggers={dashboard.triggers} />
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-4 sm:p-5 lg:p-6 min-w-0">
            <RecentGoalsCard goals={dashboard.recentGoals} />
          </div>

        </div>

      </main>
    </div>
  );
}