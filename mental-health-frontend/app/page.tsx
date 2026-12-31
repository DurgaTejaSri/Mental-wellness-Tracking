import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-xl p-10 w-[500px] text-center">

        <h1 className="text-4xl font-bold text-blue-600">
          Mental Health API
        </h1>

        <p className="mt-4 text-gray-600">
          Welcome to the Mental Health Tracking System
        </p>

        <div className="mt-8 space-y-3">

          <Link href="/login">
            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 cursor-pointer">
              Login
            </button>
          </Link>

          <Link href="/register">
            <button className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 cursor-pointer">
              Register
            </button>
          </Link>

        </div>

      </div>
    </main>
  );
}