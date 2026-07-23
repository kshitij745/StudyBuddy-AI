"use client";

import "./courses.css";

import { useEffect, useState } from "react";
import {
  FaBook,
  FaPlus,
  FaEdit,
  FaTrash,
  FaList,
} from "react-icons/fa";

export default function AdminCourses() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [courses, setCourses] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8000/courses",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setCourses(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleCreateCourse = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8000/courses",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
            description,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Course Created Successfully");

        setTitle("");
        setDescription("");

        fetchCourses();
      } else {
        alert(data.detail);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  const handleUpdateCourse = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8000/courses/${editingId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
            description,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Course Updated Successfully");

        setTitle("");
        setDescription("");
        setEditingId(null);

        fetchCourses();
      } else {
        alert(data.detail);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  const handleDeleteCourse = async (courseId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8000/courses/${courseId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Course Deleted Successfully");
        fetchCourses();
      } else {
        alert(data.detail);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };
    return (
    <div className="courses-page">

      <div className="courses-header">
        <h1>
          <FaBook />
          Course Management
        </h1>

        <p>
          Create, update and manage all available courses.
        </p>
      </div>

      <div className="courses-grid">

        {/* Left Side Form */}

        <div className="course-form-card">

          <h2>
            {editingId ? (
              <>
                <FaEdit /> Update Course
              </>
            ) : (
              <>
                <FaPlus /> Create Course
              </>
            )}
          </h2>

          <input
            type="text"
            placeholder="Course Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={inputStyle}
          />

          <textarea
            placeholder="Course Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            style={textareaStyle}
          />

          <button
            style={buttonStyle}
            onClick={
              editingId
                ? handleUpdateCourse
                : handleCreateCourse
            }
          >
            {editingId
              ? "Update Course"
              : "Create Course"}
          </button>

        </div>

        {/* Right Side Course List */}

        <div className="course-list-card">

          <h2>
            <FaList /> All Courses
          </h2>

          {courses.length === 0 ? (

            <p style={{ color: "#6b7280" }}>
              No courses available.
            </p>

          ) : (

            courses.map((course) => (

              <div
                key={course.id}
                style={courseCardStyle}
              >

                <h3>{course.title}</h3>

                <p>{course.description}</p>

                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "15px",
                    flexWrap: "wrap",
                  }}
                >

                  <button
                    style={editButtonStyle}
                    onClick={() => {
                      setTitle(course.title);
                      setDescription(course.description);
                      setEditingId(course.id);
                    }}
                  >
                    <FaEdit /> Edit
                  </button>

                  <button
                    style={deleteButtonStyle}
                    onClick={() =>
                      handleDeleteCourse(course.id)
                    }
                  >
                    <FaTrash /> Delete
                  </button>

                  <button
                    style={chapterButtonStyle}
                    onClick={() =>
                      window.location.href =
                        `/admin/chapters?course_id=${course.id}`
                    }
                  >
                    Manage Chapters
                  </button>

                </div>

              </div>

            ))

          )}

        </div>

      </div>

    </div>
  );
}
const inputStyle = {
  width: "100%",
  padding: "12px 15px",
  marginTop: "15px",
  border: "1px solid #d1d5db",
  borderRadius: "10px",
  fontSize: "15px",
  outline: "none",
};

const textareaStyle = {
  width: "100%",
  padding: "12px 15px",
  marginTop: "15px",
  border: "1px solid #d1d5db",
  borderRadius: "10px",
  minHeight: "130px",
  resize: "vertical",
  fontSize: "15px",
  outline: "none",
};

const buttonStyle = {
  width: "100%",
  marginTop: "20px",
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "13px",
  borderRadius: "10px",
  cursor: "pointer",
  fontSize: "16px",
  fontWeight: "600",
};

const courseCardStyle = {
  background: "#f8fafc",
  border: "1px solid #e5e7eb",
  borderRadius: "12px",
  padding: "18px",
  marginTop: "18px",
};

const editButtonStyle = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  background: "#22c55e",
  color: "#fff",
  border: "none",
  padding: "10px 16px",
  borderRadius: "8px",
  cursor: "pointer",
};

const deleteButtonStyle = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  background: "#ef4444",
  color: "#fff",
  border: "none",
  padding: "10px 16px",
  borderRadius: "8px",
  cursor: "pointer",
};

const chapterButtonStyle = {
  background: "#2563eb",
  color: "#fff",
  border: "none",
  padding: "10px 16px",
  borderRadius: "8px",
  cursor: "pointer",
};