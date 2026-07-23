"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function AITutorPage() {
  const searchParams = useSearchParams();

  const courseId = searchParams.get("course_id");
  const chapterId = searchParams.get("chapter_id");

  const [question, setQuestion] = useState("");

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "👋 Hello! I'm StudyBuddy AI. Ask me anything from your uploaded PDF.",
    },
  ]);

  const [loading, setLoading] = useState(false);

  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const clearChat = () => {
    setMessages([
      {
        role: "assistant",
        content:
          "👋 Hello! I'm StudyBuddy AI. Ask me anything from your uploaded PDF.",
      },
    ]);
  };

  const askAI = async () => {
    if (!question.trim()) return;

    const userQuestion = question;

    setMessages((prev) => [
      ...prev,
      {
        role: "user",
        content: userQuestion,
      },
    ]);

    setQuestion("");

    try {
      setLoading(true);

      const response = await fetch("http://localhost:8000/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: userQuestion,
        }),
      });

      const data = await response.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: response.ok
            ? data.answer
            : data.detail || "Something went wrong.",
        },
      ]);
    } catch (error) {
      console.log(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Unable to connect to the server.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">

      <div className="mx-auto max-w-5xl p-6">

        <div className="mb-6 flex items-center justify-between">

          <button
            onClick={() => window.history.back()}
            className="rounded-lg bg-gray-800 px-5 py-2 text-white transition hover:bg-gray-700"
          >
            ← Back
          </button>

          <button
            onClick={clearChat}
            className="rounded-lg bg-red-500 px-5 py-2 text-white transition hover:bg-red-600"
          >
            🗑 Clear Chat
          </button>

        </div>

        <div className="overflow-hidden rounded-2xl bg-white shadow-xl">

          <div className="border-b bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">

            <h1 className="text-3xl font-bold">
              🤖 StudyBuddy AI
            </h1>

            <p className="mt-2 text-blue-100">
              Ask questions from your uploaded PDF
            </p>

            <div className="mt-4 flex gap-6 text-sm">

              <span>
                <b>Course:</b> {courseId}
              </span>

              <span>
                <b>Chapter:</b> {chapterId}
              </span>

            </div>

          </div>

          <div className="h-[500px] overflow-y-auto bg-gray-50 p-6 space-y-5">
                      {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.role === "user"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`flex max-w-[80%] items-end gap-3 ${
                    msg.role === "user"
                      ? "flex-row-reverse"
                      : "flex-row"
                  }`}
                >
                  {/* Avatar */}

                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full text-lg font-bold ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-emerald-500 text-white"
                    }`}
                  >
                    {msg.role === "user" ? "👤" : "🤖"}
                  </div>

                  {/* Bubble */}

                  <div
                    className={`rounded-2xl px-5 py-4 shadow-md ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white"
                        : "bg-white border border-gray-200 text-gray-800"
                    }`}
                  >
                    <p
                      className={`mb-2 text-xs font-semibold uppercase tracking-wide ${
                        msg.role === "user"
                          ? "text-blue-100"
                          : "text-gray-500"
                      }`}
                    >
                      {msg.role === "user"
                        ? "You"
                        : "StudyBuddy AI"}
                    </p>

                    <p className="whitespace-pre-wrap leading-7">
                      {msg.content}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">

                <div className="flex items-end gap-3">

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-500 text-white">
                    🤖
                  </div>

                  <div className="rounded-2xl border bg-white px-5 py-4 shadow">

                    <p className="mb-2 text-xs font-semibold uppercase text-gray-500">
                      StudyBuddy AI
                    </p>

                    <div className="flex items-center gap-2">

                      <div className="h-2 w-2 animate-bounce rounded-full bg-gray-500"></div>

                      <div className="h-2 w-2 animate-bounce rounded-full bg-gray-500 [animation-delay:0.2s]"></div>

                      <div className="h-2 w-2 animate-bounce rounded-full bg-gray-500 [animation-delay:0.4s]"></div>

                    </div>

                  </div>

                </div>

              </div>
            )}

            <div ref={bottomRef}></div>

          </div>
                    <div className="border-t bg-white p-5">

            <div className="flex items-end gap-4">

              <textarea
                rows={3}
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="💬 Ask anything from this chapter..."
                className="flex-1 resize-none rounded-xl border border-gray-300 p-4 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    askAI();
                  }
                }}
              />

              <button
                onClick={askAI}
                disabled={loading}
                className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-2xl text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-gray-400"
              >
                ➤
              </button>

            </div>

            <p className="mt-3 text-center text-sm text-gray-500">
              Press <b>Enter</b> to send • <b>Shift + Enter</b> for a new line
            </p>

          </div>
                  </div>

      </div>

    </div>
  );
}