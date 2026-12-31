"use client";

type Props = {
  reminder: {
    total: number;
    pending: number;
  } | null;
};

export default function ReminderCard({ reminder }: Props) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition">
      <h2 className="text-2xl font-bold text-orange-600 mb-4">
        ⏰ Reminders
      </h2>

      {!reminder ? (
        <div className="text-center py-6">
          <p className="text-gray-500">No reminders found.</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-green-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-3xl font-bold text-green-700">
                {reminder.total}
              </p>
            </div>

            <div className="bg-red-50 rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600">Pending</p>
              <p className="text-3xl font-bold text-red-700">
                {reminder.pending}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t pt-4">
            <p className="text-gray-500 text-sm">
              Keep up with your scheduled reminders to maintain your wellness routine.
            </p>
          </div>
        </>
      )}
    </div>
  );
}