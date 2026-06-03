from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

import models
import schemas
from database import get_db

router = APIRouter(prefix="/milestones", tags=["milestones"])


@router.get("/project/{project_id}", response_model=List[schemas.Milestone])
def list_milestones(project_id: int, db: Session = Depends(get_db)):
    return db.query(models.Milestone).filter(models.Milestone.project_id == project_id).all()


@router.post("/", response_model=schemas.Milestone, status_code=201)
def create_milestone(milestone: schemas.MilestoneCreate, db: Session = Depends(get_db)):
    project = db.query(models.Project).filter(models.Project.id == milestone.project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    db_milestone = models.Milestone(**milestone.model_dump())
    db.add(db_milestone)
    db.commit()
    db.refresh(db_milestone)
    return db_milestone


@router.put("/{milestone_id}", response_model=schemas.Milestone)
def update_milestone(milestone_id: int, update: schemas.MilestoneUpdate, db: Session = Depends(get_db)):
    milestone = db.query(models.Milestone).filter(models.Milestone.id == milestone_id).first()
    if not milestone:
        raise HTTPException(status_code=404, detail="Milestone not found")
    for field, value in update.model_dump(exclude_unset=True).items():
        setattr(milestone, field, value)
    db.commit()
    db.refresh(milestone)
    return milestone


@router.delete("/{milestone_id}", status_code=204)
def delete_milestone(milestone_id: int, db: Session = Depends(get_db)):
    milestone = db.query(models.Milestone).filter(models.Milestone.id == milestone_id).first()
    if not milestone:
        raise HTTPException(status_code=404, detail="Milestone not found")
    db.delete(milestone)
    db.commit()
