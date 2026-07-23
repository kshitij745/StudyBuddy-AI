from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from database import get_db
from schemas.note import NoteCreate, NoteUpdate
from crud.note import (
    create_note,
    get_all_notes,
    get_note_by_id,
    update_note,
    delete_note
)
from utils.oauth2 import get_current_user
from models.user import User

router = APIRouter()


@router.post("/notes")
def add_note(
    note: NoteCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin Can Create Notes"
        )

    create_note(
        db,
        note.title,
        note.content
    )

    return {
        "message": "Note Created Successfully"
    }


@router.get("/notes")
def fetch_notes(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    return get_all_notes(db)


@router.get("/notes/{note_id}")
def fetch_note_by_id(
    note_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    note = get_note_by_id(
        db,
        note_id
    )

    if not note:
        raise HTTPException(
            status_code=404,
            detail="Note Not Found"
        )

    return note


@router.put("/notes/{note_id}")
def edit_note(
    note_id: int,
    note_data: NoteUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin Can Update Notes"
        )

    note = update_note(
        db,
        note_id,
        note_data.title,
        note_data.content
    )

    if not note:
        raise HTTPException(
            status_code=404,
            detail="Note Not Found"
        )

    return {
        "message": "Note Updated Successfully"
    }
    
    
@router.delete("/notes/{note_id}")
def remove_note(
    note_id: int,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):

    if current_user.role != "admin":
        raise HTTPException(
            status_code=403,
            detail="Only Admin Can Delete Notes"
        )

    note = delete_note(
        db,
        note_id
    )

    if not note:
        raise HTTPException(
            status_code=404,
            detail="Note Not Found"
        )

    return {
        "message": "Note Deleted Successfully"
    }