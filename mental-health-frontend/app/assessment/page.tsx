"use client";

import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import {
  getQuestionnaire,
  submitQuestionnaire,
} from "../services/assessmentService";

export default function AssessmentPage() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [answers, setAnswers] = useState<any>({});
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    loadQuestions();
  }, []);

  async function loadQuestions() {
    try {
      const data = await getQuestionnaire();
      setQuestions(data.questions || data);
    } catch (err) {
      console.error(err);
      alert("Unable to load questionnaire");
    } finally {
      setLoading(false);
    }
  }

  function handleChange(questionId: number, value: string) {
    setAnswers((prev: any) => ({
      ...prev,
      [questionId]: value,
    }));
  }

  async function handleSubmit() {
    const body = {
      duration: answers[1],
      mood: answers[2],
      sleepHours: answers[3],
      energy: Number(answers[4]),
      stress: answers[5],
    };

    try {
      const response = await submitQuestionnaire(body);

      // Save the result so it is shown on the page
      setResult(response);

      alert("Assessment submitted successfully!");

      setAnswers({});
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Submission failed");
    }
  }

  if (loading) {
    return <h1 className="p-10 text-xl">Loading...</h1>;
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8">
          <h1 className="text-3xl font-bold mb-2">
            🧠 Mental Health Assessment
          </h1>

          <p className="text-gray-600 mb-8">
            Answer all questions honestly.
          </p>

          <div className="bg-white rounded-xl shadow-lg p-8">
            {questions.length === 0 ? (
              <p>No questions found.</p>
            ) : (
              questions.map((question: any) => (
                <div
                  key={question.id}
                  className="mb-8 border-b pb-5"
                >
                  <h3 className="font-semibold text-lg mb-4">
                    {question.question}
                  </h3>

                  <div className="flex flex-wrap gap-4">
                    {question.options.map(
                      (option: string, index: number) => (
                        <label
                          key={index}
                          className="flex items-center gap-2 cursor-pointer"
                        >
                          <input
                            type="radio"
                            name={`question-${question.id}`}
                            value={option}
                            checked={answers[question.id] === option}
                            onChange={() =>
                              handleChange(question.id, option)
                            }
                          />

                          <span>{option}</span>
                        </label>
                      )
                    )}
                  </div>
                </div>
              ))
            )}

            <div className="mt-8">
              <button
                onClick={handleSubmit}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
              >
                Submit Assessment
              </button>
            </div>

            {/* Assessment Result */}
            {result && (
              <div className="mt-10 bg-green-100 border border-green-300 rounded-lg p-6">
                <h2 className="text-2xl font-bold text-green-700 mb-4">
                  Assessment Result
                </h2>

                <p className="mb-2">
                  <strong>Score:</strong> {result.score}
                </p>

                <p className="mb-2">
                  <strong>Risk Level:</strong> {result.risk}
                </p>

                <p>
                  <strong>Recommendation:</strong>
                </p>

                <p className="mt-2 text-gray-700">
                  {result.recommendation}
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}