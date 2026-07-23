from sqlalchemy.orm import Session

from models.enrollment import Enrollment


def enroll_course(
    db: Session,
    student_id: int,
    course_id: int
):

    existing = (
        db.query(Enrollment)
        .filter(
            Enrollment.student_id == student_id,
            Enrollment.course_id == course_id
        )
        .first()
    )

    if existing:
        return None

    enrollment = Enrollment(
        student_id=student_id,
        course_id=course_id
    )

    db.add(enrollment)
    db.commit()
    db.refresh(enrollment)

    return enrollment


def get_student_enrollments(
    db: Session,
    student_id: int
):

    return (
        db.query(Enrollment)
        .filter(
            Enrollment.student_id == student_id
        )
        .all()
    )


def is_student_enrolled(
    db: Session,
    student_id: int,
    course_id: int
):

    enrollment = (
        db.query(Enrollment)
        .filter(
            Enrollment.student_id == student_id,
            Enrollment.course_id == course_id
        )
        .first()
    )

    return enrollment is not None