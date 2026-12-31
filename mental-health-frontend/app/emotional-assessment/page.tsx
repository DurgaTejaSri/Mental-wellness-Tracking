"use client";

import { useState } from "react";
import {
  startAssessment,
  getStageQuestions,
  submitAnswer,
  completeAssessment,
} from "../services/emotionalAssessmentService";

export default function EmotionalAssessmentPage() {
  const [questions, setQuestions] = useState<any[]>([]);
  const [showQuestions, setShowQuestions] = useState(false);
  const [sessionId, setSessionId] = useState<number | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<any>(null);

  const [result, setResult] = useState<any>(null);

  const handleStartAssessment = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        alert("Please login first.");
        return;
      }

      const userId = "USR_CCF7FB9F";

      const response = await startAssessment(userId, token);

      setSessionId(response.session_id);

      const questionData = await getStageQuestions(1, token);

      setQuestions(questionData.questions);

      setShowQuestions(true);
      setCurrentQuestionIndex(0);
      setSelectedOption(null);
      setResult(null);
    } catch (err) {
      console.error(err);
      alert("Failed to start assessment.");
    }
  };

  const handleNext = async () => {
    if (!selectedOption) {
      alert("Please select an option.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token || !sessionId) return;

    const question = questions[currentQuestionIndex];

    await submitAnswer(
      {
        session_id: sessionId,
        stage: 1,
        question: question.question,
        answer: selectedOption.text,
        score: selectedOption.score,
      },
      token
    );

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(null);
    } else {
      const response = await completeAssessment(sessionId, token);

      setResult(response);

      setShowQuestions(false);
    }
  };

  const question = questions[currentQuestionIndex];

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">

      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-2xl">

        <h1 className="text-3xl font-bold text-center mb-6">
          Emotional Assessment
        </h1>

        {!showQuestions && !result && (
          <div className="text-center">

            <button
              onClick={handleStartAssessment}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg"
            >
              Start Assessment
            </button>

          </div>
        )}

        {showQuestions && question && (
          <div>

            <h2 className="text-xl font-bold mb-6">
              Question {currentQuestionIndex + 1} of {questions.length}
            </h2>

            <p className="text-lg mb-6">
              {question.question}
            </p>

            {question.options.map((option: any, index: number) => (

              <label
                key={index}
                className="block border rounded-lg p-3 mb-3 cursor-pointer hover:bg-gray-100"
              >

                <input
                  type="radio"
                  className="mr-3"
                  checked={selectedOption === option}
                  onChange={() => setSelectedOption(option)}
                />

                {option.text}

              </label>

            ))}

            <button
              onClick={handleNext}
              className="mt-6 bg-green-600 text-white px-6 py-3 rounded-lg"
            >
              {currentQuestionIndex === questions.length - 1
                ? "Finish Assessment"
                : "Next"}
            </button>

          </div>
        )}

        {result && (

          <div className="text-center">

            <h2 className="text-2xl font-bold text-green-600 mb-6">
              Assessment Completed
            </h2>

            <p className="text-lg mb-3">
              <strong>Total Score:</strong> {result.totalScore}
            </p>

            <p className="text-lg mb-3">
              <strong>Risk Level:</strong> {result.riskLevel}
            </p>

            <p className="text-lg">
              <strong>Recommendation:</strong>
              <br />
              {result.recommendation}
            </p>

          </div>

        )}

      </div>

    </div>
  );
}