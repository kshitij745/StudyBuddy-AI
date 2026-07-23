"use client";

import "./quiz.css";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  FaArrowLeft,
  FaBolt,
  FaCheckCircle,
  FaQuestionCircle,
} from "react-icons/fa";

export default function QuizClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const courseId = searchParams.get("course_id");
  const chapterId = searchParams.get("chapter_id");

  const [quiz, setQuiz] = useState([]);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  const generateQuiz = async () => {
    setLoading(true);

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8000/generate-quiz",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            course_id: Number(courseId),
            chapter_id: Number(chapterId),
          }),
        }
      );

      const data = await response.json();

      if (response.ok && Array.isArray(data.quiz)) {
        setQuiz(data.quiz);
      } else {
        setQuiz([]);
        alert("Invalid quiz data received.");
      }
    } catch (error) {
      console.log(error);
      alert("Failed to generate quiz.");
    }

    setLoading(false);
  };

  const submitQuiz = async () => {
  let total = 0;

  quiz.forEach((q, index) => {
    if (answers[index] === q.answer) {
      total++;
    }
  });

  const percentage =
    quiz.length > 0
      ? Math.round((total / quiz.length) * 100)
      : 0;

  setScore(total);
  setSubmitted(true);

  try {
    const token = localStorage.getItem("token");

    await fetch("http://localhost:8000/quiz-result", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        course_id: Number(courseId),
        chapter_id: Number(chapterId),
        score: total,
        total_questions: quiz.length,
        percentage: percentage,
      }),
    });

    console.log("Quiz Result Saved Successfully");
  } catch (error) {
    console.log("Failed to save quiz result", error);
  }
 };

  return (
    <div className="quiz-page">

      <button
        className="back-btn"
        onClick={() => router.back()}
      >
        <FaArrowLeft />
        Back
      </button>

      <div className="quiz-header">
        <h1>
          <FaBolt />
          AI Quiz Generator
        </h1>

        <p>
          Test your knowledge with AI-generated questions.
        </p>
      </div>
            {quiz.length === 0 ? (

        <div className="quiz-start-card">

          <FaQuestionCircle className="quiz-icon" />

          <h2>Ready to Begin?</h2>

          <p>
            Click the button below to generate your AI-powered quiz.
          </p>

          <button
            className="generate-btn"
            onClick={generateQuiz}
            disabled={loading}
          >
            {loading
              ? "Generating Quiz..."
              : "Generate Quiz"}
          </button>

        </div>

      ) : (

        <>

          <div className="quiz-progress">

            <div className="progress-text">
              Questions: {quiz.length}
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: submitted
                    ? "100%"
                    : `${
                        (Object.keys(answers).length /
                          quiz.length) *
                        100
                      }%`,
                }}
              />
            </div>

          </div>

          {quiz.map((q, index) => (

            <div
              key={index}
              className="question-card"
            >

              <h3>
                Question {index + 1}
              </h3>

              <h2>{q.question}</h2>

              <div className="options">
                                {(Array.isArray(q.options) ? q.options : []).map(
                  (option, i) => (

                    <label
                      key={i}
                      className={`option-card ${
                        answers[index] === option
                          ? "selected-option"
                          : ""
                      }`}
                    >

                      <input
                        type="radio"
                        name={`question-${index}`}
                        value={option}
                        disabled={submitted}
                        checked={answers[index] === option}
                        onChange={() =>
                          setAnswers((prev) => ({
                            ...prev,
                            [index]: option,
                          }))
                        }
                      />

                      <span>{option}</span>

                    </label>

                  )
                )}

                {submitted && (

                  <div className="correct-answer">

                    <FaCheckCircle />

                    <span>
                      Correct Answer: <b>{q.answer}</b>
                    </span>

                  </div>

                )}

              </div>

            </div>

          ))}

          {!submitted ? (

            <button
              className="submit-btn"
              onClick={submitQuiz}
            >
              Submit Quiz
            </button>

          ) : (
                        <div className="score-card">

              <h2>🎉 Quiz Completed!</h2>

              <div className="score-circle">
                {score} / {quiz.length}
              </div>

              <h3>
                Percentage:{" "}
                {quiz.length > 0
                  ? Math.round((score / quiz.length) * 100)
                  : 0}
                %
              </h3>

              <button
                className="generate-btn"
                onClick={() => {
                  setQuiz([]);
                  setAnswers({});
                  setSubmitted(false);
                  setScore(0);
                }}
              >
                Generate New Quiz
              </button>

            </div>

          )}

        </>

      )}

    </div>
              )}
