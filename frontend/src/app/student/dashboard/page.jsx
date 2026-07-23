"use client";

import "./dashboard.css";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function StudentDashboard() {
  const router = useRouter();

  const [totalCourses, setTotalCourses] = useState(0);
  const [completedChapters, setCompletedChapters] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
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

      let totalChapters = 0;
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

        totalChapters += chapters.length;
      }

      if (totalChapters > 0) {
        setProgress(
          Math.round(
            (completed.length / totalChapters) * 100
          )
        );
      } else {
        setProgress(0);
      }

    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="student-dashboard">

      <div className="dashboard-header">

        <div>
          <h1>🎓 Student Dashboard</h1>
          <p>Welcome back to StudyBuddy AI</p>
        </div>

        <button
          className="primary-btn"
          onClick={() => router.push("/student/courses")}
        >
          📚 Browse Courses
        </button>

      </div>

      <div className="dashboard-cards">

        <div className="dashboard-card blue">
          <div className="card-icon">📚</div>

          <div>
            <h4>Enrolled Courses</h4>
            <h2>{totalCourses}</h2>
          </div>
        </div>

        <div className="dashboard-card green">
          <div className="card-icon">✅</div>

          <div>
            <h4>Completed Chapters</h4>
            <h2>{completedChapters}</h2>
          </div>
        </div>

        <div className="dashboard-card orange">
          <div className="card-icon">📈</div>

          <div>
            <h4>Overall Progress</h4>
            <h2>{progress}%</h2>
          </div>
        </div>

      </div>
            <div className="progress-section">

        <div className="progress-header">
          <span>Learning Progress</span>
          <span>{progress}%</span>
        </div>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{
              width: `${progress}%`,
            }}
          ></div>
        </div>

      </div>

      <div className="quick-actions">

        <h2>Quick Actions</h2>

        <div className="action-grid">

          <button
            onClick={() => router.push("/student/courses")}
          >
            📚 My Courses
          </button>

          <button
            onClick={() => router.push("/student/progress")}
          >
            📈 My Progress
          </button>

          <button
            onClick={() => router.push("/student/quiz")}
          >
            📝 Take Quiz
          </button>

        </div>

      </div>
          </div>
  );
}