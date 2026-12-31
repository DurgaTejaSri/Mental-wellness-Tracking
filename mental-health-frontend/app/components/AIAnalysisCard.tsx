"use client";

interface Props {
  analysis: any;
}

export default function AIAnalysisCard({ analysis }: Props) {
  if (!analysis) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-blue-600">
          🤖 AI Emotional Analysis
        </h2>

        <p className="mt-4 text-gray-500">
          No AI analysis available.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-2xl font-bold text-blue-600 mb-5">
        🤖 AI Emotional Analysis
      </h2>

      <div className="space-y-4">

        <div className="bg-blue-50 rounded-lg p-4">
          <h3 className="font-bold text-blue-700">
            📋 Emotional Summary
          </h3>

          <p>{analysis.summary}</p>
        </div>

        <div className="bg-red-50 rounded-lg p-4">
          <h3 className="font-bold text-red-700">
            ⚠ Possible Cause
          </h3>

          <p>{analysis.possibleCause}</p>
        </div>

        <div className="bg-green-50 rounded-lg p-4">
          <h3 className="font-bold text-green-700">
            💪 Coping Strategy
          </h3>

          <p>{analysis.coping_strategy}</p>
        </div>

        <div className="bg-yellow-50 rounded-lg p-4">
          <h3 className="font-bold text-yellow-700">
            🧘 Relaxation Exercise
          </h3>

          <p>{analysis.relaxation_exercise}</p>
        </div>

        <div className="bg-purple-50 rounded-lg p-4">
          <h3 className="font-bold text-purple-700">
            🎯 Improvement Goal
          </h3>

          <p>{analysis.improvement_goal}</p>
        </div>

      </div>

    </div>
  );
}