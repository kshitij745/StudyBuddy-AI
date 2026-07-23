from sqlalchemy import Column, Integer, ForeignKey

from database import Base


class Progress(Base):
    __tablename__ = "progress"

    id = Column(Integer, primary_key=True, index=True)

    student_id = Column(
        Integer,
        ForeignKey("users.id")
    )

    chapter_id = Column(
        Integer,
        ForeignKey("chapters.id")
    )