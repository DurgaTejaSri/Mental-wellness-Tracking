"use client";

type Props = {
  activity: any;
};

export default function DailyActivityCard({ activity }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">

      <h2 className="text-2xl font-bold text-blue-600 mb-4">
        📅 Daily Activity
      </h2>

      {!activity ? (
        <p className="text-gray-500">No activity found.</p>
      ) : (
        <>
          <div className="text-5xl font-bold text-green-600">
            {activity.overall_score}/10
          </div>

          <p className="mt-4 text-gray-600">
            Activity Date
          </p>

          <p className="font-semibold">
            {new Date(activity.activity_date).toLocaleDateString()}
          </p>
        </>
      )}

    </div>
  );
}