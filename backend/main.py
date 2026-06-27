from urllib import request

from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
from typing import Optional
from dotenv import load_dotenv
import os
  
load_dotenv()

groq_api_key = os.getenv("GROQ_API_KEY")

from groq import Groq

client = Groq(
    api_key=groq_api_key
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class EmailRequest(BaseModel):
    company: str
    role: str
    skills: str
    tone: str
    name: str
    recruiter: Optional[str] = ""
    college: Optional[str] = ""
    experience: Optional[str] = ""
    whyCompany: Optional[str] = ""

@app.post("/generate-email")
def generate_email(request: EmailRequest):

    prompt = f"""
    Write a {request.tone} outreach email.

    Name: {request.name}
    Company: {request.company}
    Role: {request.role}
    Skills: {request.skills}
    """

    if request.recruiter:
        prompt += f"\nRecruiter Name: {request.recruiter}"

    if request.college:
        prompt += f"\nCollege: {request.college}"

    if request.experience:
        prompt += f"\nExperience: {request.experience}"

    if request.whyCompany:
        prompt += f"\nWhy this company: {request.whyCompany}"

    prompt += """

    Make it:
    - Professional
    - Concise
    - Personalized
    - Suitable for internship or job applications.
    If any optional information is missing, simply ignore it.
    """

    completion = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    email = completion.choices[0].message.content

    return {
        "email": email
    }