from sqlalchemy.orm import Session
from models.chapter import Chapter


def create_chapter(
    db: Session,
    title: str,
    course_id: int
):
    print("Inside create_chapter()")
    print("Title =", title)
    print("Course ID =", course_id)

    chapter = Chapter(
        title=title,
        course_id=course_id
    )

    db.add(chapter)
    db.commit()
    db.refresh(chapter)

    return chapter


def get_all_chapters(db: Session):
    return db.query(Chapter).all()


def get_chapter_by_id(
    db: Session,
    chapter_id: int
):
    return db.query(Chapter).filter(
        Chapter.id == chapter_id
    ).first()


def update_chapter(
    db: Session,
    chapter_id: int,
    title: str
):

    chapter = db.query(Chapter).filter(
        Chapter.id == chapter_id
    ).first()

    if not chapter:
        return None

    chapter.title = title

    db.commit()
    db.refresh(chapter)

    return chapter


def delete_chapter(
    db: Session,
    chapter_id: int
):

    chapter = db.query(Chapter).filter(
        Chapter.id == chapter_id
    ).first()

    if not chapter:
        return None

    db.delete(chapter)
    db.commit()

    return chapter