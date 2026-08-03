"""
Application entry point.

Creates the FastAPI app, enables CORS for the React frontend,
creates database tables on startup, and registers the item routes.
"""

import time

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.exc import OperationalError

from . import models
from .database import Base, engine
from .routes import router as items_router


# Wait until MySQL is ready
for attempt in range(30):
    try:
        Base.metadata.create_all(bind=engine)
        print("✅ Connected to MySQL")
        break
    except OperationalError:
        print(f"⏳ Waiting for MySQL... ({attempt + 1}/30)")
        time.sleep(2)
else:
    raise RuntimeError("Could not connect to MySQL after multiple retries.")


app = FastAPI(
    title="Inventory Management API",
    description="Simple CRUD API for managing inventory items.",
    version="1.0.0",
)

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5174",
    "http://localhost:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(items_router)


@app.get("/")
def root():
    return {"message": "Inventory Management API is running"}
