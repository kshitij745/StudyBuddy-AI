"use client";

import "./dashboard.css";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import {
  FaChartPie,
  FaBook,
  FaList,
  FaFilePdf,
  FaStickyNote,
  FaUsers,
  FaSignOutAlt,
  FaUserGraduate,
  FaBookOpen,
  FaLayerGroup,
  FaSearch,
  FaBell,
} from "react-icons/fa";

export default function AdminDashboard() {
  const router = useRouter();

  const [courseCount, setCourseCount] = useState(0);
  const [noteCount, setNoteCount] = useState(0);
  const [chapterCount, setChapterCount] = useState(0);
  const [studentCount, setStudentCount] = useState(0);
  const [students, setStudents] = useState([]);

  const [courses, setCourses] = useState([]);
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    fetchCourses();
    fetchNotes();
    fetchChapters();
    fetchStudents();
  }, []);

  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8000/courses", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setCourseCount(data.length);
        setCourses(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchNotes = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8000/notes", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setNoteCount(data.length);
        setNotes(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchChapters = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8000/chapters", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setChapterCount(data.length);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchStudents = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch("http://localhost:8000/users", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        setStudentCount(data.length);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    router.push("/login");
  };

  return (
    <div className="dashboard-container">

      {/* Sidebar */}

      <aside className="sidebar">

        <div className="logo-section">
          <h2>StudyBuddy AI</h2>
          <p>Admin Panel</p>
        </div>

        <nav className="sidebar-menu">

          <button className="menu-item active">
            <FaChartPie />
            <span>Dashboard</span>
          </button>

          <button
            className="menu-item"
            onClick={() => router.push("/admin/courses")}
          >
            <FaBook />
            <span>Courses</span>
          </button>

          <button
            className="menu-item"
            onClick={() => router.push("/admin/chapters")}
          >
            <FaList />
            <span>Chapters</span>
          </button>

          <button
            className="menu-item"
            onClick={() => router.push("/admin/upload")}
          >
            <FaFilePdf />
            <span>PDF Upload</span>
          </button>

          <button
            className="menu-item"
            onClick={() => router.push("/admin/notes")}
          >
            <FaStickyNote />
            <span>Notes</span>
          </button>

          <button className="menu-item">
            <FaUsers />
            <span>Students</span>
          </button>

        </nav>

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          <FaSignOutAlt />
          <span>Logout</span>
        </button>

      </aside>

      {/* Main Content */}

      <main className="main-content">

        <header className="top-header">

         <div className="header-left">

           <div className="search-box">
            <FaSearch />
             <input
               type="text"
               placeholder="Search..."
             />
           </div>

         </div>

         <div className="header-right">

             <button className="notification-btn">
               <FaBell />
             </button>

             <div className="admin-profile">

                <div className="avatar">
                  A
                </div>

                <div>
                   <h4>Administrator</h4>
                   <span>Admin</span>
                </div>

              </div>

            </div>

        </header>

      <section className="page-title">

         <h1>StudyBuddy AI Admin Command Center</h1>

          <p>
            Manage your AI Learning Platform efficiently.
          </p>

      </section>
        <section className="welcome-card">

          <h2>Welcome Back, Admin 👋</h2>

          <p>
            Monitor courses, chapters, students and AI learning
            resources from one place.
          </p>

        </section>

        {/* Statistics Cards */}
                <section className="stats-grid">

                  <div className="stat-card students-card">

                    <div className="stat-top">
                      <div>
                       <p>Total Students</p>
                       <h2>{studentCount}</h2>
                    </div>

                    <div className="stat-icon">
                      <FaUserGraduate />
                    </div>
                  </div>

               </div>

               <div className="stat-card courses-card">

              
                <div className="stat-top">
                 <div>
                   <p>Total Courses</p>
                   <h2>{courseCount}</h2>
                 </div>

                 <div className="stat-icon">
                   <FaBookOpen />
                 </div>
               </div>

              </div>

              <div className="stat-card chapters-card">

                <div className="stat-top">
                  <div>
                    <p>Total Chapters</p>
                    <h2>{chapterCount}</h2>
                  </div>

                  <div className="stat-icon">
                    <FaLayerGroup />
                  </div>
                </div>

              </div>

              <div className="stat-card notes-card">

                <div className="stat-top">
                  <div>
                    <p>Total Notes</p>
                    <h2>{noteCount}</h2>
                  </div>

                  <div className="stat-icon">
                    <FaStickyNote />
                  </div>
                 </div>

               </div>

            </section>

            <section className="analytics-section">

      <div className="analytics-card">
        <h3>Platform Analytics</h3>

        <div className="analytics-row">
          <span>👨‍🎓 Active Students</span>
          <strong>{studentCount}</strong>
        </div>

        <div className="analytics-row">
           <span>📚 Available Courses</span>
           <strong>{courseCount}</strong>
        </div>

        <div className="analytics-row">
           <span>📖 Total Chapters</span>
           <strong>{chapterCount}</strong>
        </div>

        <div className="analytics-row">
           <span>📝 Uploaded Notes</span>
           <strong>{noteCount}</strong>
        </div>

        <div className="analytics-row">
          <span>🚀 Platform Status</span>
          <strong className="online-status">Online</strong>
        </div>

      </div>

   </section>


        <section className="content-grid">

          <div className="content-card">

            <div className="card-header">
              <h2>Quick Actions</h2>
            </div>

            <div className="action-buttons">

              <button
                className="primary-btn"
                onClick={() => router.push("/admin/courses")}
              >
                Add Course
              </button>

              <button
                className="primary-btn"
                onClick={() => router.push("/admin/notes")}
              >
                Add Note
              </button>

            </div>

          </div>

          <div className="content-card">

            <div className="card-header">
              <h2>Recent Courses</h2>
            </div>

            {courses.length === 0 ? (
              <p className="empty-text">No courses found.</p>
            ) : (
              courses.slice(0, 5).map((course) => (
                <div key={course.id} className="list-item">
                  <strong>{course.title}</strong>
                </div>
              ))
            )}

          </div>

          <div className="content-card">

            <div className="card-header">
              <h2>Recent Notes</h2>
            </div>

            {notes.length === 0 ? (
              <p className="empty-text">No notes found.</p>
            ) : (
              notes.slice(0, 5).map((note) => (
                <div key={note.id} className="list-item">
                  <strong>{note.title}</strong>
                </div>
              ))
            )}

          </div>

          <div className="content-card">

  <div className="card-header">
    <h2>Recent Students</h2>
  </div>

  {students.length === 0 ? (
    <p className="empty-text">No students found.</p>
  ) : (
    students.slice(0, 5).map((student) => (
      <div key={student.id} className="list-item">
        <strong>{student.name}</strong>
        <br />
        <small>{student.email}</small>
      </div>
    ))
  )}

</div>

        </section>

      </main>

    </div>
  );
}