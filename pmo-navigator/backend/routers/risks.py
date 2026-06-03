from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

import models
import schemas
from database import get_db

router = APIRouter(prefix="/risks", tags=["risks"])


@router.get("/project/{project_id}", response_model=List[schemas.Risk])
def list_risks(project_id: int, db: Session = Depends(get_db)):
    return db.query(models.Risk).filter(models.Risk.project_id == project_id).all()


@router.post("/", response_model=schemas.Risk, status_code=201)
def create_risk(risk: schemas.RiskCreate, db: Session = Depends(get_db)):
    project = db.query(models.Project).filter(models.Project.id == risk.project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    db_risk = models.Risk(**risk.model_dump())
    db.add(db_risk)
    db.commit()
    db.refresh(db_risk)
    return db_risk


@router.put("/{risk_id}", response_model=schemas.Risk)
def update_risk(risk_id: int, update: schemas.RiskUpdate, db: Session = Depends(get_db)):
    risk = db.query(models.Risk).filter(models.Risk.id == risk_id).first()
    if not risk:
        raise HTTPException(status_code=404, detail="Risk not found")
    for field, value in update.model_dump(exclude_unset=True).items():
        setattr(risk, field, value)
    db.commit()
    db.refresh(risk)
    return risk


@router.delete("/{risk_id}", status_code=204)
def delete_risk(risk_id: int, db: Session = Depends(get_db)):
    risk = db.query(models.Risk).filter(models.Risk.id == risk_id).first()
    if not risk:
        raise HTTPException(status_code=404, detail="Risk not found")
    db.delete(risk)
    db.commit()
