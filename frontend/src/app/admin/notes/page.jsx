"use client";

import { useEffect, useState } from "react";

export default function AdminNotes() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState([]);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8000/notes",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setNotes(data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleCreateNote = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:8000/notes",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
            content,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Note Created Successfully");

        setTitle("");
        setContent("");

        fetchNotes();
      } else {
        alert(data.detail);
      }
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  const handleUpdateNote = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8000/notes/${editingId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            title,
            content,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Note Updated Successfully");

        setTitle("");
        setContent("");
        setEditingId(null);

        fetchNotes();
      } else {
        alert(data.detail);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteNote = async (noteId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `http://localhost:8000/notes/${noteId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Note Deleted Successfully");
        fetchNotes();
      } else {
        alert(data.detail);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Notes Management</h1>

      <div
        style={{
          marginTop: "20px",
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          width: "400px",
        }}
      >
        <input
          type="text"
          placeholder="Note Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={inputStyle}
        />

        <textarea
          placeholder="Note Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          style={textareaStyle}
        />

        <button
          style={buttonStyle}
          onClick={
            editingId
              ? handleUpdateNote
              : handleCreateNote
          }
        >
          {editingId
            ? "Update Note"
            : "Create Note"}
        </button>
      </div>

      <div style={{ marginTop: "40px" }}>
        <h2>All Notes</h2>

        {notes.map((note) => (
          <div
            key={note.id}
            style={noteCardStyle}
          >
            <h3>{note.title}</h3>

            <p>{note.content}</p>

            <button
              style={editButtonStyle}
              onClick={() => {
                setTitle(note.title);
                setContent(note.content);
                setEditingId(note.id);
              }}
            >
              Edit
            </button>

            <button
              style={deleteButtonStyle}
              onClick={() =>
                handleDeleteNote(note.id)
              }
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const inputStyle = {
  padding: "12px",
  border: "1px solid #ccc",
  borderRadius: "8px",
};

const textareaStyle = {
  padding: "12px",
  border: "1px solid #ccc",
  borderRadius: "8px",
  minHeight: "120px",
};

const buttonStyle = {
  background: "#2563eb",
  color: "white",
  border: "none",
  padding: "12px",
  borderRadius: "8px",
  cursor: "pointer",
};

const editButtonStyle = {
  background: "#16a34a",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "8px",
  cursor: "pointer",
  marginTop: "10px",
  marginRight: "10px",
};

const deleteButtonStyle = {
  background: "#dc2626",
  color: "white",
  border: "none",
  padding: "10px 15px",
  borderRadius: "8px",
  cursor: "pointer",
  marginTop: "10px",
};

const noteCardStyle = {
  background: "white",
  padding: "15px",
  borderRadius: "10px",
  boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  marginTop: "15px",
};