from fastapi import FastAPI , Request
from fastapi.responses import HTMLResponse
from fastapi.templating import Jinja2Templates
from fastapi.staticfiles import StaticFiles

from pydantic import BaseModel
from sqlalchemy.orm import Session

import models 
from database import engine, SessionLocal

app = FastAPI()
app.mount("/static", StaticFiles(directory="static"), name="static")

templates = Jinja2Templates(directory="templates")
models.Base.metadata.create_all(bind=engine)

class Expense(BaseModel):
    title: str
    amount: float
    category:str
    date:str
    
@app.get("/", response_class=HTMLResponse)
def home(request: Request):

    return templates.TemplateResponse(
        request = request,
        name = "index.html",
    )

@app.post("/add-expense")
def add_expense(expense: Expense):

    db: Session = SessionLocal()

    new_expense = models.ExpenseDB(
    title=expense.title,
    amount=expense.amount,
    category=expense.category,
    date=expense.date
)

    db.add(new_expense)

    db.commit()

    db.refresh(new_expense)

    db.close()

    return {
        "message": "Expense Added Successfully",
        "data": expense
    }


@app.get("/expenses")
def get_expenses():


    db: Session = SessionLocal()

    expenses = db.query(models.ExpenseDB).all()

    db.close()

    return expenses

@app.delete("/delete-expense/{expense_id}")
def delete_expense(expense_id: int):

    db: Session = SessionLocal()

    expense = db.query(models.ExpenseDB).filter(
        models.ExpenseDB.id == expense_id
    ).first()

    if expense is None:
        db.close()

        return {
            "message": "Expense Not Found"
        }

    db.delete(expense)

    db.commit()

    db.close()

    return {
        "message": "Expense Deleted Successfully"
    }

@app.put("/update-expense/{expense_id}")
def update_expense(expense_id: int, updated_expense: Expense):

    db: Session = SessionLocal()

    expense = db.query(models.ExpenseDB).filter(
        models.ExpenseDB.id == expense_id
    ).first()

    if expense is None:

        db.close()

        return {
            "message": "Expense Not Found"
        }

    expense.title = updated_expense.title
    expense.amount = updated_expense.amount
    expense.category = updated_expense.category
    expense.date = updated_expense.date

    db.commit()

    db.refresh(expense)

    db.close()

    return {
        "message": "Expense Updated Successfully",
        "data": expense
    }
