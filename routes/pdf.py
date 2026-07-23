from fastapi import APIRouter, UploadFile, File, Form, Depends, HTTPException
from sqlalchemy.orm import Session
import os
import fitz

from database import get_db
from utils.oauth2 import get_current_user
from models.user import User
from crud.document import (
    create_document,
    get_document_by_chapter
)
from utils.text_chunker import chunk_text
from utils.embedding import generate_embeddings
from utils.chroma_db import store_embeddings

router = APIRouter()

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)


@router.post("/upload-pdf")
async def upload_pdf(
    course_id: int = Form(...),
    chapter_id: int = Form(...),
    file: UploadFile = File(...),
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin Can Upload PDF"
        )

    file_path = os.path.join(UPLOAD_FOLDER, file.filename)

    with open(file_path, "wb") as buffer:
        buffer.write(await file.read())

    doc = fitz.open(file_path)

    text = ""

    for page in doc:
        text += page.get_text()

    print("========== Extracted Text ==========")
    print(text)
    print("====================================")
    
    chunks = chunk_text(text)

    print("========== Chunks ==========")

    for index, chunk in enumerate(chunks, start=1):
        print(f"\nChunk {index}")
        print(chunk)

    print("============================")
    
    create_document(
        db=db,
        course_id=course_id,
        chapter_id=chapter_id,
        file_name=file.filename,
        file_path=file_path
    )
    
    embeddings = generate_embeddings(chunks)
    
    store_embeddings(chunks, embeddings)

    print("========== Embeddings ==========")
    print(f"Total Embeddings: {len(embeddings)}")
    print(f"Embedding Dimension: {len(embeddings[0])}")
    print("================================")

    return {
        "message": "PDF Uploaded Successfully",
        "filename": file.filename,
        "text": text,
        "total_chunks": len(chunks),
        "total_embeddings": len(embeddings)
    }
    
    
@router.get("/pdf-notes/{chapter_id}")
def get_notes(
    chapter_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    document = get_document_by_chapter(
        db,
        chapter_id
    )

    if not document:
        raise HTTPException(
            status_code=404,
            detail="Notes not found"
        )

    return {
        "file_name": document.file_name,
        "file_path": document.file_path
    }