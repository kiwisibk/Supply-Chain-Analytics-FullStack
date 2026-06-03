from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel


class MilestoneBase(BaseModel):
    name: str
    description: Optional[str] = None
    due_date: Optional[str] = None
    completed: bool = False
    completed_date: Optional[str] = None


class MilestoneCreate(MilestoneBase):
    project_id: int


class MilestoneUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    due_date: Optional[str] = None
    completed: Optional[bool] = None
    completed_date: Optional[str] = None


class Milestone(MilestoneBase):
    id: int
    project_id: int
    created_at: datetime

    model_config = {"from_attributes": True}


class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    status: str = "todo"
    priority: str = "medium"
    assignee: Optional[str] = None
    due_date: Optional[str] = None
    milestone_id: Optional[int] = None


class TaskCreate(TaskBase):
    project_id: int


class TaskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    assignee: Optional[str] = None
    due_date: Optional[str] = None
    milestone_id: Optional[int] = None


class Task(TaskBase):
    id: int
    project_id: int
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class RiskBase(BaseModel):
    title: str
    description: Optional[str] = None
    probability: str = "medium"
    impact: str = "medium"
    mitigation: Optional[str] = None
    status: str = "open"
    owner: Optional[str] = None


class RiskCreate(RiskBase):
    project_id: int


class RiskUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    probability: Optional[str] = None
    impact: Optional[str] = None
    mitigation: Optional[str] = None
    status: Optional[str] = None
    owner: Optional[str] = None


class Risk(RiskBase):
    id: int
    project_id: int
    created_at: datetime

    model_config = {"from_attributes": True}


class ProjectBase(BaseModel):
    name: str
    description: Optional[str] = None
    status: str = "planning"
    priority: str = "medium"
    project_manager: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    budget: float = 0
    actual_cost: float = 0
    progress: int = 0


class ProjectCreate(ProjectBase):
    pass


class ProjectUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    status: Optional[str] = None
    priority: Optional[str] = None
    project_manager: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    budget: Optional[float] = None
    actual_cost: Optional[float] = None
    progress: Optional[int] = None


class Project(ProjectBase):
    id: int
    created_at: datetime
    updated_at: datetime
    milestones: List[Milestone] = []
    tasks: List[Task] = []
    risks: List[Risk] = []

    model_config = {"from_attributes": True}


class ProjectSummary(ProjectBase):
    id: int
    created_at: datetime
    updated_at: datetime
    milestone_count: int = 0
    task_count: int = 0
    completed_task_count: int = 0
    open_risk_count: int = 0

    model_config = {"from_attributes": True}


class DashboardStats(BaseModel):
    total_projects: int
    active_projects: int
    completed_projects: int
    on_hold_projects: int
    total_budget: float
    total_actual_cost: float
    total_tasks: int
    completed_tasks: int
    open_risks: int
    upcoming_milestones: int
