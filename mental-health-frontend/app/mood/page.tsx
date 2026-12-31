"use client";

import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import {
  getMoods,
  createMood,
  updateMood,
  deleteMood,
} from "../services/moodService";
export default function MoodPage() {
  const [selectedMood, setSelectedMood] = useState("");
  const [moodsHistory, setMoodsHistory] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  useEffect(() => {
  loadMoods();
}, []);

const loadMoods = async () => {
  try {
    const data = await getMoods();

    console.log("Mood Data:", data);

    setMoodsHistory(data);
  } catch (error) {
    console.error("Error loading moods:", error);
  }
};
  const moods = [
    { emoji: "😊", text: "Happy", color: "bg-green-100 border-green-500" },
    { emoji: "😌", text: "Calm", color: "bg-blue-100 border-blue-500" },
    { emoji: "😐", text: "Neutral", color: "bg-gray-100 border-gray-500" },
    { emoji: "😔", text: "Sad", color: "bg-yellow-100 border-yellow-500" },
    { emoji: "😡", text: "Stressed", color: "bg-red-100 border-red-500" },
  ];

  const handleSubmit = async () => {
  if (!selectedMood) {
    alert("Please select your mood.");
    return;
  }

  try {
    if (editingId !== null) {
      await updateMood(editingId, selectedMood);
      alert("Mood updated successfully!");
    } else {
      await createMood(selectedMood);
      alert("Mood saved successfully!");
    }

    setSelectedMood("");
    setEditingId(null);

    // Reload mood history
    loadMoods();
  } catch (error: any) {
    alert(error.message);
  }
};

  return (
    <div className="flex bg-gray-100 min-h-screen">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8">

          <h1 className="text-3xl font-bold mb-2">
            😊 Mood Tracker
          </h1>

          <p className="text-gray-600 mb-8">
            Track your emotions every day.
          </p>

          <div className="bg-white rounded-xl shadow p-8">

            <h2 className="text-xl font-semibold mb-6">
              How are you feeling today?
            </h2>

            <div className="grid grid-cols-5 gap-5">

              {moods.map((mood) => (
                <button
                  key={mood.text}
                  onClick={() => setSelectedMood(mood.text)}
                  className={`border-2 rounded-xl p-6 transition hover:scale-105 ${
                    selectedMood === mood.text
                      ? mood.color
                      : "bg-white"
                  }`}
                >
                  <div className="text-5xl">
                    {mood.emoji}
                  </div>

                  <div className="mt-3 font-semibold">
                    {mood.text}
                  </div>
                </button>
              ))}

            </div>

            <button
  onClick={handleSubmit}
  className="mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
>
  {editingId !== null ? "Update Mood" : "Save Mood"}
</button>
<div className="mt-10">
  <h2 className="text-2xl font-bold mb-5">
    Mood History
  </h2>

  {moodsHistory.length === 0 ? (
    <p className="text-gray-500">
      No moods found.
    </p>
  ) : (
    moodsHistory.map((mood) => (
      <div
        key={mood.id}
        className="bg-gray-100 rounded-xl shadow p-5 mb-4"
      >
        <div className="flex justify-between items-center">

          <div>
            <div className="text-4xl">
              {mood.mood === "Happy" && "😊"}
              {mood.mood === "Calm" && "😌"}
              {mood.mood === "Neutral" && "😐"}
              {mood.mood === "Sad" && "😔"}
              {mood.mood === "Stressed" && "😡"}
            </div>

            <h3 className="text-xl font-bold mt-2">
              {mood.mood}
            </h3>

            <p className="text-gray-500 mt-2">
              {new Date(mood.created_at).toLocaleDateString()}
            </p>
          </div>

          <div className="flex gap-3">

            <button
              onClick={() => {
                setEditingId(mood.id);
                setSelectedMood(mood.mood);

                window.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }}
              className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
            >
              Edit
            </button>

            <button
              onClick={async () => {
                if (!confirm("Delete this mood?")) return;

                try {
                  await deleteMood(mood.id);
                  alert("Mood deleted successfully!");
                  loadMoods();
                } catch (error: any) {
                  alert(error.message);
                }
              }}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
            >
              Delete
            </button>

          </div>

        </div>
      </div>
    ))
  )}
</div>

          </div>

        </div>
      </div>
    </div>
  );
}