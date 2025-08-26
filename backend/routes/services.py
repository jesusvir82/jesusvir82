from fastapi import APIRouter, HTTPException, status
from typing import List
from models import Service, ServiceCreate, ServiceUpdate
from database import database
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/services", tags=["services"])


@router.get("/", response_model=List[Service])
async def get_services():
    """Bütün xidmətləri gətirir"""
    try:
        services = await database.get_services()
        return services
    except Exception as e:
        logger.error(f"Error fetching services: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Xidmətlər gətirilərkən xəta baş verdi"
        )


@router.post("/", response_model=Service)
async def create_service(service_data: ServiceCreate):
    """Yeni xidmət yaradır (admin üçün)"""
    try:
        # Validation
        if not service_data.name.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Xidmət adı tələb olunur"
            )
        
        if service_data.base_price <= 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Qiymət 0-dan böyük olmalıdır"
            )
        
        # Create service
        service = Service(**service_data.dict())
        result = await database.create_service(service)
        
        logger.info(f"New service created: {result.id}")
        return result
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error creating service: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Xidmət yaradılarkən xəta baş verdi"
        )


@router.put("/{service_id}", response_model=dict)
async def update_service(service_id: str, update_data: ServiceUpdate):
    """Xidməti yeniləyir (admin üçün)"""
    try:
        # Validation
        if update_data.base_price is not None and update_data.base_price <= 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Qiymət 0-dan böyük olmalıdır"
            )
        
        # Update service
        updated = await database.update_service(
            service_id, 
            update_data.dict(exclude_unset=True)
        )
        
        if not updated:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Xidmət tapılmadı"
            )
        
        logger.info(f"Service updated: {service_id}")
        return {"message": "Xidmət uğurla yeniləndi", "success": True}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating service: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Xidmət yenilənərkən xəta baş verdi"
        )


@router.get("/categories", response_model=dict)
async def get_service_categories():
    """Xidmət kateqoriyalarını gətirir"""
    try:
        services = await database.get_services()
        
        # Group services by category
        categories = {}
        for service in services:
            if service.category not in categories:
                categories[service.category] = []
            categories[service.category].append({
                "id": service.id,
                "name": service.name,
                "description": service.description,
                "base_price": service.base_price,
                "duration": service.duration
            })
        
        return {"categories": categories}
        
    except Exception as e:
        logger.error(f"Error getting service categories: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Kateqoriyalar gətirilərkən xəta baş verdi"
        )


@router.get("/popular", response_model=List[Service])
async def get_popular_services():
    """Populyar xidmətləri gətirir"""
    try:
        services = await database.get_services()
        
        # For now, return first 3 services as popular
        # In future, this could be based on actual usage stats
        popular_services = services[:3] if len(services) >= 3 else services
        
        return popular_services
        
    except Exception as e:
        logger.error(f"Error getting popular services: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Populyar xidmətlər gətirilərkən xəta baş verdi"
        )