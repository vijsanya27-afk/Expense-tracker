from fastapi import FastAPI, Request
from fastapi.templating import Jinja2Templates

app = FastAPI()

templates = Jinja2Templates(directory="templates")


@app.get("/login-page")

def login_page(request: Request):

    return templates.TemplateResponse(
        "login.html",
        {"request": request}
    )