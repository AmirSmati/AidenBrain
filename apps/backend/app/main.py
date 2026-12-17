# apps/backend/app/main.py
from fastapi import FastAPI

app = FastAPI(title="Aiden's Brain API")

@app.get("/health")
def health():
    return {"status" : "ok",
            "version": "0.1.0"}