
from fastapi import FastAPI

from app.database import Base, engine

from app.models import user

from app.routes import auth
from app.routes import jobs
from app.routes import profile


app = FastAPI(
    title="JobPilot API",
    description="AI-Powered Job Search & Application Assistant",
    version="1.0.0"
)


# Create database tables
Base.metadata.create_all(bind=engine)


# Authentication Routes
app.include_router(
    auth.router,
    prefix="/auth",
    tags=["Authentication"]
)


# Jobs Routes
app.include_router(
    jobs.router,
    prefix="/jobs",
    tags=["Jobs"]
)


# Profile Routes (Protected)
app.include_router(
    profile.router,
    prefix="/profile",
    tags=["Profile"]
)


# Home Route
@app.get("/")
def home():
    return {
        "message": "Welcome to JobPilot Backend!"
    }
