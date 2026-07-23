from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
import inspect

from database import get_db
from schemas.chapter import ChapterCreate, ChapterUpdate
from crud.chapter import (
    create_chapter,
    get_all_chapters,
    get_chapter_by_id,
    update_chapter,
    delete_chapter
)
from utils.oauth2 import get_current_user
from models.user import User
from crud.enrollment import is_student_enrolled

print("Signature:", inspect.signature(create_chapter))

router = APIRouter()


@router.post("/chapters")
def add_chapter(
    chapter: ChapterCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin Can Create Chapters"
        )

    print("Calling create_chapter...")
    print("Title:", chapter.title)
    print("Course ID:", chapter.course_id)

    create_chapter(
        db,
        chapter.title,
        chapter.course_id
    )

    return {
        "message": "Chapter Created Successfully"
    }


@router.get("/chapters")
def fetch_chapters(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    chapters = get_all_chapters(db)

    return chapters


@router.get("/courses/{course_id}/chapters")
def fetch_course_chapters(
    course_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    if current_user.role == "student":
        if not is_student_enrolled(db, current_user.id, course_id):
            raise HTTPException(
                status_code=403,
                detail="Please enroll in this course first."
            )

    chapters = get_all_chapters(db)

    return [
        chapter
        for chapter in chapters
        if chapter.course_id == course_id
    ]
    
@router.get("/chapters/{chapter_id}")
def fetch_chapter_by_id(
    chapter_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    chapter = get_chapter_by_id(db, chapter_id)

    if not chapter:
        raise HTTPException(
            status_code=404,
            detail="Chapter Not Found"
        )

    return chapter


@router.put("/chapters/{chapter_id}")
def edit_chapter(
    chapter_id: int,
    chapter_data: ChapterUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin Can Update Chapters"
        )

    chapter = update_chapter(
        db,
        chapter_id,
        chapter_data.title
    )

    if not chapter:
        raise HTTPException(
            status_code=404,
            detail="Chapter Not Found"
        )

    return {
        "message": "Chapter Updated Successfully"
    }


@router.delete("/chapters/{chapter_id}")
def remove_chapter(
    chapter_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin Can Delete Chapters"
        )

    chapter = delete_chapter(
        db,
        chapter_id
    )

    if not chapter:
        raise HTTPException(
            status_code=404,
            detail="Chapter Not Found"
        )

    return {
        "message": "Chapter Deleted Successfully"
    }