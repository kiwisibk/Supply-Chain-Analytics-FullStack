"""Seed the database with sample PMO Navigator data."""
from database import SessionLocal, engine
import models

models.Base.metadata.create_all(bind=engine)

PROJECTS = [
    {
        "name": "ERP System Modernisation",
        "description": "Full migration from legacy SAP R/3 to SAP S/4HANA Cloud, including data migration and user training.",
        "status": "active",
        "priority": "critical",
        "project_manager": "Sandra Weber",
        "start_date": "2026-01-15",
        "end_date": "2026-12-31",
        "budget": 2_500_000,
        "actual_cost": 870_000,
        "progress": 35,
    },
    {
        "name": "Supply Chain Visibility Platform",
        "description": "Real-time tracking dashboard for Western Europe distribution network using IoT sensors and ML-based delay prediction.",
        "status": "active",
        "priority": "high",
        "project_manager": "Marcus Hartmann",
        "start_date": "2026-02-01",
        "end_date": "2026-09-30",
        "budget": 780_000,
        "actual_cost": 310_000,
        "progress": 48,
    },
    {
        "name": "Warehouse Automation – Hamburg DC",
        "description": "Introduction of autonomous mobile robots (AMR) and conveyor system upgrades at Hamburg distribution centre.",
        "status": "planning",
        "priority": "high",
        "project_manager": "Julia Braun",
        "start_date": "2026-07-01",
        "end_date": "2027-06-30",
        "budget": 4_200_000,
        "actual_cost": 45_000,
        "progress": 5,
    },
    {
        "name": "Supplier Portal 2.0",
        "description": "Rebuild of the supplier collaboration portal with EDI integration, document management and performance scorecards.",
        "status": "active",
        "priority": "medium",
        "project_manager": "Tobias Müller",
        "start_date": "2025-11-01",
        "end_date": "2026-06-30",
        "budget": 320_000,
        "actual_cost": 295_000,
        "progress": 88,
    },
    {
        "name": "ISO 9001:2015 Re-Certification",
        "description": "Preparation and audit activities for ISO 9001:2015 re-certification across all European manufacturing sites.",
        "status": "completed",
        "priority": "high",
        "project_manager": "Anna Schmidt",
        "start_date": "2025-09-01",
        "end_date": "2026-03-31",
        "budget": 95_000,
        "actual_cost": 91_500,
        "progress": 100,
    },
    {
        "name": "Carbon Footprint Reporting Tool",
        "description": "Development of an internal tool for Scope 1/2/3 emissions tracking aligned with CSRD reporting requirements.",
        "status": "on_hold",
        "priority": "medium",
        "project_manager": "Felix Roth",
        "start_date": "2026-03-01",
        "end_date": "2026-11-30",
        "budget": 210_000,
        "actual_cost": 38_000,
        "progress": 18,
    },
]

MILESTONES = {
    "ERP System Modernisation": [
        {"name": "Blueprint & Design Sign-off", "due_date": "2026-03-31", "completed": True, "completed_date": "2026-03-28"},
        {"name": "Development & Configuration Complete", "due_date": "2026-07-31", "completed": False},
        {"name": "User Acceptance Testing", "due_date": "2026-10-15", "completed": False},
        {"name": "Go-Live", "due_date": "2026-12-01", "completed": False},
    ],
    "Supply Chain Visibility Platform": [
        {"name": "Architecture Review", "due_date": "2026-02-28", "completed": True, "completed_date": "2026-02-25"},
        {"name": "IoT Integration MVP", "due_date": "2026-05-15", "completed": True, "completed_date": "2026-05-20"},
        {"name": "ML Model Deployment", "due_date": "2026-07-31", "completed": False},
        {"name": "Platform Go-Live", "due_date": "2026-09-30", "completed": False},
    ],
    "Supplier Portal 2.0": [
        {"name": "Requirements Freeze", "due_date": "2025-12-01", "completed": True, "completed_date": "2025-11-29"},
        {"name": "Beta Release to Key Suppliers", "due_date": "2026-04-30", "completed": True, "completed_date": "2026-05-02"},
        {"name": "Full Production Launch", "due_date": "2026-06-30", "completed": False},
    ],
}

