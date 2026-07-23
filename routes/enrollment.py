from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from schemas.enrollment import EnrollmentCreate
from crud.enrollment import (
    enroll_course,
    get_student_enrollments
)
from utils.oauth2 import get_current_user
from models.user import User

router = APIRouter()


@router.post("/enroll")
def enroll(
    request: EnrollmentCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "student":
        raise HTTPException(
            status_code=403,
            detail="Only students can enroll."
        )

    enrollment = enroll_course(
        db=db,
        student_id=current_user.id,
        course_id=request.course_id
    )

    if enrollment is None:
        raise HTTPException(
            status_code=400,
            detail="Already enrolled in this course."
        )

    return {
        "message": "Enrollment Successful"
    }


@router.get("/my-courses")
def my_courses(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    return get_student_enrollments(
        db=db,
        student_id=current_user.id
    )