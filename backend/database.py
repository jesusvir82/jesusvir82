from motor.motor_asyncio import AsyncIOMotorClient
import os
from typing import List
from datetime import datetime
from models import ContactSubmission, Service, Testimonial
import logging

logger = logging.getLogger(__name__)

class Database:
    def __init__(self):
        self.client = None
        self.db = None
    
    async def connect(self):
        try:
            self.client = AsyncIOMotorClient(os.environ['MONGO_URL'])
            self.db = self.client[os.environ.get('DB_NAME', 'repeon_db')]
            logger.info("Connected to MongoDB successfully")
        except Exception as e:
            logger.error(f"Failed to connect to MongoDB: {e}")
            raise
    
    async def close(self):
        if self.client:
            self.client.close()
            logger.info("MongoDB connection closed")

    # Contact Submissions
    async def create_contact_submission(self, submission: ContactSubmission) -> ContactSubmission:
        try:
            result = await self.db.contact_submissions.insert_one(submission.dict())
            return submission
        except Exception as e:
            logger.error(f"Error creating contact submission: {e}")
            raise
    
    async def get_contact_submissions(self) -> List[ContactSubmission]:
        try:
            cursor = self.db.contact_submissions.find().sort("created_at", -1)
            submissions = await cursor.to_list(length=100)
            return [ContactSubmission(**submission) for submission in submissions]
        except Exception as e:
            logger.error(f"Error fetching contact submissions: {e}")
            raise
    
    async def update_contact_submission(self, submission_id: str, update_data: dict) -> bool:
        try:
            result = await self.db.contact_submissions.update_one(
                {"id": submission_id},
                {"$set": {**update_data, "updated_at": datetime.utcnow()}}
            )
            return result.modified_count > 0
        except Exception as e:
            logger.error(f"Error updating contact submission: {e}")
            raise

    # Services
    async def create_service(self, service: Service) -> Service:
        try:
            result = await self.db.services.insert_one(service.dict())
            return service
        except Exception as e:
            logger.error(f"Error creating service: {e}")
            raise
    
    async def get_services(self) -> List[Service]:
        try:
            cursor = self.db.services.find().sort("created_at", -1)
            services = await cursor.to_list(length=100)
            return [Service(**service) for service in services]
        except Exception as e:
            logger.error(f"Error fetching services: {e}")
            raise
    
    async def update_service(self, service_id: str, update_data: dict) -> bool:
        try:
            result = await self.db.services.update_one(
                {"id": service_id},
                {"$set": {**update_data, "updated_at": datetime.utcnow()}}
            )
            return result.modified_count > 0
        except Exception as e:
            logger.error(f"Error updating service: {e}")
            raise

    # Testimonials
    async def create_testimonial(self, testimonial: Testimonial) -> Testimonial:
        try:
            result = await self.db.testimonials.insert_one(testimonial.dict())
            return testimonial
        except Exception as e:
            logger.error(f"Error creating testimonial: {e}")
            raise
    
    async def get_testimonials(self, approved_only: bool = True) -> List[Testimonial]:
        try:
            filter_query = {"approved": True} if approved_only else {}
            cursor = self.db.testimonials.find(filter_query).sort("date", -1)
            testimonials = await cursor.to_list(length=100)
            return [Testimonial(**testimonial) for testimonial in testimonials]
        except Exception as e:
            logger.error(f"Error fetching testimonials: {e}")
            raise
    
    async def update_testimonial(self, testimonial_id: str, update_data: dict) -> bool:
        try:
            result = await self.db.testimonials.update_one(
                {"id": testimonial_id},
                {"$set": update_data}
            )
            return result.modified_count > 0
        except Exception as e:
            logger.error(f"Error updating testimonial: {e}")
            raise

    # Initialize default data
    async def init_default_data(self):
        try:
            # Check if services already exist
            services_count = await self.db.services.count_documents({})
            if services_count == 0:
                await self._create_default_services()
            
            # Check if testimonials already exist  
            testimonials_count = await self.db.testimonials.count_documents({})
            if testimonials_count == 0:
                await self._create_default_testimonials()
                
            logger.info("Default data initialized")
        except Exception as e:
            logger.error(f"Error initializing default data: {e}")
    
    async def _create_default_services(self):
        default_services = [
            {"name": "PC Təmiri", "category": "desktop", "description": "Masaüstü kompüterlər üçün tam təmir xidməti", "base_price": 25, "duration": "2-4 saat"},
            {"name": "Laptop Təmiri", "category": "laptop", "description": "Bütün marka laptoplar üçün peşəkar təmir", "base_price": 30, "duration": "4-8 saat"},
            {"name": "Virus Təmizlənməsi", "category": "software", "description": "Tam antivirus və təhlükəsizlik xidməti", "base_price": 15, "duration": "1-2 saat"},
            {"name": "Hardware Dəyişimi", "category": "hardware", "description": "RAM, HDD, SSD və digər komponentlərin dəyişimi", "base_price": 20, "duration": "1-3 saat"},
            {"name": "Sistem Quraşdırılması", "category": "software", "description": "Windows və proqram təminatı quraşdırılması", "base_price": 25, "duration": "2-3 saat"},
            {"name": "Məlumat Bərpası", "category": "data", "description": "İtirilmiş faylların bərpası xidməti", "base_price": 40, "duration": "4-24 saat"}
        ]
        
        for service_data in default_services:
            service = Service(**service_data)
            await self.db.services.insert_one(service.dict())
    
    async def _create_default_testimonials(self):
        from datetime import datetime, timedelta
        
        default_testimonials = [
            {"name": "Əli Məmmədov", "rating": 5, "comment": "Çox peşəkar xidmət! Laptopum sürətli və keyfiyyətli təmir olundu. Təşəkkür edirəm!", "service": "Laptop təmiri", "date": datetime.utcnow() - timedelta(days=10), "approved": True},
            {"name": "Leyla Həsənova", "rating": 5, "comment": "Kompüterimin virus problemi tamamilə həll olundu. Qiymət də çox münasibdir.", "service": "Virus təmizlənməsi", "date": datetime.utcnow() - timedelta(days=15), "approved": True},
            {"name": "Rəşad Quliyev", "rating": 5, "comment": "Sürətli xidmət və zəmanətli iş. Repeon komandası əla işləyir!", "service": "Hardware dəyişimi", "date": datetime.utcnow() - timedelta(days=18), "approved": True},
            {"name": "Nigar Əliyeva", "rating": 5, "comment": "Laptopumun ekranı dəyişdirildi, indi yeni kimi işləyir. Çox razıyam!", "service": "Ekran dəyişimi", "date": datetime.utcnow() - timedelta(days=20), "approved": True}
        ]
        
        for testimonial_data in default_testimonials:
            testimonial = Testimonial(**testimonial_data)
            await self.db.testimonials.insert_one(testimonial.dict())

# Global database instance
database = Database()