TASKS = {
    "ERP System Modernisation": [
        {"title": "Data migration script – Customer Master", "status": "done", "priority": "high", "assignee": "Leon Fischer"},
        {"title": "Data migration script – Vendor Master", "status": "done", "priority": "high", "assignee": "Leon Fischer"},
        {"title": "Finance module configuration", "status": "in_progress", "priority": "critical", "assignee": "Petra König"},
        {"title": "HR module configuration", "status": "in_progress", "priority": "high", "assignee": "Petra König"},
        {"title": "Integration testing – BW/4HANA connector", "status": "todo", "priority": "high", "assignee": "Thomas Becker"},
        {"title": "End-user training material – Finance", "status": "todo", "priority": "medium", "assignee": "Sandra Weber"},
        {"title": "Cutover plan documentation", "status": "todo", "priority": "critical", "assignee": "Sandra Weber"},
    ],
    "Supply Chain Visibility Platform": [
        {"title": "Set up Kafka event streaming cluster", "status": "done", "priority": "critical", "assignee": "Oliver Lange"},
        {"title": "Sensor data ingestion pipeline", "status": "done", "priority": "high", "assignee": "Oliver Lange"},
        {"title": "Train delay-prediction model v1", "status": "in_progress", "priority": "high", "assignee": "Laura Bauer"},
        {"title": "Build React dashboard – live map view", "status": "in_progress", "priority": "medium", "assignee": "Nina Hoffmann"},
        {"title": "Load testing – 10 k events/sec", "status": "todo", "priority": "high", "assignee": "Oliver Lange"},
        {"title": "Security penetration test", "status": "todo", "priority": "critical", "assignee": "Marcus Hartmann"},
    ],
    "Warehouse Automation – Hamburg DC": [
        {"title": "Vendor selection – AMR supplier RFP", "status": "in_progress", "priority": "critical", "assignee": "Julia Braun"},
        {"title": "Site survey & floor plan update", "status": "done", "priority": "high", "assignee": "Klaus Werner"},
        {"title": "Safety risk assessment", "status": "todo", "priority": "critical", "assignee": "Klaus Werner"},
        {"title": "Network infrastructure upgrade plan", "status": "todo", "priority": "high", "assignee": "IT Team"},
    ],
    "Supplier Portal 2.0": [
        {"title": "EDI X12 850 integration", "status": "done", "priority": "high", "assignee": "Dirk Vogt"},
        {"title": "Supplier scorecard module", "status": "done", "priority": "medium", "assignee": "Dirk Vogt"},
        {"title": "Performance UAT with 5 pilot suppliers", "status": "in_progress", "priority": "high", "assignee": "Tobias Müller"},
        {"title": "Bug-fix sprint – round 3", "status": "in_progress", "priority": "high", "assignee": "Dirk Vogt"},
        {"title": "Production deployment runbook", "status": "todo", "priority": "critical", "assignee": "Tobias Müller"},
    ],
}

RISKS = {
    "ERP System Modernisation": [
        {
            "title": "Key consultant unavailability",
            "description": "Lead SAP architect may leave the project in Q3.",
            "probability": "medium",
            "impact": "high",
            "mitigation": "Identify backup consultant; document all design decisions.",
            "status": "open",
            "owner": "Sandra Weber",
        },
        {
            "title": "Data quality issues in legacy system",
            "description": "Incomplete vendor master records discovered during extraction.",
            "probability": "high",
            "impact": "high",
            "mitigation": "Dedicated data cleansing sprint scheduled for June.",
            "status": "open",
            "owner": "Leon Fischer",
        },
        {
            "title": "Scope creep from Finance team",
            "description": "Additional reporting requirements added post-blueprint.",
            "probability": "high",
            "impact": "medium",
            "mitigation": "Change-control board review required for any scope additions.",
            "status": "mitigated",
            "owner": "Sandra Weber",
        },
    ],
    "Supply Chain Visibility Platform": [
        {
            "title": "IoT sensor connectivity in legacy warehouses",
            "description": "Some sites lack reliable Wi-Fi coverage for sensor telemetry.",
            "probability": "medium",
            "impact": "high",
            "mitigation": "Deploy LoRaWAN gateways as fallback; pilot at Hamburg site.",
            "status": "open",
            "owner": "Marcus Hartmann",
        },
        {
            "title": "ML model accuracy below SLA threshold",
            "description": "Initial model accuracy at 78 %; SLA requires ≥ 85 %.",
            "probability": "medium",
            "impact": "medium",
            "mitigation": "Gather 3 additional months of labelled training data.",
            "status": "open",
            "owner": "Laura Bauer",
        },
    ],
    "Warehouse Automation – Hamburg DC": [
        {
            "title": "Construction permit delays",
            "description": "Conveyor installation requires structural permits from Hamburg city.",
            "probability": "medium",
            "impact": "high",
            "mitigation": "Engage permit consultants; allow 8-week buffer in schedule.",
            "status": "open",
            "owner": "Julia Braun",
        },
    ],
}


def seed():
    db = SessionLocal()
    try:
        if db.query(models.Project).count() > 0:
            print("Database already seeded. Skipping.")
            return

        project_map = {}
        for data in PROJECTS:
            proj = models.Project(**data)
            db.add(proj)
            db.flush()
            project_map[data["name"]] = proj.id

        db.flush()

        for proj_name, milestones in MILESTONES.items():
            proj_id = project_map[proj_name]
            for m in milestones:
                db.add(models.Milestone(project_id=proj_id, **m))

        for proj_name, tasks in TASKS.items():
            proj_id = project_map[proj_name]
            for t in tasks:
                db.add(models.Task(project_id=proj_id, **t))

        for proj_name, risks in RISKS.items():
            proj_id = project_map[proj_name]
            for r in risks:
                db.add(models.Risk(project_id=proj_id, **r))

        db.commit()
        print(f"Seeded {len(PROJECTS)} projects with milestones, tasks, and risks.")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
