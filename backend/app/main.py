import time

from fastapi import FastAPI, Depends
from sqlalchemy import text
from sqlalchemy.orm import Session
from . import models, schemas, crud
from .database import engine, SessionLocal, Base
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# CORS (important for React)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.on_event("startup")
def startup():
    for attempt in range(10):
        try:
            with engine.connect() as connection:
                connection.execute(text("SELECT 1"))
            Base.metadata.create_all(bind=engine)
            return
        except Exception:
            if attempt == 9:
                raise
            time.sleep(3)

@app.get("/")
def root():
    return {
        "message": "Backend is running",
        "books_endpoint": "/books",
    }

@app.post("/books")
def create(book: schemas.BookCreate, db: Session = Depends(get_db)):
    return crud.create_book(db, book)

@app.get("/books")
def read(db: Session = Depends(get_db)):
    return crud.get_books(db)

@app.put("/books/{book_id}")
def update(book_id: int, book: schemas.BookCreate, db: Session = Depends(get_db)):
    return crud.update_book(db, book_id, book)

@app.delete("/books/{book_id}")
def delete(book_id: int, db: Session = Depends(get_db)):
    crud.delete_book(db, book_id)
    return {"message": "Deleted"}
