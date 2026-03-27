from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .database import engine, Base
from .routers import route, risk, ai

# Create DB tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Supply Chain Control Tower",
    description="Backend API for routing and risk analysis",
    version="1.0.0"
)

# Allow React frontend to connect
origins = [
    "http://localhost:5173", # Vite default
    "http://127.0.0.1:5173",
    "*" # Replace with specific domains in production
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Standard Healthcheck
@app.get("/")
def read_root():
    return {"status": "ok", "message": "AI Control Tower API Running"}

# Mount Routers
app.include_router(route.router)
app.include_router(risk.router)
app.include_router(ai.router)
