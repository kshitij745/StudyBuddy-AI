from pydantic import BaseModel


class QuizResultCreate(BaseModel):
    course_id: int
    chapter_id: int
    score: int
    total_questions: int
    percentage: int


class QuizResultResponse(BaseModel):
    id: int
    student_id: int
    course_id: int
    chapter_id: int
    score: int
    total_questions: int
    percentage: int

    class Config:
        from_attributes = True