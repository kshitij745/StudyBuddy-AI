from sqlalchemy.orm import Session

from models.document import Document


def create_document(
    db: Session,
    course_id: int,
    chapter_id: int,
    file_name: str,
    file_path: str
):

    document = Document(
        course_id=course_id,
        chapter_id=chapter_id,
        file_name=file_name,
        file_path=file_path
    )

    db.add(document)
    db.commit()
    db.refresh(document)

    return document


def get_all_documents(db: Session):

    return db.query(Document).all()


def get_documents_by_course(
    db: Session,
    course_id: int
):

    return (
        db.query(Document)
        .filter(Document.course_id == course_id)
        .all()
    )


def get_document_by_chapter(
    db: Session,
    chapter_id: int
):

    return (
        db.query(Document)
        .filter(Document.chapter_id == chapter_id)
        .first()
    )