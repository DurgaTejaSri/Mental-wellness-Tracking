"use client";

interface Trend {
  date: string;
  entries: number;
  averageIntensity: number;
}

interface Props {
  trend?: Trend[];
}

export default function MoodTrendCard({
  trend = [],
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-green-600 mb-5">
        📈 Weekly Mood Trend
      </h2>

      {trend.length === 0 ? (
        <p className="text-gray-500">
          No mood trend available.
        </p>
      ) : (
        <div className="space-y-4">
          {trend.map((item, index) => (
            <div
              key={index}
              className="border rounded-lg p-4 bg-green-50"
            >
              <p>
                <strong>📅 Date:</strong>{" "}
                {new Date(item.date).toLocaleDateString()}
              </p>

              <p>
                <strong>📝 Entries:</strong> {item.entries}
              </p>

              <p>
                <strong>😊 Average Intensity:</strong>{" "}
                {item.averageIntensity}/10
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}