# AI Supply Chain Control Tower

This is a production-grade fleet monitoring application featuring a PostgreSQL-backed FastAPI routing engine and a complex React/Leaflet dashboard with AI integration.

## Architecture

*   **Backend**: FastAPI, SQLAlchemy (PostgreSQL / SQLite fallback), customized route generation services (Air, Sea, Road), dynamic AI insight aggregations.
*   **Frontend**: React, Vite, Tailwind CSS (Glassmorphism), React-Leaflet (dynamic animated curved polylines with risk overlays).

## Setup & Running

This project requires simultaneous execution of the Backend and Frontend servers.

### 1. Backend Setup

1.  Navigate to the `/backend` directory.
2.  Enable your virtual environment if you have one.
3.  Install dependencies: `pip install -r requirements.txt`
4.  Copy `.env.example` to `.env` and fill in your API keys (ORS, Weather, Gemini, News) and `DATABASE_URL`.
5.  Start the FastAPI server:
    ```bash
    uvicorn main:app --reload --port 8000
    ```

### 2. Frontend Setup

1.  Navigate to the `/frontend` directory.
2.  Install packages: `npm install`
3.  Copy `.env.example` to `.env` (it contains `VITE_API_BASE_URL=http://localhost:8000`).
4.  Start the Vite dev server:
    ```bash
    npm run dev
    ```

### 3. Usage
Navigate to `http://localhost:5173/` in your browser. 
Use the Left Panel to toggle between **Ship, Air, and Road cargo modes** and watch the global heatmap and AI insights react. Use the **New Route** tab on the Right Panel to calculate safe routing.
