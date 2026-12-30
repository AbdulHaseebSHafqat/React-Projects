
from fastapi import APIRouter, Depends

from app.models.user import User
from app.utils.auth import get_current_user


router = APIRouter()


@router.get("/")
def get_profile(
    current_user: User = Depends(get_current_user)
):

    return {
        "message": "Profile fetched successfully",
        "id": current_user.id,
        "name": current_user.full_name,
        "email": current_user.email
    }
