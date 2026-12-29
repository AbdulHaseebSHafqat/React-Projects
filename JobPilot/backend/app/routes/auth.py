
from fastapi import APIRouter, HTTPException, Depends
from sqlalchemy.orm import Session

from app.models.user import User
from app.schemas.auth import SignupRequest
from app.utils.security import hash_password
from app.database import get_db

router = APIRouter()


@router.post("/signup")
def signup(user: SignupRequest, db: Session = Depends(get_db)):

    # 1. Check password confirmation
    if user.password != user.confirmPassword:
        raise HTTPException(
            status_code=400,
            detail="Passwords do not match"
        )

    # 2. Check if email already exists
    existing_user = db.query(User).filter(
        User.email == user.email
    ).first()

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    # 3. Hash password
    hashed_password = hash_password(user.password)

    # 4. Create new user object
    new_user = User(
        full_name=user.fullName,
        email=user.email,
        hashed_password=hashed_password
    )

    # 5. Save user in database
    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "User registered successfully",
        "name": new_user.full_name,
        "email": new_user.email
    }


@router.post("/login")
def login():
    return {
        "message": "User logged in successfully"
    }
