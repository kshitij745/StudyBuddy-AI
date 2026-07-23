from sqlalchemy import Column, Integer, ForeignKey
from database import Base


class QuizResult(Base):
    __tablename__ = "quiz_results"

    id = Column(Integer, primary_key=True, index=True)

    student_id = Column(
        Integer,
        ForeignKey("users.id"),
        nullable=False
    )

    course_id = Column(
        Integer,
        ForeignKey("courses.id"),
        nullable=False
    )

    chapter_id = Column(
        Integer,
        ForeignKey("chapters.id"),
        nullable=False
    )

    score = Column(Integer, nullable=False)

    total_questions = Column(Integer, nullable=False)

    percentage = Column(Integer, nullable=False)