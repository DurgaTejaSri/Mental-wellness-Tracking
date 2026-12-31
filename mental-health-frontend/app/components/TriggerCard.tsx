"use client";

interface Trigger {
  trigger_id: number;
  mood: string;
  trigger_type: string;
  description: string;
  intensity: number;
  status: string;
  created_at: string;
}

interface Props {
  triggers: Trigger[];
}

export default function TriggerCard({ triggers = [] }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold text-red-600 mb-5">
        ⚡ Today's Emotional Triggers
      </h2>

      {triggers.length === 0 ? (
        <p className="text-gray-500">
          No triggers recorded today.
        </p>
      ) : (
        <div className="space-y-4">
          {triggers.map((trigger) => (
            <div
              key={trigger.trigger_id}
              className="border rounded-lg p-4 bg-red-50"
            >
              <p>
                <strong>Emotion:</strong> {trigger.mood}
              </p>

              <p>
                <strong>Trigger Type:</strong> {trigger.trigger_type}
              </p>

              <p>
                <strong>Description:</strong> {trigger.description}
              </p>

              <p>
                <strong>Intensity:</strong> {trigger.intensity}/10
              </p>

              <p>
                <strong>Status:</strong> {trigger.status}
              </p>

              <p className="text-gray-500 text-sm mt-2">
                {new Date(trigger.created_at).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}