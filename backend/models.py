from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List
from datetime import datetime
import uuid

# Product Models
class ProductNotes(BaseModel):
    top: str
    heart: str
    base: str

class ProductBase(BaseModel):
    name: str
    subtitle: str  # Linha/marca
    description: str
    price: float
    notes: ProductNotes
    fixation: str  # Fixação/projeção
    occasion: str  # Ocasião
    volume: int  # ml
    image: str  # URL da imagem
    featured: bool = False
    active: bool = True

class ProductCreate(ProductBase):
    pass

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    subtitle: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    notes: Optional[ProductNotes] = None
    fixation: Optional[str] = None
    occasion: Optional[str] = None
    volume: Optional[int] = None
    image: Optional[str] = None
    featured: Optional[bool] = None
    active: Optional[bool] = None

class Product(ProductBase):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        json_schema_extra = {
            "example": {
                "id": "123e4567-e89b-12d3-a456-426614174000",
                "name": "Oud Impérial",
                "subtitle": "Essence Royale",
                "description": "Uma composição majestosa",
                "price": 1200,
                "notes": {
                    "top": "Bergamota, Cardamomo",
                    "heart": "Oud Cambojano, Jasmim",
                    "base": "Âmbar Cinza, Almíscar"
                },
                "fixation": "Alta fixação, 8-12 horas",
                "occasion": "Noite, Eventos Formais",
                "volume": 100,
                "image": "https://example.com/image.jpg",
                "featured": True,
                "active": True
            }
        }

# Admin User Models
class AdminBase(BaseModel):
    email: EmailStr
    name: str

class AdminCreate(AdminBase):
    password: str

class AdminLogin(BaseModel):
    email: EmailStr
    password: str

class Admin(AdminBase):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=datetime.utcnow)

    class Config:
        json_schema_extra = {
            "example": {
                "id": "123e4567-e89b-12d3-a456-426614174000",
                "email": "admin@legareessence.com",
                "name": "Admin"
            }
        }

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
    admin: Admin