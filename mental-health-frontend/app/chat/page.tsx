"use client";

import { useEffect, useRef, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import { sendMessage } from "../services/chatService";
import { FaRobot, FaUser, FaPaperPlane } from "react-icons/fa";

type Message ={
  sender: "user" | "bot";
  text: string;
};

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hello! 👋 I'm your AI Mental Health Assistant. How are you feeling today?",
    },
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      sender: "user",
      text: input,
    };

    setMessages((prev) => [...prev, userMessage]);

    const currentMessage = input;
    setInput("");
    setLoading(true);

    try {
      const response = await sendMessage(currentMessage);

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: response.reply,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: "Sorry, I couldn't process your request. Please try again.",
        },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="flex bg-gray-100 min-h-screen">

      <Sidebar />

      <main className="flex-1 flex flex-col">

        <Navbar />

        <div className="p-8 flex-1">

          <div className="bg-white rounded-xl shadow-lg h-[82vh] flex flex-col">

            <div className="bg-blue-600 text-white p-5 rounded-t-xl">

              <h1 className="text-3xl font-bold">
                🤖 AI Mental Health Assistant
              </h1>

              <p className="text-blue-100 mt-1">
                Ask anything related to your mental wellness.
              </p>

            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-gray-50">

              {messages.map((msg, index) => (
                <div
                  key={index}
                  className={`flex mb-5 ${
                    msg.sender === "user"
                      ? "justify-end"
                      : "justify-start"
                  }`}
                >
                  <div
                    className={`flex gap-3 max-w-[75%] ${
                      msg.sender === "user"
                        ? "flex-row-reverse"
                        : ""
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        msg.sender === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-green-600 text-white"
                      }`}
                    >
                      {msg.sender === "user" ? (
                        <FaUser />
                      ) : (
                        <FaRobot />
                      )}
                    </div>

                    <div
                      className={`rounded-xl px-5 py-3 shadow ${
                        msg.sender === "user"
                          ? "bg-blue-600 text-white"
                          : "bg-white border"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-3">

                  <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center">
                    <FaRobot />
                  </div>

                  <div className="bg-white border rounded-xl px-5 py-3 shadow">
                    AI is typing...
                  </div>

                </div>
              )}

              <div ref={bottomRef}></div>

            </div>

            <div className="border-t p-5 flex gap-4 bg-white rounded-b-xl">

              <input
                type="text"
                value={input}
                placeholder="Type your message..."
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSend();
                  }
                }}
                className="flex-1 border rounded-lg p-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                onClick={handleSend}
                disabled={loading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 rounded-lg flex items-center gap-2 transition"
              >
                <FaPaperPlane />
                Send
              </button>

            </div>

          </div>

        </div>

      </main>

    </div>
  );
}