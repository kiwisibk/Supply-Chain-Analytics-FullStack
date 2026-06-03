from datetime import date, timedelta
from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

import models
import schemas
from database import get_db

router = APIRouter(prefix="/projects", tags=["projects"])


@router.get("/", response_model=List[schemas.ProjectSummary])
def list_projects(db: Session = Depends(get_db)):
    projects = db.query(models.Project).order_by(models.Project.created_at.desc()).all()
    result = []
    for p in projects:
        completed_tasks = sum(1 for t in p.tasks if t.status == "done")
        open_risks = sum(1 for r in p.risks if r.status == "open")
        summary = schemas.ProjectSummary(
            id=p.id,
            name=p.name,
            description=p.description,
            status=p.status,
            priority=p.priority,
            project_manager=p.project_manager,
            start_date=p.start_date,
            end_date=p.end_date,
            budget=p.budget,
            actual_cost=p.actual_cost,
            progress=p.progress,
            created_at=p.created_at,
            updated_at=p.updated_at,
            milestone_count=len(p.milestones),
            task_count=len(p.tasks),
            completed_task_count=completed_tasks,
            open_risk_count=open_risks,
        )
        result.append(summary)
    return result


@router.post("/", response_model=schemas.Project, status_code=201)
def create_project(project: schemas.ProjectCreate, db: Session = Depends(get_db)):
    db_project = models.Project(**project.model_dump())
    db.add(db_project)
    db.commit()
    db.refresh(db_project)
    return db_project


@router.get("/dashboard", response_model=schemas.DashboardStats)
def get_dashboard_stats(db: Session = Depends(get_db)):
    projects = db.query(models.Project).all()
    tasks = db.query(models.Task).all()
    risks = db.query(models.Risk).all()
    milestones = db.query(models.Milestone).all()

    today = date.today()
    next_30 = today + timedelta(days=30)

    upcoming = sum(
        1 for m in milestones
        if not m.completed and m.due_date
        and today.isoformat() <= m.due_date <= next_30.isoformat()
    )

    return schemas.DashboardStats(
        total_projects=len(projects),
        active_projects=sum(1 for p in projects if p.status == "active"),
        completed_projects=sum(1 for p in projects if p.status == "completed"),
        on_hold_projects=sum(1 for p in projects if p.status == "on_hold"),
        total_budget=sum(p.budget for p in projects),
        total_actual_cost=sum(p.actual_cost for p in projects),
        total_tasks=len(tasks),
        completed_tasks=sum(1 for t in tasks if t.status == "done"),
        open_risks=sum(1 for r in risks if r.status == "open"),
        upcoming_milestones=upcoming,
    )


@router.get("/{project_id}", response_model=schemas.Project)
def get_project(project_id: int, db: Session = Depends(get_db)):
    project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    return project


@router.put("/{project_id}", response_model=schemas.Project)
def update_project(project_id: int, update: schemas.ProjectUpdate, db: Session = Depends(get_db)):
    project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    for field, value in update.model_dump(exclude_unset=True).items():
        setattr(project, field, value)
    db.commit()
    db.refresh(project)
    return project


@router.delete("/{project_id}", status_code=204)
def delete_project(project_id: int, db: Session = Depends(get_db)):
    project = db.query(models.Project).filter(models.Project.id == project_id).first()
    if not project:
        raise HTTPException(status_code=404, detail="Project not found")
    db.delete(project)
    db.commit()
