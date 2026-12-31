"use client";

interface Goal {
  goal_id: number;
  title: string;
  description: string;
  status: string;
  target_date: string;
}

interface Props {
  goals?: Goal[];
}

export default function RecentGoalsCard({
  goals = [],
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-purple-600 mb-5">
        🎯 Recent Goals
      </h2>

      {goals.length === 0 ? (
        <p className="text-gray-500">
          No goals found.
        </p>
      ) : (
        <div className="space-y-4">
          {goals.map((goal) => (
            <div
              key={goal.goal_id}
              className="border rounded-lg p-4 bg-purple-50"
            >
              <h3 className="font-bold text-lg">
                {goal.title}
              </h3>

              <p className="text-gray-700 mt-1">
                {goal.description}
              </p>

              <div className="flex justify-between mt-3">

                <span
                  className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    goal.status === "Completed"
                      ? "bg-green-100 text-green-700"
                      : "bg-yellow-100 text-yellow-700"
                  }`}
                >
                  {goal.status}
                </span>

                <span className="text-gray-500 text-sm">
                  📅 {new Date(goal.target_date).toLocaleDateString()}
                </span>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}