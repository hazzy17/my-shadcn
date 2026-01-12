# main.py
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from dotenv import load_dotenv

load_dotenv("portfolio.env")

from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles

# ... (rest of code)

# Debug: Check credentials
if not os.getenv("EMAIL_USER") or not os.getenv("EMAIL_PASSWORD"):
    print("WARNING: Email credentials not found in environment variables.")
else:
    print("INFO: Email credentials loaded successfully.")

app = FastAPI()

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "https://yourdomain.com", "http://localhost:5173", "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Serve static files (optional, if you want direct access)
# app.mount("/static", StaticFiles(directory="static"), name="static")

@app.get("/download-cv")
async def download_cv():
    file_path = "static/resume.docx"
    if os.path.exists(file_path):
        return FileResponse(file_path, media_type="application/vnd.openxmlformats-officedocument.wordprocessingml.document", filename="Peter_Anyona_CV.docx")
    return {"error": "File not found"}

class MessageRequest(BaseModel):
    message: str
    sender_name: str = "Website Visitor"
    sender_email: str = "not-provided@example.com"

@app.post("/send-email")
async def send_email(request: MessageRequest):
    """
    Send email to yourself via Gmail SMTP
    """
    try:
        sender_email = os.getenv("EMAIL_USER")
        sender_password = os.getenv("EMAIL_PASSWORD")
        receiver_email = sender_email  # Send to yourself

        # Create message
        msg = MIMEMultipart()
        msg['From'] = sender_email
        msg['To'] = receiver_email
        msg['Subject'] = f"New Contact: {request.sender_name}"

        body = f"""
        New Contact Request
        -------------------
        Name: {request.sender_name}
        Email: {request.sender_email}
        
        Message:
        {request.message}
        """
        msg.attach(MIMEText(body, 'plain'))

        # Connect to Gmail SMTP
        with smtplib.SMTP_SSL('smtp.gmail.com', 465) as server:
            server.login(sender_email, sender_password)
            server.send_message(msg)

        return {"success": True, "message": "Email sent successfully"}

    except Exception as e:
        print(f"ERROR: Email failed: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Failed to send email: {str(e)}")

@app.get("/")
async def root():
    return {"message": "Backend is running!", "docs_url": "http://localhost:8000/docs"}

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "Email Sender API"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)