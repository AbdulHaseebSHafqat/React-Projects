from pydantic import BaseModel ,EmailStr, Field


class SignupRequest(BaseModel):
    # fullName: Field(min_length=3 , max_length=50)
    fullName : str = Field(min_length=3 , max_length=50)
    email: EmailStr
    password: str = Field(min_length=8)
    confirmPassword: str

class LoginRequest(BaseModel):
    email : EmailStr
    password: str = Field(min_length=8)
