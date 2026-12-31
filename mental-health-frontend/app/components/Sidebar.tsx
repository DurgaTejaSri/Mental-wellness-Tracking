"use client";

import Link from "next/link";
import { useState } from "react";
import {
  FaHome,
  FaSmile,
  FaBook,
  FaBullseye,
  FaCalendarCheck,
  FaHeartbeat,
  FaBell,
  FaRobot,
  FaUserCircle,
  FaBars,
  FaTimes,
} from "react-icons/fa";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* ==============================
          MOBILE TOP BAR
      ============================== */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-[9998] h-16 bg-blue-700 text-white flex items-center justify-between px-4 shadow-lg">
        
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="text-2xl p-2"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        <h1 className="text-lg font-bold truncate">
          Wellness Tracking
        </h1>

        <div className="w-8" />
      </div>

      {/* ==============================
          MOBILE OVERLAY
      ============================== */}
      {isOpen && (
        <div
          className="md:hidden fixed inset-0 bg-black/40 z-[9998]"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* ==============================
          SIDEBAR
      ============================== */}
      <aside
        className={`
          fixed md:sticky
          top-0 left-0
          z-[9999]
          w-72
          min-h-screen
          bg-blue-700
          text-white
          shadow-lg
          transition-transform
          duration-300
          ease-in-out
          md:translate-x-0
          ${
            isOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0"
          }
        `}
      >

        {/* Logo */}
        <div className="p-6 border-b border-blue-600">
          <h1 className="text-2xl font-bold leading-tight">
            User Wellness Tracking System
          </h1>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col p-4 space-y-2">

          <Link
            href="/dashboard"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600 transition duration-200"
          >
            <FaHome className="text-lg" />
            <span>Dashboard</span>
          </Link>

          <Link
            href="/mood"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600 transition duration-200"
          >
            <FaSmile className="text-lg" />
            <span>Mood Tracker</span>
          </Link>

          <Link
            href="/journal"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600 transition duration-200"
          >
            <FaBook className="text-lg" />
            <span>Journal</span>
          </Link>

          <Link
            href="/goals"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600 transition duration-200"
          >
            <FaBullseye className="text-lg" />
            <span>Goals</span>
          </Link>

          <Link
            href="/daily-activity"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600 transition duration-200"
          >
            <FaCalendarCheck className="text-lg" />
            <span>Daily Activity</span>
          </Link>

          <Link
            href="/assessment"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600 transition duration-200"
          >
            <FaHeartbeat className="text-lg" />
            <span>Assessment</span>
          </Link>

          <Link
            href="/reminders"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600 transition duration-200"
          >
            <FaBell className="text-lg" />
            <span>Reminders</span>
          </Link>

          <Link
            href="/chat"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600 transition duration-200"
          >
            <FaRobot className="text-lg" />
            <span>AI Chat</span>
          </Link>

          <Link
            href="/profile"
            onClick={() => setIsOpen(false)}
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-600 transition duration-200"
          >
            <FaUserCircle className="text-lg" />
            <span>Profile</span>
          </Link>

        </nav>
      </aside>
    </>
  );
}