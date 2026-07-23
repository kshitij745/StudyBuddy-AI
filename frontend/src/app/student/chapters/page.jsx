"use client";

import "./chapters.css";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

import {
  FaBookOpen,
  FaArrowLeft,
  FaFilePdf,
  FaRobot,
  FaCheckCircle,
  FaClipboardList,
} from "react-icons/fa";

export default function StudentChapters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const courseId = searchParams.get("course_id");

  const [chapters, setChapters] = useState([]);

  useEffect(() => {
    if (courseId) {
      fetchChapters();
    }
  }, [courseId]);

  const fetchChapters = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8000/chapters?course_id=${courseId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setChapters(data);
      } else {
        alert(data.detail);
        setChapters([]);
        router.push("/student/courses");
      }
    } catch (error) {
      console.log(error);
      alert("Failed to load chapters");
    }
  };

  const openNotes = async (chapterId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8000/pdf-notes/${chapterId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        window.open(
          `http://localhost:8000/uploads/${data.file_name}`,
          "_blank"
        );
      } else {
        alert(data.detail);
      }
    } catch (error) {
      console.log(error);
      alert("Unable to open notes");
    }
  };
    const markCompleted = async (chapterId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8000/progress/${chapterId}`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("✅ Chapter marked as completed");
      } else {
        alert(data.detail);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="student-chapters-page">

      <div className="chapter-header">

        <button
          className="back-btn"
          onClick={() => router.back()}
        >
          <FaArrowLeft />
          Back
        </button>

        <h1>
          <FaBookOpen />
          Course Chapters
        </h1>

        <p>
          Read notes, complete chapters, practice quizzes and ask AI.
        </p>

      </div>

      <div className="chapter-grid">
                {chapters.length === 0 ? (

          <div className="empty-state">
            <h3>No Chapters Found</h3>
            <p>This course doesn't have any chapters yet.</p>
          </div>

        ) : (

          chapters.map((chapter) => (

            <div
              key={chapter.id}
              className="chapter-card"
            >

              <div className="chapter-top">

                <div className="chapter-icon">
                  <FaBookOpen />
                </div>

                <div>
                  <h2>{chapter.title}</h2>
                  <p>Study the notes and complete this chapter.</p>
                </div>

              </div>

              <div className="chapter-actions">

                <button
                  className="notes-btn"
                  onClick={() => openNotes(chapter.id)}
                >
                  <FaFilePdf />
                  Read Notes
                </button>

                <button
                  className="complete-btn"
                  onClick={() => markCompleted(chapter.id)}
                >
                  <FaCheckCircle />
                  Mark Completed
                </button>

                <button
                  className="ai-btn"
                  onClick={() =>
                    router.push(
                      `/ai-tutor?course_id=${courseId}&chapter_id=${chapter.id}`
                    )
                  }
                >
                  <FaRobot />
                  Ask AI
                </button>

                <button
                  className="quiz-btn"
                  onClick={() =>
                    router.push(
                      `/student/quiz?course_id=${courseId}&chapter_id=${chapter.id}`
                    )
                  }
                >
                  <FaClipboardList />
                  Take Quiz
                </button>

              </div>

            </div>

          ))

        )}
              </div>

    </div>
  );
}