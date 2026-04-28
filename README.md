# Smart Food Waste Redistribution System

This project is a comprehensive solution for tracking and redistributing surplus food to NGOs. It features a FastAPI backend and a React/Vite frontend.

## Local Development Setup

### Prerequisites
- Python 3.10+
- Node.js 18+

### 1. Backend Setup
The backend is built with FastAPI.
```bash
# Install dependencies
pip install -r requirements.txt

# Run the backend server
uvicorn backend.main:app --reload
```
The backend will be available at `http://127.0.0.1:8000`.

### 2. Frontend Setup
The frontend is built with React and Vite.
```bash
# Navigate to frontend directory
cd frontend

# Install dependencies  
npm install

# Run the development server
npm run dev
```
The frontend will be available at `http://localhost:5173`. It is configured to automatically proxy API requests to the backend.

## API Documentation
Once the backend is running, you can access the interactive API docs at:
- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`
