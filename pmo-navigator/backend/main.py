from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine
import models
from routers import projects, milestones, tasks, risks
from seed import seed

models.Base.metadata.create_all(bind=engine)
seed()

app = FastAPI(title="PMO Navigator API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(projects.router, prefix="/api")
app.include_router(milestones.router, prefix="/api")
app.include_router(tasks.router, prefix="/api")
app.include_router(risks.router, prefix="/api")


@app.get("/api/health")
def health():
    return {"status": "ok"}
