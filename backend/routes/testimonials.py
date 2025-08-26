from fastapi import APIRouter, HTTPException, status
from typing import List
from models import Testimonial, TestimonialCreate, TestimonialUpdate
from database import database
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/testimonials", tags=["testimonials"])


@router.get("/", response_model=List[Testimonial])
async def get_testimonials():
    """Təsdiqlənmiş müştəri rəylərini gətirir"""
    try:
        testimonials = await database.get_testimonials(approved_only=True)
        return testimonials
    except Exception as e:
        logger.error(f"Error fetching testimonials: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Rəylər gətirilərkən xəta baş verdi"
        )


@router.get("/all", response_model=List[Testimonial])
async def get_all_testimonials():
    """Bütün rəyləri gətirir (admin üçün)"""
    try:
        testimonials = await database.get_testimonials(approved_only=False)
        return testimonials
    except Exception as e:
        logger.error(f"Error fetching all testimonials: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Rəylər gətirilərkən xəta baş verdi"
        )


@router.post("/", response_model=Testimonial)
async def create_testimonial(testimonial_data: TestimonialCreate):
    """Yeni müştəri rəyi əlavə edir"""
    try:
        # Validation
        if not testimonial_data.name.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Ad tələb olunur"
            )
        
        if len(testimonial_data.comment.strip()) < 10:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Rəy ən azı 10 simvoldan ibarət olmalıdır"
            )
        
        if not (1 <= testimonial_data.rating <= 5):
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Reytinq 1-5 arasında olmalıdır"
            )
        
        # Create testimonial (awaiting approval)
        testimonial = Testimonial(**testimonial_data.dict(), approved=False)
        result = await database.create_testimonial(testimonial)
        
        logger.info(f"New testimonial created: {result.id}")
        return result
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error creating testimonial: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Rəy əlavə edilərkən xəta baş verdi"
        )


@router.put("/{testimonial_id}/approve", response_model=dict)
async def approve_testimonial(testimonial_id: str):
    """Rəyi təsdiqləyir (admin üçün)"""
    try:
        updated = await database.update_testimonial(
            testimonial_id, 
            {"approved": True}
        )
        
        if not updated:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Rəy tapılmadı"
            )
        
        logger.info(f"Testimonial approved: {testimonial_id}")
        return {"message": "Rəy təsdiqləndi", "success": True}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error approving testimonial: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Rəy təsdiqləmək xəta baş verdi"
        )


@router.put("/{testimonial_id}/reject", response_model=dict)
async def reject_testimonial(testimonial_id: str):
    """Rəyi rədd edir (admin üçün)"""
    try:
        updated = await database.update_testimonial(
            testimonial_id, 
            {"approved": False}
        )
        
        if not updated:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Rəy tapılmadı"
            )
        
        logger.info(f"Testimonial rejected: {testimonial_id}")
        return {"message": "Rəy rədd edildi", "success": True}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error rejecting testimonial: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Rəy rədd edərkən xəta baş verdi"
        )


@router.get("/stats", response_model=dict)
async def get_testimonial_stats():
    """Rəy statistikalarını gətirir"""
    try:
        all_testimonials = await database.get_testimonials(approved_only=False)
        approved_testimonials = await database.get_testimonials(approved_only=True)
        
        total = len(all_testimonials)
        approved = len(approved_testimonials)
        pending = total - approved
        
        # Calculate average rating
        if approved > 0:
            avg_rating = sum(t.rating for t in approved_testimonials) / approved
            avg_rating = round(avg_rating, 1)
        else:
            avg_rating = 0
        
        return {
            "total_testimonials": total,
            "approved": approved,
            "pending_approval": pending,
            "average_rating": avg_rating,
            "approval_rate": round((approved / total * 100) if total > 0 else 0, 2)
        }
        
    except Exception as e:
        logger.error(f"Error getting testimonial stats: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Statistikalar əldə edilərkən xəta baş verdi"
        )