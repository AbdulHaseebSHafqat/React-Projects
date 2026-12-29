from fastapi import APIRouter
router = APIRouter()

@router.get("/")
def get_jobs():
    return{
        "message": "All JobPilot jobs",
        "jobs": [
            {"id": 1, "title": "React Developer"},
            {"id": 2, "title": "Python Developer"}
        ]
    }