"use client";

import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const handleRegister = async () => {
  try {
    const res = await fetch("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const data = await res.json();

    if (res.ok) {
      alert("Registration Successful");
    } else {
      alert(data.message);
    }
  } catch (error) {
    console.error(error);
    alert("Server Error");
  }
};

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-r from-green-100 to-blue-100">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-[450px]">

        <h1 className="text-4xl font-bold text-center text-green-600">
          Register
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Create your account
        </p>

        <div className="mt-6">
          <label className="block mb-2 font-medium">Name</label>
          <input
  type="text"
  placeholder="Enter your name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  className="w-full border rounded-lg p-3"
/>
        </div>

        <div className="mt-4">
          <label className="block mb-2 font-medium">Email</label>
          <input
  type="email"
  placeholder="Enter your email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  className="w-full border rounded-lg p-3"
/>
        </div>

        <div className="mt-4">
          <label className="block mb-2 font-medium">Password</label>

          <div className="flex border rounded-lg overflow-hidden">
            <input
  type={showPassword ? "text" : "password"}
  placeholder="Enter password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="flex-1 p-3 outline-none"
/>

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="px-4 bg-gray-200"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>
        </div>

       <button
  onClick={handleRegister}
  className="mt-6 w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
>
  Register
</button>

        <p className="text-center mt-6">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>

      </div>
    </main>
  );
}