from fastapi import APIRouter, Depends, HTTPException
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from database import get_db
from schemas.user import UserRegister, UserLogin
from crud.user import get_user_by_email, create_user, get_all_users
from utils.hash import verify_password
from utils.jwt_handler import create_access_token
from utils.oauth2 import get_current_user
from models.user import User

router = APIRouter()


@router.get("/test")
def test():
    return {"message": "Auth Route Working"}


@router.post("/register")
def register(user: UserRegister, db: Session = Depends(get_db)):



    existing_user = get_user_by_email(
        db,
        user.email
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already exists"
        )

    create_user(
        db,
        user.name,
        user.email,
        user.password
    )

    return {
        "message": "User Registered Successfully"
    }

@router.post("/login")
def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: Session = Depends(get_db)
):

    db_user = get_user_by_email(
        db,
        form_data.username
    )

    if not db_user:
        raise HTTPException(
            status_code=400,
            detail="Invalid Email or Password"
        )

    if not verify_password(
        form_data.password,
        db_user.password
    ):
        raise HTTPException(
            status_code=400,
            detail="Invalid Email or Password"
        )

    token = create_access_token(
       data={
        "sub": db_user.email,
        "user_id": db_user.id,
        "role": db_user.role
      }
    )

    return {
        "access_token": token,
        "token_type": "bearer",
        "role": db_user.role
    }
    
@router.get("/me")
def get_me(current_user: User = Depends(get_current_user)):

    return {
        "id": current_user.id,
        "name": current_user.name,
        "email": current_user.email,
        "role": current_user.role
    }
      
@router.get("/users")
def get_users(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user)
):
    return get_all_users(db)