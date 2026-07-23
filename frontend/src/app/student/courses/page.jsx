"use client";

import "./courses.css";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  FaBookOpen,
  FaArrowRight,
  FaCheckCircle,
  FaUserGraduate,
} from "react-icons/fa";

export default function StudentCourses() {
  const router = useRouter();

  const [courses, setCourses] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);
  const [loadingCourseId, setLoadingCourseId] = useState(null);

  useEffect(() => {
    fetchCourses();
    fetchMyCourses();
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
      } else {
        alert(data.detail);
      }
    } catch (error) {
      console.log(error);
      alert("Failed to load courses");
    }
  };

  const fetchMyCourses = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8000/my-courses",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setEnrolledCourses(
          data.map((item) => item.course_id)
        );
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleEnroll = async (courseId) => {
    try {
      const token = localStorage.getItem("token");

      setLoadingCourseId(courseId);

      const response = await fetch(
        "http://localhost:8000/enroll",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            course_id: courseId,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("✅ Enrollment Successful");

        setEnrolledCourses((prev) => [
          ...prev,
          courseId,
        ]);
      } else {
        alert(data.detail);
      }
    } catch (error) {
      console.log(error);
      alert("Enrollment Failed");
    } finally {
      setLoadingCourseId(null);
    }
  };

  return (
    <div className="student-courses">

      <div className="courses-header">
        <div>
          <h1>
            <FaBookOpen />
            Available Courses
          </h1>

          <p>
            Enroll in courses and continue your learning journey.
          </p>
        </div>
      </div>

      <div className="courses-grid">
                {courses.length === 0 ? (

          <div className="empty-state">
            <h3>No Courses Available</h3>
            <p>Please check back later.</p>
          </div>

        ) : (

          courses.map((course) => {

            const enrolled = enrolledCourses.includes(course.id);

            return (

              <div
                key={course.id}
                className="course-card"
              >

                <div className="course-icon">
                  <FaUserGraduate />
                </div>

                <h2>{course.title}</h2>

                <p>{course.description}</p>

                <div className="course-actions">

                  {!enrolled ? (

                    <button
                      className="enroll-btn"
                      onClick={() => handleEnroll(course.id)}
                      disabled={loadingCourseId === course.id}
                    >
                      {loadingCourseId === course.id ? (
                        "Enrolling..."
                      ) : (
                        <>
                          <FaCheckCircle />
                          Enroll
                        </>
                      )}
                    </button>

                  ) : (

                    <button className="enrolled-btn">
                      <FaCheckCircle />
                      Enrolled
                    </button>

                  )}

                  <button
                    className="open-btn"
                    disabled={!enrolled}
                    onClick={() =>
                      router.push(
                        `/student/chapters?course_id=${course.id}`
                      )
                    }
                  >
                    <FaArrowRight />
                    Open Course
                  </button>

                </div>

              </div>

            );

          })

        )}

      </div>

    </div>
  );
}