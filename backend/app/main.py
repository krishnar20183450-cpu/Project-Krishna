"""The first local-only API for Project Krishna."""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# FastAPI creates the small web server that will eventually handle private data.
app = FastAPI(title="Project Krishna", version="0.1.0")

# During development, this lets the browser screen talk to this local server.
# Only local development addresses are allowed; no personal data exists yet.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://project-krishna.vercel.app",
    ],
    allow_credentials=False,
    allow_methods=["GET"],
    allow_headers=["*"],
)



@app.get("/api/health")
def health_check() -> dict[str, str]:
    """Return a harmless status message so the welcome screen can test the connection."""
    return {"status": "ready", "message": "Project Krishna is running locally."}
