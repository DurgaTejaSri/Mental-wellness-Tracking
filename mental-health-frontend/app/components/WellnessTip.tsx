"use client";

import { useState } from "react";

const tips = [
  "😊 Take a 10-minute walk today.",
  "💧 Drink at least 8 glasses of water.",
  "😴 Get 7-8 hours of quality sleep.",
  "🧘 Practice deep breathing for 5 minutes.",
  "📖 Write one positive thing in your journal.",
  "🌞 Spend some time in natural sunlight.",
  "🎵 Listen to your favorite relaxing music.",
  "📞 Talk to a friend or family member today.",
  "🍎 Eat a healthy meal today.",
  "💙 Be kind to yourself today."
];

export default function WellnessTip() {
  const [tip, setTip] = useState(
    tips[Math.floor(Math.random() * tips.length)]
  );

  const nextTip = () => {
    let random = Math.floor(Math.random() * tips.length);

    while (tips[random] === tip) {
      random = Math.floor(Math.random() * tips.length);
    }

    setTip(tips[random]);
  };

  return (
    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-4">
        🌿 Daily Wellness Tip
      </h2>

      <p className="text-lg leading-8 mb-6">
        {tip}
      </p>

      <button
        onClick={nextTip}
        className="bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg hover:bg-gray-100 transition"
      >
        Next Tip
      </button>
    </div>
  );
}