# 📚 StudyBuddy AI

An AI-powered learning platform that enables students to learn through uploaded PDF notes, interact with an AI tutor, and assess their knowledge using automatically generated quizzes. The platform combines Retrieval-Augmented Generation (RAG) with a Large Language Model (Ollama + Llama 3.2) to provide context-aware answers from course materials.

---

## 🚀 Features

### 👨‍💼 Admin Module

* User authentication (Admin & Student)
* Course Management (CRUD)
* Chapter Management
* PDF upload for each chapter
* Notes Management
* Student Management
* Dashboard with statistics

### 👨‍🎓 Student Module

* Secure Login
* Enroll in courses
* View enrolled courses
* Access chapter-wise study material
* AI Tutor for asking questions from uploaded PDFs
* AI Quiz Generator
* Progress Tracking
* Quiz Results

### 🤖 AI Features

* PDF Text Extraction
* Text Chunking
* Embedding Generation
* ChromaDB Vector Database
* Retrieval-Augmented Generation (RAG)
* Ollama (Llama 3.2) Integration
* Context-based Question Answering

---

# 🛠️ Tech Stack

### Frontend

* Next.js
* React
* CSS

### Backend

* FastAPI
* SQLAlchemy
* MySQL
* Pydantic

### AI & Machine Learning

* Sentence Transformers
* ChromaDB
* Ollama
* Llama 3.2

### Authentication

* JWT Authentication
* Passlib (Password Hashing)

---

# 📂 Project Structure

```
StudyBuddy-AI
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── crud/
├── models/
├── routes/
├── schemas/
├── utils/
│
├── uploads/
├── main.py
├── database.py
└── requirements.txt
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/kshitij745/StudyBuddy-AI.git
```

## Backend Setup

```bash
cd StudyBuddy-AI

python -m venv .venv

.venv\Scripts\activate

pip install -r requirements.txt
```

Run Backend

```bash
python -m uvicorn main:app --reload
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

---

# 📖 Workflow

1. Admin creates courses and chapters.
2. Admin uploads PDF notes.
3. Text is extracted from PDFs.
4. Documents are split into chunks.
5. Embeddings are generated.
6. Embeddings are stored in ChromaDB.
7. Student asks questions.
8. Relevant chunks are retrieved using RAG.
9. Ollama (Llama 3.2) generates context-aware answers.
10. Students can generate quizzes and track their progress.

---

# 📸 Screenshots

Add screenshots here:

* Home Page
* Login Page
* Admin Dashboard
* Student Dashboard
* Course Page
* AI Tutor
* Quiz Generator
* Progress Dashboard

---

# 🎯 Future Enhancements

* Voice-based AI Tutor
* Multi-language support
* Personalized learning recommendations
* Performance analytics
* Cloud deployment
* Certificate generation
* AI-powered study planner

---

# 👨‍💻 Author

**Kshitij**

GitHub: https://github.com/kshitij745

---

## ⭐ If you found this project useful, don't forget to give it a Star!
