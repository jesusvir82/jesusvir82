from fastapi import APIRouter, HTTPException, status
from models import PricingResponse, PricingCategory, PricingService
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/pricing", tags=["pricing"])


@router.get("/", response_model=PricingResponse)
async def get_pricing():
    """Qiymət cədvəlini gətirir"""
    try:
        # Static pricing data (can be moved to database later)
        pricing_data = [
            {
                "category": "Diaqnostika",
                "services": [
                    {"name": "Ümumi diaqnostika", "price": "10 AZN", "duration": "30 dəq"},
                    {"name": "Hardware test", "price": "15 AZN", "duration": "1 saat"},
                    {"name": "Performans analizi", "price": "20 AZN", "duration": "1 saat"}
                ]
            },
            {
                "category": "Software Xidmətləri",
                "services": [
                    {"name": "Windows quraşdırılması", "price": "25 AZN", "duration": "2 saat"},
                    {"name": "Virus təmizlənməsi", "price": "15 AZN", "duration": "1 saat"},
                    {"name": "Driver yenilənməsi", "price": "10 AZN", "duration": "30 dəq"},
                    {"name": "Proqram quraşdırılması", "price": "5 AZN", "duration": "15 dəq"}
                ]
            },
            {
                "category": "Hardware Təmiri",
                "services": [
                    {"name": "RAM dəyişimi", "price": "20 AZN + hissə", "duration": "30 dəq"},
                    {"name": "Hard disk dəyişimi", "price": "25 AZN + hissə", "duration": "1 saat"},
                    {"name": "Ekran təmiri", "price": "50 AZN + hissə", "duration": "3 saat"},
                    {"name": "Klaviatura dəyişimi", "price": "40 AZN + hissə", "duration": "2 saat"},
                    {"name": "Batareya dəyişimi", "price": "30 AZN + hissə", "duration": "1 saat"}
                ]
            }
        ]
        
        # Convert to Pydantic models
        pricing_categories = [
            PricingCategory(
                category=category["category"],
                services=[
                    PricingService(**service) for service in category["services"]
                ]
            ) for category in pricing_data
        ]
        
        return PricingResponse(pricing=pricing_categories)
        
    except Exception as e:
        logger.error(f"Error getting pricing: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Qiymət cədvəli gətirilərkən xəta baş verdi"
        )


@router.get("/categories", response_model=dict)
async def get_pricing_categories():
    """Qiymət kateqoriyalarını gətirir"""
    try:
        pricing_response = await get_pricing()
        categories = [category.category for category in pricing_response.pricing]
        
        return {
            "categories": categories,
            "total_categories": len(categories)
        }
        
    except Exception as e:
        logger.error(f"Error getting pricing categories: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Qiymət kateqoriyaları gətirilərkən xəta baş verdi"
        )


@router.get("/estimate", response_model=dict)
async def get_price_estimate(service_type: str = None, urgency: str = "normal"):
    """Xidmət qiyməti təxminini hesablayır"""
    try:
        base_prices = {
            "pc-repair": 25,
            "laptop-repair": 30,
            "virus-cleanup": 15,
            "data-recovery": 40,
            "hardware-upgrade": 35,
            "system-install": 25
        }
        
        urgency_multipliers = {
            "low": 1.0,
            "normal": 1.0,
            "high": 1.2,
            "urgent": 1.5
        }
        
        if service_type not in base_prices:
            return {
                "error": "Xidmət növü tapılmadı",
                "available_services": list(base_prices.keys())
            }
        
        base_price = base_prices[service_type]
        multiplier = urgency_multipliers.get(urgency, 1.0)
        estimated_price = base_price * multiplier
        
        return {
            "service_type": service_type,
            "urgency": urgency,
            "base_price": base_price,
            "urgency_multiplier": multiplier,
            "estimated_price": round(estimated_price, 2),
            "currency": "AZN",
            "note": "Qiymət təxminidir və problemin mürəkkəbliyindən asılı olaraq dəyişə bilər"
        }
        
    except Exception as e:
        logger.error(f"Error calculating price estimate: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Qiymət təxmini hesablanarkən xəta baş verdi"
        )