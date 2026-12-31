"use client";

type Props = {
  assessment: {
    phq9_score: number;
    gad7_score: number;
    created_at: string;
  } | null;
};

export default function AssessmentCard({ assessment }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
      <h2 className="text-2xl font-bold text-purple-600 mb-4">
        🧠 Latest Assessment
      </h2>

      {!assessment ? (
        <div className="text-center py-6">
          <p className="text-gray-500">No assessment found.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-purple-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600">PHQ-9</p>
              <p className="text-3xl font-bold text-purple-700">
                {assessment.phq9_score}
              </p>
            </div>

            <div className="bg-blue-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600">GAD-7</p>
              <p className="text-3xl font-bold text-blue-700">
                {assessment.gad7_score}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t pt-4">
            <p className="text-gray-500 text-sm">
              Last Assessment
            </p>

            <p className="font-semibold">
              {new Date(assessment.created_at).toLocaleDateString()}
            </p>
          </div>
        </>
      )}
    </div>
  );
}