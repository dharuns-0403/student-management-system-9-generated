from fastapi import FastAPI, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import uvicorn
from database import engine, SessionLocal, get_db
from models import Base

# Create database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Student Management System 9",
    version="1.0.0",
    description="Auto-generated API for Student Management System 9"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ============ HEALTH CHECKS ============

@app.get("/")
def read_root():
    return {"message": "Welcome to Student Management System 9 API"}

@app.get("/health")
def health_check():
    return {"status": "ok", "service": "Student Management System 9"}

# ============ AUTO-GENERATED ENDPOINTS ============

@app.get("/admins", response_model=List[Admin])
async def get_admins(page: int = 1, per_page: int = 10, db: Session = Depends(get_db)):
    """
    List all admins with pagination.

    Args:
        page (int): The page number. Defaults to 1.
        per_page (int): The number of items per page. Defaults to 10.
        db (Session): The database session.

    Returns:
        List[Admin]: A list of admins with pagination.
    """
    try:
        admins = db.query(Admin).offset((page - 1) * per_page).limit(per_page).all()
        total_admins = db.query(Admin).count()
        return {"admins": admins, "total": total_admins}
    except Exception as e:
        return {"error": str(e)}, 500


@app.post("/admins", response_model=Admin, status_code=201)
async def create_admin(admin: AdminCreate, db: Session = Depends(get_db)):
    """
    Create new admins.

    Args:
        admin (AdminCreate): The admin to create.
        db (Session): The database session.

    Returns:
        Admin: The created admin.
    """
    try:
        db_admin = Admin(**admin.dict())
        db.add(db_admin)
        db.commit()
        db.refresh(db_admin)
        return db_admin
    except IntegrityError:
        return {"error": "Admin with this email already exists"}, 400
    except Exception as e:
        db.rollback()
        return {"error": str(e)}, 500


@app.get("/admins/{id}", response_model=Admin)
async def get_admin(id: int, db: Session = Depends(get_db)):
    """
    Get an admin by ID.

    Args:
        id (int): The ID of the admin to get.
        db (Session): The database session.

    Returns:
        Admin: The admin with the given ID.
    """
    try:
        return db.query(Admin).filter(Admin.id == id).first()
    except Exception as e:
        return {"error": str(e)}, 500


@app.put("/admins/{id}", response_model=Admin)
async def update_admin(id: int, admin: AdminUpdate, db: Session = Depends(get_db)):
    """
    Update an admin.

    Args:
        id (int): The ID of the admin to update.
        admin (AdminUpdate): The updated admin.
        db (Session): The database session.

    Returns:
        Admin: The updated admin.
    """
    try:
        db_admin = db.query(Admin).filter(Admin.id == id).first()
        if db_admin:
            for key, value in admin.dict().items():
                setattr(db_admin, key, value)
            db.add(db_admin)
            db.commit()
            db.refresh(db_admin)
            return db_admin
        else:
            return {"error": "Admin not found"}, 404
    except Exception as e:
        db.rollback()
        return {"error": str(e)}, 500


@app.delete("/admins/{id}")
async def delete_admin(id: int, db: Session = Depends(get_db)):
    """
    Delete an admin.

    Args:
        id (int): The ID of the admin to delete.
        db (Session): The database session.

    Returns:
        None
    """
    try:
        db_admin = db.query(Admin).filter(Admin.id == id).first()
        if db_admin:
            db.delete(db_admin)
            db.commit()
            return {"message": "Admin deleted successfully"}
        else:
            return {"error": "Admin not found"}, 404
    except Exception as e:
        db.rollback()
        return {"error": str(e)}, 500


class Admin(BaseModel):
    id: int
    email: str
    password: str


class AdminCreate(BaseModel):
    email: str
    password: str


class AdminUpdate(BaseModel):
    email: Optional[str]
    password: Optional[str]

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
