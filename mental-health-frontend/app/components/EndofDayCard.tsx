"use client";

interface Props {
  checkin: any;
}

export default function EndOfDayCard({ checkin }: Props) {
  if (!checkin) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-bold text-purple-600">
          🌙 End-of-Day Check-In
        </h2>

        <p className="mt-4 text-gray-500">
          No End-of-Day Check-In Available.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-6">

      <h2 className="text-2xl font-bold text-purple-600 mb-5">
        🌙 End-of-Day Check-In
      </h2>

      <div className="space-y-3">

        <p>
          <strong>😊 Overall Mood:</strong>{" "}
          {checkin.overallMood}
        </p>

        <p>
          <strong>😔 Most Difficult Moment:</strong>{" "}
          {checkin.difficultMoment}
        </p>

        <p>
          <strong>⚡ Strongest Emotional Trigger:</strong>{" "}
          {checkin.strongestTrigger}
        </p>

        <p>
          <strong>💪 Response Taken:</strong>{" "}
          {checkin.response}
        </p>

        <p>
          <strong>❤️ What Helped:</strong>{" "}
          {checkin.helped}
        </p>

        <p>
          <strong>🎯 Tomorrow's Goal:</strong>{" "}
          {checkin.tomorrowGoal}
        </p>

      </div>

    </div>
  );
}