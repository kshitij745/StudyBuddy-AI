from pydantic import BaseModel


class DocumentCreate(BaseModel):
    course_id: int


class DocumentResponse(BaseModel):
    id: int
    course_id: int
    file_name: str
    file_path: str

    class Config:
        from_attributes = True