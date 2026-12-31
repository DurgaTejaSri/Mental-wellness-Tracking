"use client";

interface MoodStat {
  mood: string;
  count: number;
}

interface Props {
  moodStats?: MoodStat[];
}

export default function MoodStatsCard({
  moodStats = [],
}: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-blue-600 mb-5">
        😊 Mood Statistics
      </h2>

      {moodStats.length === 0 ? (
        <p className="text-gray-500">
          No mood statistics available.
        </p>
      ) : (
        <div className="space-y-4">
          {moodStats.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center border-b pb-2"
            >
              <span className="font-medium text-gray-700">
                {item.mood}
              </span>

              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-semibold">
                {item.count}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}