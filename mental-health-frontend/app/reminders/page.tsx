"use client";

import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

export default function RemindersPage() {
  const [reminders, setReminders] = useState<any[]>([]);
  const [title, setTitle] = useState("");
  const [reminderDate, setReminderDate] = useState("");

  useEffect(() => {
    fetchReminders();
  }, []);

  // ================= FETCH REMINDERS =================
  const fetchReminders = async () => {
    try {
      const token = localStorage.getItem("token");

      console.log("TOKEN:", token);

      const res = await fetch("http://localhost:3000/api/reminders", {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("STATUS:", res.status);

      const text = await res.text();

      console.log("RAW RESPONSE:", text);

      if (!res.ok) {
        alert("Backend Error: " + text);
        return;
      }

      const data = JSON.parse(text);

      console.log("DATA:", data);

      setReminders(data.reminders || []);
    } catch (err) {
      console.error("Fetch Error:", err);
      alert("Something went wrong.");
    }
  };

  // ================= ADD REMINDER =================
  const addReminder = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:3000/api/reminders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          reminderDate,
        }),
      });

      const text = await res.text();

      console.log("ADD RESPONSE:", text);

      if (!res.ok) {
        alert(text);
        return;
      }

      const data = JSON.parse(text);

      alert(data.message || "Reminder added successfully.");

      setTitle("");
      setReminderDate("");

      fetchReminders();
    } catch (err) {
      console.error(err);
      alert("Failed to add reminder.");
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8">
          <h1 className="text-3xl font-bold mb-6">
            ⏰ Reminders
          </h1>

          {/* Add Reminder */}
          <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
            <input
              type="text"
              placeholder="Reminder title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border rounded-lg p-3 mb-4"
            />

            <input
              type="datetime-local"
              value={reminderDate}
              onChange={(e) => setReminderDate(e.target.value)}
              className="w-full border rounded-lg p-3 mb-4"
            />

            <button
              onClick={addReminder}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg"
            >
              Add Reminder
            </button>
          </div>

          {/* Reminder History */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4">
              Reminder History
            </h2>

            {reminders.length === 0 ? (
              <p>No reminders found.</p>
            ) : (
              reminders.map((item: any) => (
                <div
                  key={item.reminder_id}
                  className="border-b py-4"
                >
                  <h3 className="font-semibold text-lg">
                    {item.title}
                  </h3>

                  <p>
                    <strong>Date:</strong>{" "}
                    {new Date(item.reminder_date).toLocaleDateString()}
                  </p>

                  <p>
                    <strong>Time:</strong> {item.reminder_time}
                  </p>

                  <p>
                    <strong>Status:</strong> {item.status}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}