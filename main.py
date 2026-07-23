from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from database import Base, engine
from models.user import User
from models.note import Note
from models.course import Course
from models.chapter import Chapter  
from models.document import Document 
from models.enrollment import Enrollment
from models.progress import Progress
from models.quiz_result import QuizResult

from routes.auth import router
from routes.note import router as note_router
from routes.course import router as course_router
from routes.chapter import router as chapter_router  # NEW
from routes.pdf import router as pdf_router
from routes.chat import router as chat_router
from routes.enrollment import router as enrollment_router
from routes.progress import router as progress_router
from routes.quiz_result import router as quiz_result_router

Base.metadata.create_all(bind=engine)

app = FastAPI(debug=True)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router)
app.include_router(note_router)
app.include_router(course_router)
app.include_router(chapter_router)   
app.include_router(pdf_router)
app.include_router(chat_router)
app.include_router(enrollment_router)
app.include_router(progress_router)
app.include_router(quiz_result_router)

app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

@app.get("/")
def home():
    return {"message": "StudyBuddy AI"}