from fastapi import FastAPI, APIRouter, HTTPException, Depends, Header
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
from datetime import datetime

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Import auth after loading .env
from auth import (
    get_password_hash, verify_password,
    create_access_token, decode_access_token
)

from models import (
    Product, ProductCreate, ProductUpdate,
    Admin, AdminCreate, AdminLogin, Token
)

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Collections
products_collection = db.products
admins_collection = db.admins

# Create the main app without a prefix
app = FastAPI(title="LEGARE ESSENCE API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Security
security = HTTPBearer()

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ==================== AUTH MIDDLEWARE ====================

async def get_current_admin(credentials: HTTPAuthorizationCredentials = Depends(security)) -> Admin:
    """Verify JWT token and return current admin"""
    token = credentials.credentials
    email = decode_access_token(token)
    
    if email is None:
        raise HTTPException(status_code=401, detail="Token inválido ou expirado")
    
    admin_dict = await admins_collection.find_one({"email": email})
    if not admin_dict:
        raise HTTPException(status_code=401, detail="Usuário não encontrado")
    
    return Admin(**admin_dict)


# ==================== ADMIN ROUTES ====================

@api_router.post("/admin/register", response_model=Admin, tags=["Admin"])
async def register_admin(admin_data: AdminCreate):
    """Register a new admin user (primeira vez apenas)"""
    # Check if admin already exists
    existing = await admins_collection.find_one({"email": admin_data.email})
    if existing:
        raise HTTPException(status_code=400, detail="Email já cadastrado")
    
    # Hash password
    hashed_password = get_password_hash(admin_data.password)
    
    # Create admin
    admin = Admin(
        email=admin_data.email,
        name=admin_data.name
    )
    
    admin_dict = admin.dict()
    admin_dict["password"] = hashed_password
    
    await admins_collection.insert_one(admin_dict)
    
    logger.info(f"Admin registered: {admin.email}")
    return admin


@api_router.post("/admin/login", response_model=Token, tags=["Admin"])
async def login_admin(login_data: AdminLogin):
    """Admin login"""
    admin_dict = await admins_collection.find_one({"email": login_data.email})
    
    if not admin_dict:
        raise HTTPException(status_code=401, detail="Email ou senha incorretos")
    
    if not verify_password(login_data.password, admin_dict["password"]):
        raise HTTPException(status_code=401, detail="Email ou senha incorretos")
    
    # Create access token
    access_token = create_access_token(data={"sub": admin_dict["email"]})
    
    admin = Admin(**admin_dict)
    
    logger.info(f"Admin logged in: {admin.email}")
    
    return Token(access_token=access_token, admin=admin)


@api_router.get("/admin/me", response_model=Admin, tags=["Admin"])
async def get_current_admin_info(current_admin: Admin = Depends(get_current_admin)):
    """Get current admin info"""
    return current_admin


@api_router.patch("/admin/me/update", response_model=Admin, tags=["Admin"])
async def update_admin_profile(
    email: Optional[str] = None,
    name: Optional[str] = None,
    current_password: Optional[str] = None,
    new_password: Optional[str] = None,
    current_admin: Admin = Depends(get_current_admin)
):
    """Update admin profile (email, name, password)"""
    admin_dict = await admins_collection.find_one({"email": current_admin.email})
    
    if not admin_dict:
        raise HTTPException(status_code=404, detail="Admin não encontrado")
    
    update_data = {}
    
    # Update email
    if email and email != current_admin.email:
        # Check if new email already exists
        existing = await admins_collection.find_one({"email": email})
        if existing:
            raise HTTPException(status_code=400, detail="Este email já está em uso")
        update_data["email"] = email
    
    # Update name
    if name:
        update_data["name"] = name
    
    # Update password
    if new_password:
        if not current_password:
            raise HTTPException(status_code=400, detail="Senha atual é obrigatória para alterar a senha")
        
        if not verify_password(current_password, admin_dict["password"]):
            raise HTTPException(status_code=400, detail="Senha atual incorreta")
        
        update_data["password"] = get_password_hash(new_password)
    
    if update_data:
        await admins_collection.update_one(
            {"email": current_admin.email},
            {"$set": update_data}
        )
        
        logger.info(f"Admin profile updated: {current_admin.email}")
    
    # Get updated admin
    updated_admin_dict = await admins_collection.find_one({"email": update_data.get("email", current_admin.email)})
    return Admin(**updated_admin_dict)


# ==================== PRODUCT ROUTES (ADMIN) ====================

@api_router.post("/admin/products", response_model=Product, tags=["Products - Admin"])
async def create_product(
    product_data: ProductCreate,
    current_admin: Admin = Depends(get_current_admin)
):
    """Create a new product (admin only)"""
    product = Product(**product_data.dict())
    product_dict = product.dict()
    
    await products_collection.insert_one(product_dict)
    
    logger.info(f"Product created: {product.name} by {current_admin.email}")
    return product


@api_router.put("/admin/products/{product_id}", response_model=Product, tags=["Products - Admin"])
async def update_product(
    product_id: str,
    product_data: ProductUpdate,
    current_admin: Admin = Depends(get_current_admin)
):
    """Update a product (admin only)"""
    existing = await products_collection.find_one({"id": product_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    
    # Update only provided fields
    update_data = {k: v for k, v in product_data.dict(exclude_unset=True).items() if v is not None}
    update_data["updated_at"] = datetime.utcnow()
    
    await products_collection.update_one(
        {"id": product_id},
        {"$set": update_data}
    )
    
    updated = await products_collection.find_one({"id": product_id})
    
    logger.info(f"Product updated: {product_id} by {current_admin.email}")
    return Product(**updated)


@api_router.delete("/admin/products/{product_id}", tags=["Products - Admin"])
async def delete_product(
    product_id: str,
    current_admin: Admin = Depends(get_current_admin)
):
    """Delete a product (admin only)"""
    result = await products_collection.delete_one({"id": product_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    
    logger.info(f"Product deleted: {product_id} by {current_admin.email}")
    return {"message": "Produto removido com sucesso"}


@api_router.patch("/admin/products/{product_id}/toggle", response_model=Product, tags=["Products - Admin"])
async def toggle_product_status(
    product_id: str,
    current_admin: Admin = Depends(get_current_admin)
):
    """Toggle product active status (admin only)"""
    existing = await products_collection.find_one({"id": product_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    
    new_status = not existing.get("active", True)
    
    await products_collection.update_one(
        {"id": product_id},
        {"$set": {"active": new_status, "updated_at": datetime.utcnow()}}
    )
    
    updated = await products_collection.find_one({"id": product_id})
    
    logger.info(f"Product status toggled: {product_id} -> {new_status} by {current_admin.email}")
    return Product(**updated)


@api_router.get("/admin/products", response_model=List[Product], tags=["Products - Admin"])
async def get_all_products_admin(
    current_admin: Admin = Depends(get_current_admin)
):
    """Get all products including inactive (admin only)"""
    products = await products_collection.find().sort("created_at", -1).to_list(1000)
    return [Product(**product) for product in products]


# ==================== PRODUCT ROUTES (PUBLIC) ====================

@api_router.get("/products", response_model=List[Product], tags=["Products - Public"])
async def get_products(featured_only: bool = False):
    """Get all active products (ordered by featured first, then by creation date)"""
    query = {"active": True}
    if featured_only:
        query["featured"] = True
    
    # Sort: featured products first, then by creation date (newest first)
    products = await products_collection.find(query).sort([
        ("featured", -1),  # Featured first
        ("created_at", -1)  # Newest first
    ]).to_list(1000)
    
    return [Product(**product) for product in products]


@api_router.get("/products/{product_id}", response_model=Product, tags=["Products - Public"])
async def get_product(product_id: str):
    """Get a single product by ID"""
    product = await products_collection.find_one({"id": product_id, "active": True})
    
    if not product:
        raise HTTPException(status_code=404, detail="Produto não encontrado")
    
    return Product(**product)


# ==================== HEALTH CHECK ====================

@api_router.get("/", tags=["Health"])
async def root():
    return {
        "message": "LEGARE ESSENCE API",
        "version": "1.0.0",
        "status": "online"
    }


# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
async def startup_event():
    """Create indexes on startup"""
    # Create indexes for better performance
    await products_collection.create_index("id", unique=True)
    await products_collection.create_index("active")
    await products_collection.create_index("featured")
    await admins_collection.create_index("email", unique=True)
    
    logger.info("Database indexes created")
    
    # Check if default admin exists, if not create one
    existing_admin = await admins_collection.find_one({})
    if not existing_admin:
        default_admin = Admin(
            email="admin@legareessence.com",
            name="Admin"
        )
        default_admin_dict = default_admin.dict()
        default_admin_dict["password"] = get_password_hash("admin123")
        
        await admins_collection.insert_one(default_admin_dict)
        logger.info("Default admin created: admin@legareessence.com / admin123")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
