from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional
from datetime import datetime
import uuid


# Contact Submission Models
class ContactSubmissionCreate(BaseModel):
    name: str
    phone: str
    email: Optional[EmailStr] = None
    service: Optional[str] = None
    description: str
    urgency: str = "normal"

class ContactSubmission(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    service: Optional[str] = None
    description: str
    urgency: str = "normal"
    status: str = "pending"
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ContactSubmissionUpdate(BaseModel):
    status: Optional[str] = None


# Service Models
class ServiceCreate(BaseModel):
    name: str
    category: str
    description: str
    base_price: float
    duration: str

class Service(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    category: str
    description: str
    base_price: float
    duration: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ServiceUpdate(BaseModel):
    name: Optional[str] = None
    category: Optional[str] = None
    description: Optional[str] = None
    base_price: Optional[float] = None
    duration: Optional[str] = None


# Testimonial Models
class TestimonialCreate(BaseModel):
    name: str
    rating: int = Field(ge=1, le=5)
    comment: str
    service: str

class Testimonial(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    rating: int = Field(ge=1, le=5)
    comment: str
    service: str
    date: datetime = Field(default_factory=datetime.utcnow)
    approved: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)

class TestimonialUpdate(BaseModel):
    approved: Optional[bool] = None


# Pricing Models
class PricingService(BaseModel):
    name: str
    price: str
    duration: str

class PricingCategory(BaseModel):
    category: str
    services: List[PricingService]

class PricingResponse(BaseModel):
    pricing: List[PricingCategory]


# Company Info Model (Static)
class CompanyInfo(BaseModel):
    name: str = "repeon"
    phone: str = "+994 12 345 67 89"
    email: str = "info@repeon.az"
    address: str = "Nizami küçəsi 123, Bakı, Azərbaycan"
    working_hours: str = "Bazar ertəsi - Şənbə: 09:00 - 19:00"


# FAQ Model
class FAQ(BaseModel):
    question: str
    answer: str

class FAQResponse(BaseModel):
    faq: List[FAQ]