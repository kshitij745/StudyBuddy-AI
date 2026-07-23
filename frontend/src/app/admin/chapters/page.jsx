"use client";

import "./chapters.css";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";

import {
  FaBookOpen,
  FaPlus,
  FaEdit,
  FaTrash,
  FaUpload,
  FaRobot,
  FaList,
} from "react-icons/fa";

export default function AdminChapters() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const courseId = searchParams.get("course_id");

  const [title, setTitle] = useState("");
  const [chapters, setChapters] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [selectedFile, setSelectedFile] =
    useState(null);

  const [uploadingId, setUploadingId] =
    useState(false);

  useEffect(() => {
      fetchChapters();
  }, [courseId]);

  const fetchChapters = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8000/chapters",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        if (courseId) {
          const filtered = data.filter(
            (chapter) =>
              chapter.course_id === Number(courseId)
          );

          setChapters(filtered);
        } else {
          setChapters(data);
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleCreateChapter = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8000/chapters",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
            course_id: Number(courseId),
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Chapter Created Successfully");

        setTitle("");

        fetchChapters();
      } else {
        alert(data.detail);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  const handleUpdateChapter = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8000/chapters/${editingId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type":
              "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Chapter Updated Successfully");

        setTitle("");
        setEditingId(null);

        fetchChapters();
      } else {
        alert(data.detail);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  const handleDeleteChapter = async (
    chapterId
  ) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8000/chapters/${chapterId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Chapter Deleted Successfully");

        fetchChapters();
      } else {
        alert(data.detail);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  const handleEditClick = (chapter) => {
    setTitle(chapter.title);
    setEditingId(chapter.id);
  };

  const handleSubmit = () => {
    if (!title.trim()) {
      alert("Title Required");
      return;
    }

    if (editingId) {
      handleUpdateChapter();
    } else {
      handleCreateChapter();
    }
  };

  const handlePdfUpload = async (
    chapterId
  ) => {
    if (!selectedFile) {
      alert("Please select a PDF");
      return;
    }

    const token = localStorage.getItem("token");

    const formData = new FormData();

    formData.append("course_id", courseId);
    formData.append("chapter_id", chapterId);
    formData.append("file", selectedFile);

    try {
      setUploadingId(true);

      const response = await fetch(
        "http://localhost:8000/upload-pdf",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("PDF Uploaded Successfully");
        setSelectedFile(null);
      } else {
        alert(data.detail);
      }
    } catch (error) {
      console.log(error);
      alert("Upload Failed");
    } finally {
      setUploadingId(false);
    }
  };

  return (
    <div className="chapters-page">

      <div className="chapters-header">

        <h1>
          <FaBookOpen />
          Chapter Management
        </h1>

        <p>
          Create, update and manage all chapters.
        </p>

      </div>

      <div className="chapters-grid">
                {/* Left Side Form */}

        <div className="chapter-form-card">

          <h2>
            {editingId ? (
              <>
                <FaEdit /> Update Chapter
              </>
            ) : (
              <>
                <FaPlus /> Add Chapter
              </>
            )}
          </h2>

          <input
            type="text"
            placeholder="Enter Chapter Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="chapter-input"
          />

          <button
            className="primary-btn"
            onClick={handleSubmit}
          >
            {editingId
              ? "Update Chapter"
              : "Create Chapter"}
          </button>

          {editingId && (
            <button
              className="cancel-btn"
              onClick={() => {
                setEditingId(null);
                setTitle("");
              }}
            >
              Cancel
            </button>
          )}

        </div>

        {/* Right Side */}

        <div className="chapter-list-card">

          <h2>
            <FaList />
            All Chapters
          </h2>

          {chapters.length === 0 ? (

            <p className="empty-text">
              No Chapters Available
            </p>

          ) : (

            chapters.map((chapter) => (

              <div
                key={chapter.id}
                className="chapter-card"
              >

                <div>

                  <h3>{chapter.title}</h3>

                  <p>
                    Chapter ID : {chapter.id}
                  </p>

                </div>

                <div className="chapter-actions">

                  <button
                    className="edit-btn"
                    onClick={() =>
                      handleEditClick(chapter)
                    }
                  >
                    <FaEdit />
                    Edit
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      handleDeleteChapter(chapter.id)
                    }
                  >
                    <FaTrash />
                    Delete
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

                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={(e) =>
                      setSelectedFile(
                        e.target.files[0]
                      )
                    }
                  />
                                    <button
                    className="upload-btn"
                    onClick={() =>
                      handlePdfUpload(chapter.id)
                    }
                    disabled={uploadingId}
                  >
                    <FaUpload />

                    {uploadingId
                      ? "Uploading..."
                      : "Upload PDF"}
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
