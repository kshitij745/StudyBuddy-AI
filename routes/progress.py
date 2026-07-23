from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from utils.oauth2 import get_current_user
from models.user import User

from crud.progress import (
    mark_completed,
    get_student_progress
)

router = APIRouter()


@router.post("/progress/{chapter_id}")
def complete_chapter(
    chapter_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    progress = mark_completed(
        db,
        current_user.id,
        chapter_id
    )

    return {
        "message": "Chapter Completed",
        "progress_id": progress.id
    }


@router.get("/progress")
def my_progress(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    progress = get_student_progress(
        db,
        current_user.id
    )

    return progress