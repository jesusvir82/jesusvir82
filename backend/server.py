from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List
import uuid
from datetime import datetime

# Import our custom modules
from database import database
from routes import contact, services, testimonials, pricing
from models import CompanyInfo, FAQ, FAQResponse

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create the main app without a prefix
app = FastAPI(title="Repeon API", description="Laptop və PC Təmir Xidməti API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Models for backwards compatibility
class StatusCheck(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)

class StatusCheckCreate(BaseModel):
    client_name: str

# Original routes for backwards compatibility
@api_router.get("/")
async def root():
    return {"message": "Repeon API - Laptop və PC Təmir Xidməti"}

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    # Keep original functionality for testing
    return StatusCheck(**input.dict())

@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    # Return empty list for now
    return []

# Company info endpoint
@api_router.get("/company", response_model=CompanyInfo)
async def get_company_info():
    """Şirkət məlumatlarını gətirir"""
    return CompanyInfo()

# FAQ endpoint
@api_router.get("/faq", response_model=FAQResponse)
async def get_faq():
    """Tez-tez soruşulan sualları gətirir"""
    faq_data = [
        {
            "question": "Təmir üçün nə qədər vaxt lazımdır?",
            "answer": "Problem növündən asılı olaraq 1 saatdan 3 günə qədər vaxt tələb oluna bilər. Diaqnostikadan sonra dəqiq vaxt bildiririk."
        },
        {
            "question": "Zəmanət verirsizmi?",
            "answer": "Bəli, bütün təmir işlərimizə 6 ay zəmanət veririk. Hardware dəyişimlərinə 1 il zəmanət tətbiq olunur."
        },
        {
            "question": "Hansı marka cihazları təmir edirsiniz?",
            "answer": "Biz bütün markaların PC və laptoplarını təmir edirik: HP, Dell, Lenovo, Asus, Acer, Apple və s."
        },
        {
            "question": "Evə gəlmə xidmətiniz varmı?",
            "answer": "Bəli, Bakı şəhəri ərazisində evə gəlmə xidməti təqdim edirik. Əlavə xidmət haqqı 10 AZN-dir."
        }
    ]
    
    return FAQResponse(faq=[FAQ(**item) for item in faq_data])

# Include all route modules
api_router.include_router(contact.router)
api_router.include_router(services.router)
api_router.include_router(testimonials.router)
api_router.include_router(pricing.router)

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_db_client():
    await database.connect()
    await database.init_default_data()

@app.on_event("shutdown")
async def shutdown_db_client():
    await database.close()
