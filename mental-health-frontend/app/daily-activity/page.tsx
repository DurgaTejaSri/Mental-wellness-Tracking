"use client";

import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import {
  getQuestions,
  getActivities,
  createActivity,
} from "../services/dailyActivityService";

export default function DailyActivityPage() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [activities, setActivities] = useState<any[]>([]);
  const [answers, setAnswers] = useState<{ [key: number]: string }>({});

  useEffect(() => {
    loadQuestions();
    loadActivities();
  }, []);

  const loadQuestions = async () => {
    try {
      const data = await getQuestions();
      setQuestions(data);
    } catch (error) {
      console.error(error);
    }
  };

  const loadActivities = async () => {
    try {
      const data = await getActivities();
      setActivities(data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleOptionChange = (
    questionId: number,
    answer: string
  ) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length !== questions.length) {
      alert("Please answer all questions.");
      return;
    }

    const formattedAnswers = questions.map((q) => ({
      question_id: q.id,
      answer: answers[q.id],
    }));

    try {
      await createActivity(formattedAnswers);

      alert("Daily Activity Submitted Successfully!");

      setAnswers({});

      loadActivities();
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
            📅 Daily Activity
          </h1>

          <p className="text-gray-600 mb-8">
            Complete your daily wellness check.
          </p>

          <div className="bg-white rounded-xl shadow-lg p-8">

            {questions.map((question) => (

              <div
                key={question.id}
                className="mb-8 border-b pb-6"
              >
                <h2 className="text-lg font-semibold mb-4">
                  {question.question}
                </h2>

                <div className="grid grid-cols-2 gap-3">

                  {question.options.map((option: string) => (

                    <label
                      key={option}
                      className="flex items-center gap-3 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name={`question-${question.id}`}
                        value={option}
                        checked={answers[question.id] === option}
                        onChange={() =>
                          handleOptionChange(
                            question.id,
                            option
                          )
                        }
                      />

                      {option}

                    </label>

                  ))}

                </div>

              </div>

            ))}

            <button
              onClick={handleSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg"
            >
              Submit Activity
            </button>

          </div>

          <div className="mt-10">

            <h2 className="text-2xl font-bold mb-6">
              Activity History
            </h2>

            {activities.length === 0 ? (

              <p className="text-gray-500">
                No Activities Found.
              </p>

            ) : (

              activities.map((activity) => (

                <div
                  key={activity.activity_id}
                  className="bg-white rounded-xl shadow-lg p-6 mb-5"
                >

                  <div className="flex justify-between items-center mb-4">

                    <div>

                      <h3 className="text-xl font-bold">
                        📅{" "}
                        {new Date(
                          activity.activity_date
                        ).toLocaleDateString()}
                      </h3>

                      <p className="text-gray-500">
                        Created :
                        {" "}
                        {new Date(
                          activity.created_at
                        ).toLocaleString()}
                      </p>

                    </div>

                    <div className="bg-green-100 text-green-700 px-5 py-2 rounded-full font-semibold">
                      ⭐ {activity.overall_score}
                    </div>

                  </div>

                  <div className="border-t pt-4">

                    <h4 className="font-bold mb-3">
                      Answers
                    </h4>

                    {activity.answers.map(
                      (
                        ans: any,
                        index: number
                      ) => (

                        <div
                          key={index}
                          className="flex justify-between py-2 border-b"
                        >

                          <span>
                            Question {ans.question_id}
                          </span>

                          <span className="font-medium text-blue-600">
                            {ans.answer}
                          </span>

                        </div>

                      )
                    )}

                  </div>

                </div>

              ))

            )}

          </div>

        </div>

      </div>

    </div>
  );
}