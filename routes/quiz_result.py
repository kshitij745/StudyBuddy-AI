from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from schemas.quiz_result import QuizResultCreate
from crud.quiz_result import (
    save_quiz_result,
    get_student_quiz_results,
)
from utils.oauth2 import get_current_user
from models.user import User

router = APIRouter()


@router.post("/quiz-result")
def create_quiz_result(
    request: QuizResultCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    return save_quiz_result(
        db=db,
        student_id=current_user.id,
        course_id=request.course_id,
        chapter_id=request.chapter_id,
        score=request.score,
        total_questions=request.total_questions,
        percentage=request.percentage,
    )


@router.get("/quiz-result")
def my_quiz_results(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):

    return get_student_quiz_results(
        db=db,
        student_id=current_user.id,
    )