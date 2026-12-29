
from fastapi import FastAPI
from app.routes import jobs
from app.routes import auth

from app.database import Base, engine
from app.models import user


app = FastAPI()


# Create database tables
Base.metadata.create_all(bind=engine)

app.include_router(
    auth.router,
    prefix="/auth",
    tags=["Authentication"]
)

app.include_router(jobs.router, prefix="/jobs", tags=["Jobs"])

@app.get("/")
def home():
    return {"message": "Welcome to JobPilot Backend!"}
