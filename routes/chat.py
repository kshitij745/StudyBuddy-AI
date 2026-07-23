from fastapi import APIRouter
from pydantic import BaseModel
import json

from utils.chroma_db import search_chunks
from utils.ollama_client import ask_ollama

router = APIRouter()


# -----------------------------
# Chat Request
# -----------------------------
class ChatRequest(BaseModel):
    question: str


# -----------------------------
# Quiz Request
# -----------------------------
class QuizRequest(BaseModel):
    course_id: int
    chapter_id: int


# -----------------------------
# Ask AI (Existing)
# -----------------------------
@router.post("/ask")
def ask_question(request: ChatRequest):

    chunks = search_chunks(request.question)

    context = "\n\n".join(chunks)

    prompt = f"""
You are StudyBuddy AI.

Answer ONLY using the context given below.

If the answer is not present in the context, reply:
"I couldn't find this answer in the uploaded PDF."

Context:
{context}

Question:
{request.question}
"""

    answer = ask_ollama(prompt)

    return {
        "question": request.question,
        "context": chunks,
        "answer": answer
    }


# -----------------------------
# Generate Quiz
# -----------------------------
@router.post("/generate-quiz")
def generate_quiz(request: QuizRequest):

    chunks = search_chunks(
        f"Generate quiz for chapter {request.chapter_id}"
    )

    context = "\n\n".join(chunks)

    prompt = f"""
You are an AI Quiz Generator.

Generate EXACTLY 5 multiple choice questions using ONLY the context below.

Rules:

1. Return ONLY valid JSON.
2. Do NOT write markdown.
3. Do NOT write explanation.
4. Every question must have:
   - question
   - options (4 options)
   - answer

Example format:

[
  {{
    "question":"What is Python?",
    "options":[
      "Programming Language",
      "Database",
      "Browser",
      "Operating System"
    ],
    "answer":"Programming Language"
  }}
]

Context:

{context}
"""

    response = ask_ollama(prompt)

    try:
        quiz = json.loads(response)
        return {
            "quiz": quiz
        }

    except Exception:
        return {
            "error": "Quiz generation failed.",
            "raw_response": response
        }