from sqlalchemy.orm import Session

from models.progress import Progress


def mark_completed(
    db: Session,
    student_id: int,
    chapter_id: int
):

    existing = (
        db.query(Progress)
        .filter(
            Progress.student_id == student_id,
            Progress.chapter_id == chapter_id
        )
        .first()
    )

    if existing:
        return existing

    progress = Progress(
        student_id=student_id,
        chapter_id=chapter_id
    )

    db.add(progress)
    db.commit()
    db.refresh(progress)

    return progress


def get_student_progress(
    db: Session,
    student_id: int
):

    return (
        db.query(Progress)
        .filter(
            Progress.student_id == student_id
        )
        .all()
    )