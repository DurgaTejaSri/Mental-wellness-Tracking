"use client";

import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import {
  getGoals,
  createGoal,
  updateGoal,
  deleteGoal,
} from "../services/goalService";

export default function GoalsPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [goals, setGoals] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    loadGoals();
  }, []);

  useEffect(() => {
    console.log("Goals State:", goals);
  }, [goals]);

  const loadGoals = async () => {
    try {
      const data = await getGoals();

      console.log("Goals API Response:", data);

      if (Array.isArray(data)) {
        setGoals(data);
      } else {
        setGoals([]);
      }
    } catch (error) {
      console.error("Error loading goals:", error);
      setGoals([]);
    }
  };

  const handleSave = async () => {
  if (!title || !description || !targetDate) {
    alert("Please fill all fields.");
    return;
  }

  if (title.length < 3) {
    alert("Goal title must be at least 3 characters.");
    return;
  }

  if (description.length < 10) {
    alert("Description must be at least 10 characters.");
    return;
  }

  try {
    if (editingId !== null) {
      await updateGoal(
        editingId,
        title,
        targetDate,
        description
      );

      alert("Goal updated successfully!");
    } else {
      await createGoal(
        title,
        targetDate,
        description
      );

      alert("Goal created successfully!");
    }

    setTitle("");
    setDescription("");
    setTargetDate("");
    setEditingId(null);

    loadGoals();

  } catch (error: any) {
    alert(error.message);
  }
};
  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8">
          <h1 className="text-3xl font-bold mb-2">
            🎯 Goals
          </h1>

          <p className="text-gray-600 mb-8">
            Set your personal wellness goals.
          </p>

          <div className="bg-white rounded-xl shadow-lg p-8">

            {/* Goal Title */}

<div className="mb-5">
  <label className="block font-semibold mb-2">
    Goal Title
  </label>

  <input
    type="text"
    placeholder="Enter your goal"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    className="w-full border rounded-lg p-3"
  />
</div>

{/* Description */}

<div className="mb-5">
  <label className="block font-semibold mb-2">
    Description
  </label>

  <textarea
    placeholder="Enter goal description"
    value={description}
    onChange={(e) => setDescription(e.target.value)}
    className="w-full border rounded-lg p-3"
    rows={4}
  />
</div>

{/* Target Date */}

<div className="mb-6">
  <label className="block font-semibold mb-2">
    Target Date
  </label>

  <input
    type="date"
    value={targetDate}
    onChange={(e) => setTargetDate(e.target.value)}
    className="w-full border rounded-lg p-3"
  />
</div>
            <button
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
            >
              {editingId !== null ? "Update Goal" : "Save Goal"}
            </button>

            {/* Goals List */}

            <div className="mt-10">
              <h2 className="text-2xl font-bold mb-5">
                My Goals ({goals.length})
              </h2>

              {goals.length === 0 ? (
                <p className="text-gray-500">
                  No goals found.
                </p>
              ) : (
                goals.map((goal: any) => (
                  <div
                    key={goal.goal_id}
                    className="bg-gray-100 rounded-xl shadow p-5 mb-4"
                  >
                    <div className="flex justify-between items-center">

                      <div>
                        <h3 className="text-xl font-bold">
                          {goal.title}
                        </h3>

                        <p className="text-gray-600 mt-2">
                          {goal.description || "No description"}
                        </p>

                        <p className="text-gray-600 mt-2">
                          🎯 Target:
                          {" "}
                          {goal.target_date
                            ? new Date(goal.target_date).toLocaleDateString()
                            : "Not Set"}
                        </p>

                        <span className="inline-block mt-3 bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                          {goal.status}
                        </span>
                      </div>

                      <div className="flex gap-3">

                        <button
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
                          onClick={() => {
                            setEditingId(goal.goal_id);
                            setTitle(goal.title);
                            setDescription(goal.description || "");
                            setTargetDate(
                              goal.target_date
                                ? goal.target_date.substring(0, 10)
                                : ""
                            );

                            window.scrollTo({
                              top: 0,
                              behavior: "smooth",
                            });
                          }}
                        >
                          Edit
                        </button>

                        <button
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                          onClick={async () => {
                            if (!confirm("Delete this goal?")) return;

                            try {
                              await deleteGoal(goal.goal_id);
                              alert("Goal deleted successfully!");
                              loadGoals();
                            } catch (error: any) {
                              alert(error.message);
                            }
                          }}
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