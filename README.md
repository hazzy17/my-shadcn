# Project Documentation: Link Frontend & Backend

This document details the complete process of linking the React Frontend with the FastAPI Backend, including folder structure, code implementation, and a log of errors encountered and fixed.

## 1. Project Architecture & Folder Structure
We separated the project into two distinct applications: `frontend` (React/Vite) and `backend` (Python/FastAPI).

```
my-shadcn/
├── backend/
│   ├── main.py                # Entry point for the Python API
│   ├── portfolio.env          # Environment variables (Credentials)
│   ├── requirements.txt       # Python dependencies
│   └── __pycache__/
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── ui/            # Reusable UI components (shadcn)
    │   │   └── contactCard.jsx # The Contact Form Component
    │   ├── lib/
    │   │   └── utils.js       # Utility functions (cn)
    │   ├── App.jsx            # Main Frontend Component
    │   └── main.jsx           # Frontend Entry Point
    ├── index.html             # HTML Entry Point
    ├── package.json           # Node.js dependencies
    ├── vite.config.js         # Vite Configuration
    └── ... (other config files)
```

## 2. Key Files & Implementation

### A. Backend (`backend/main.py`)
This file runs the server. It accepts `POST` requests from the frontend and sends an email via Gmail SMTP.
- **Port**: 8000
- **Endpoint**: `/send-email`
- **CORS**: Configured to allow requests from `localhost:5173` and `localhost:5174`.

### B. Frontend (`frontend/src/components/contactCard.jsx`)
This component renders the form and sends the data to the backend.
- **Library**: Uses `axios` to make HTTP requests.
- **Connection**: `axios.post("http://localhost:8000/send-email", formData)`

### C. Environment Variables (`backend/portfolio.env`)
Stores sensitive credentials.
```env
# Gmail SMTP Credentials
EMAIL_USER=peteronchoke62@gmail.com
EMAIL_PASSWORD=conr pgxd rkei dqpw
```

## 3. Errors Encountered & Solutions

### Error 1: "uvicorn is not recognized"
- **Cause**: Command run from root instead of `backend/` folder, or `pip install` hadn't run.
- **Fix**: Installed requirements and ran command inside `backend/`.

### Error 2: "Failed to resolve import .../Cad"
- **Cause**: Typo in `App.jsx` (`import ... from "./components/Cad"`).
- **Fix**: Created `contactCard.jsx` and corrected import to `./components/ContactCard`.

### Error 3: "Failed to resolve import frontend/src/lib/utils.js"
- **Cause**: Moving files to `frontend/` broke absolute imports in shadcn components.
- **Fix**: Updated `card.jsx` and others to use the alias `import { cn } from "@/lib/utils"`.

### Error 4: Twilio "Unverified Number" / Error 21612
- **Cause**: Trial accounts can't send SMS/WhatsApp to unverified numbers. Also, US numbers can't send WhatsApp without business verification.
- **Fix**: Switched from Twilio to **Gmail SMTP** (Email), which has no such restrictions for personal use.

## 4. How to Connect Frontend to Backend

The "Link" is established via **HTTP Requests**:

1.  **Frontend**: The "Submit" button triggers a JavaScript function (`handleSubmit`).
2.  **Request**: This function sends a JSON packet (Name, Email, Message) to `http://localhost:8000/send-email`.
3.  **Backend**: The FastAPI server receives this packet, validates it, and executes the email sending logic.
4.  **Response**: The server sends back `{ "success": true }`.
5.  **Frontend**: The React component receives the success message and clears the form.

## 5. How to Run (Start Fresh)

**Terminal 1: Backend**
```powershell
cd backend
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

**Terminal 2: Frontend**
```powershell
cd frontend
npm run dev
```

### 3. How to Build for Production
To build the static files for deployment:
```powershell
cd frontend
npm run build
```
This will create a `dist/` folder in the `frontend/` directory.

Open your browser to the Local URL provided by the frontend terminal (usually `http://localhost:5173` or `5174`).

#### 4. How to push to github
git status
git checkout -b feature-branch
git add .
git commit -m "your commit message"
git push -u origin feature-branch
