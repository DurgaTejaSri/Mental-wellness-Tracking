"use client";

import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import {
  getJournals,
  createJournal,
  updateJournal,
  deleteJournal,
} from "../services/journalService";

export default function JournalPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [journals, setJournals] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    loadJournals();
  }, []);

  const loadJournals = async () => {
    try {
      const data = await getJournals();
      setJournals(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleSave = async () => {
    if (!title || !content) {
      alert("Please fill all fields.");
      return;
    }

    try {
      if (editingId !== null) {
        await updateJournal(editingId, title, content);
        alert("Journal updated successfully!");
      } else {
        await createJournal(title, content);
        alert("Journal created successfully!");
      }

      setTitle("");
      setContent("");
      setEditingId(null);

      loadJournals();
    } catch (error: any) {
      alert(error.message);
    }
  };

  const handleEdit = (journal: any) => {
    setEditingId(journal.journal_id);
    setTitle(journal.title);
    setContent(journal.content);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this journal?")) return;

    try {
      await deleteJournal(id);
      alert("Journal deleted successfully!");
      loadJournals();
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
            📖 Journal
          </h1>

          <p className="text-gray-600 mb-6">
            Write your daily thoughts and feelings.
          </p>

          <div className="bg-white rounded-xl shadow-lg p-8">

            {/* Title */}
            <div className="mb-5">
              <label className="block mb-2 font-semibold">
                Title
              </label>

              <input
                type="text"
                placeholder="Journal title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full border rounded-lg p-3"
              />
            </div>

            {/* Content */}
            <div className="mb-5">
              <label className="block mb-2 font-semibold">
                Content
              </label>

              <textarea
                rows={8}
                placeholder="Write your journal..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full border rounded-lg p-3"
              />
            </div>

            {/* Save / Update Button */}
            <button
              onClick={handleSave}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
            >
              {editingId !== null ? "Update Journal" : "Save Journal"}
            </button>

            {/* Previous Journals */}
            <div className="mt-10">
              <h2 className="text-2xl font-bold mb-5">
                Previous Journals
              </h2>

              {journals.length === 0 ? (
                <p className="text-gray-500">
                  No journals found.
                </p>
              ) : (
                journals.map((journal) => (
                  <div
                    key={journal.journal_id}
                    className="bg-gray-100 p-5 rounded-xl shadow mb-4"
                  >
                    <h3 className="text-xl font-bold">
                      {journal.title}
                    </h3>

                    <p className="mt-2 text-gray-700">
                      {journal.content}
                    </p>

                    <div className="flex justify-between items-center mt-4">

                      <span className="text-sm text-gray-500">
                        {new Date(
                          journal.created_at
                        ).toLocaleDateString()}
                      </span>

                      <div className="flex items-center gap-2">

                        <button
                          onClick={() => handleEdit(journal)}
                          className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-lg"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() =>
                            handleDelete(journal.journal_id)
                          }
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                        >
                          Delete
                        </button>

                        <span className="bg-green-100 text-green-700 px-3 py-2 rounded-full text-sm">
                          {journal.status}
                        </span>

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