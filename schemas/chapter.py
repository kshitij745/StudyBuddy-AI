from pydantic import BaseModel

class ChapterCreate(BaseModel):
    title: str
    course_id: int

class ChapterUpdate(BaseModel):
    title: str

class ChapterResponse(BaseModel):
    id: int
    title: str
    course_id: int

    class Config:
        from_attributes = True