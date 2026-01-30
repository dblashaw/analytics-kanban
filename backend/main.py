from typing import List

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Field, Session, SQLModel, create_engine, select

# --- DATABASE SETUP (The "Why": SQLite is built into Python, no install needed) ---
sqlite_file_name = "database.db"
sqlite_url = f"sqlite:///{sqlite_file_name}"
engine = create_engine(sqlite_url)


def create_db_and_tables():
    SQLModel.metadata.create_all(engine)


# --- DATA MODELS (The "20%": Define data once for both DB and API) ---
class CardBase(SQLModel):
    title: str
    content: str | None = None
    column_id: str  # e.g., "todo", "analysis", "modeling"
    order: int = 0  # To keep track of vertical position


class Card(CardBase, table=True):  # "table=True" tells SQLModel this is for the DB
    id: int | None = Field(default=None, primary_key=True)


class CardCreate(CardBase):  # Used for creating cards (no ID yet)
    pass


class CardUpdate(SQLModel):  # All fields optional for PATCH
    title: str | None = None
    content: str | None = None
    column_id: str | None = None
    order: int | None = None


# --- API APP ---
app = FastAPI()


@app.on_event("startup")
def on_startup():
    create_db_and_tables()


app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_methods=["*"],
    allow_headers=["*"],
)


# --- ENDPOINTS ---


# 1. GET all cards
@app.get("/cards/", response_model=List[Card])
def read_cards():
    with Session(engine) as session:
        cards = session.exec(select(Card)).all()
        return cards


# 2. CREATE a card
@app.post("/cards/", response_model=Card)
def create_card(card: CardCreate):
    with Session(engine) as session:
        db_card = Card.from_orm(card)
        session.add(db_card)
        session.commit()
        session.refresh(db_card)
        return db_card


# 3. MOVE a card (The most important endpoint for Kanban)
@app.patch("/cards/{card_id}")
def update_card(card_id: int, card_update: CardUpdate):
    with Session(engine) as session:
        db_card = session.get(Card, card_id)
        if not db_card:
            raise HTTPException(status_code=404, detail="Card not found")

        # This converts the request into a dict, dropping any "None" values
        card_data = card_update.dict(exclude_unset=True)
        for key, value in card_data.items():
            setattr(db_card, key, value)

        session.add(db_card)
        session.commit()
        session.refresh(db_card)
        return db_card


# 4. DELETE a card
@app.delete("/cards/{card_id}")
def delete_card(card_id: int):
    with Session(engine) as session:
        card = session.get(Card, card_id)
        if not card:
            raise HTTPException(status_code=404, detail="Card not found")
        session.delete(card)
        session.commit()
        return {"ok": True}
