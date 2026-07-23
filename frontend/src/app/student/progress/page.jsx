"use client";

import "./progress.css";
import { useEffect, useState } from "react";

export default function StudentProgress() {
  const [totalCourses, setTotalCourses] = useState(0);
  const [completedChapters, setCompletedChapters] = useState(0);
  const [totalChapters, setTotalChapters] = useState(0);
  const [progress, setProgress] = useState(0);

  const [quizzesAttempted, setQuizzesAttempted] = useState(0);
  const [quizzesPassed, setQuizzesPassed] = useState(0);

  useEffect(() => {
    loadProgress();
  }, []);

  const loadProgress = async () => {
    try {
      const token = localStorage.getItem("token");

      // Enrolled Courses
      const enrolledResponse = await fetch(
        "http://localhost:8000/my-courses",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const enrolledCourses = await enrolledResponse.json();

      setTotalCourses(enrolledCourses.length);

      // Completed Chapters
      const progressResponse = await fetch(
        "http://localhost:8000/progress",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const completed = await progressResponse.json();

      setCompletedChapters(completed.length);

      // Total Chapters
      let total = 0;

      for (const course of enrolledCourses) {
        const chapterResponse = await fetch(
          `http://localhost:8000/courses/${course.course_id}/chapters`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const chapters = await chapterResponse.json();

        total += chapters.length;
      }

      setTotalChapters(total);

      if (total > 0) {
        setProgress(
          Math.round((completed.length / total) * 100)
        );
      } else {
        setProgress(0);
      }

      // Quiz Results
      const quizResponse = await fetch(
        "http://localhost:8000/quiz-result",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const quizResults = await quizResponse.json();

      setQuizzesAttempted(quizResults.length);

      const passed = quizResults.filter(
        (quiz) => quiz.percentage >= 40
      ).length;

      setQuizzesPassed(passed);

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="progress-container">
      <h1>Student Progress Dashboard</h1>

      <p className="subtitle">
        Track your learning journey and stay motivated!
      </p>

      <div className="stats-grid">

        <div className="card">
          <h2>📚</h2>
          <h3>Total Enrolled Courses</h3>
          <p>{totalCourses}</p>
        </div>

        <div className="card">
          <h2>✅</h2>
          <h3>Completed Chapters</h3>
          <p>
            {completedChapters} / {totalChapters}
          </p>
        </div>

        <div className="card">
          <h2>📝</h2>
          <h3>Quiz Statistics</h3>
          <p>
            {quizzesPassed} Passed / {quizzesAttempted} Attempted
          </p>
        </div>

        <div className="card">
          <h2>📊</h2>
          <h3>Overall Progress</h3>
          <p>{progress}%</p>
        </div>

      </div>

      <div className="progress-box">

        <h2>Learning Progress</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        <p className="percentage">
          {progress}% Completed
        </p>

      </div>

      <div className="motivation">

        <h2>🎯 Keep Learning!</h2>

        <p>
          Every chapter you complete brings you one step closer to mastering
          your course. Stay consistent and keep growing!
        </p>

      </div>

    </div>
  );
}