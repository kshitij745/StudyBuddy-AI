from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from schemas.course import CourseCreate, CourseUpdate
from crud.course import (
    create_course,
    get_all_courses,
    get_course_by_id,
    update_course,
    delete_course
)
from utils.oauth2 import get_current_user
from models.user import User

router = APIRouter()


@router.post("/courses")
def add_course(
    course: CourseCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin Can Create Courses"
        )

    create_course(
        db,
        course.title,
        course.description
    )

    return {
        "message": "Course Created Successfully"
    }


@router.get("/courses")
def fetch_courses(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    return get_all_courses(db)


@router.get("/courses/{course_id}")
def fetch_course_by_id(
    course_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    course = get_course_by_id(
        db,
        course_id
    )

    if not course:
        raise HTTPException(
            status_code=404,
            detail="Course Not Found"
        )

    return course


@router.put("/courses/{course_id}")
def edit_course(
    course_id: int,
    course_data: CourseUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin Can Update Courses"
        )

    course = update_course(
        db,
        course_id,
        course_data.title,
        course_data.description
    )

    if not course:
        raise HTTPException(
            status_code=404,
            detail="Course Not Found"
        )

    return {
        "message": "Course Updated Successfully"
    }


@router.delete("/courses/{course_id}")
def remove_course(
    course_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin Can Delete Courses"
        )

    course = delete_course(
        db,
        course_id
    )

    if not course:
        raise HTTPException(
            status_code=404,
            detail="Course Not Found"
        )

    return {
        "message": "Course Deleted Successfully"
    }