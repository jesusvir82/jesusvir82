from fastapi import APIRouter, HTTPException, status
from typing import List
from models import ContactSubmission, ContactSubmissionCreate, ContactSubmissionUpdate
from database import database
import logging

logger = logging.getLogger(__name__)
router = APIRouter(prefix="/contact", tags=["contact"])


@router.post("/", response_model=ContactSubmission)
async def create_contact_submission(submission_data: ContactSubmissionCreate):
    """Yeni əlaqə sorğusu yaradır"""
    try:
        # Validate phone number format (basic validation)
        if not submission_data.phone.strip():
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Telefon nömrəsi tələb olunur"
            )
        
        # Validate description
        if len(submission_data.description.strip()) < 10:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Problem təsviri ən azı 10 simvoldan ibarət olmalıdır"
            )
        
        # Create submission
        submission = ContactSubmission(**submission_data.dict())
        result = await database.create_contact_submission(submission)
        
        logger.info(f"New contact submission created: {result.id}")
        return result
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error creating contact submission: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Sorğu göndərilməsində xəta baş verdi"
        )


@router.get("/", response_model=List[ContactSubmission])
async def get_contact_submissions():
    """Bütün əlaqə sorğularını gətirir (admin üçün)"""
    try:
        submissions = await database.get_contact_submissions()
        return submissions
    except Exception as e:
        logger.error(f"Error fetching contact submissions: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Sorğular gətirilərkən xəta baş verdi"
        )


@router.put("/{submission_id}", response_model=dict)
async def update_contact_submission(submission_id: str, update_data: ContactSubmissionUpdate):
    """Əlaqə sorğusunun statusunu yeniləyir"""
    try:
        # Validate status
        valid_statuses = ["pending", "contacted", "in_progress", "completed", "cancelled"]
        if update_data.status and update_data.status not in valid_statuses:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail=f"Yanlış status. İcazə verilən: {', '.join(valid_statuses)}"
            )
        
        # Update submission
        updated = await database.update_contact_submission(
            submission_id, 
            update_data.dict(exclude_unset=True)
        )
        
        if not updated:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Sorğu tapılmadı"
            )
        
        logger.info(f"Contact submission updated: {submission_id}")
        return {"message": "Sorğu uğurla yeniləndi", "success": True}
        
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error updating contact submission: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Sorğu yenilənərkən xəta baş verdi"
        )


@router.get("/stats", response_model=dict)
async def get_contact_stats():
    """Əlaqə sorğuları statistikası"""
    try:
        submissions = await database.get_contact_submissions()
        
        total = len(submissions)
        pending = len([s for s in submissions if s.status == "pending"])
        completed = len([s for s in submissions if s.status == "completed"])
        
        # Calculate urgency stats
        urgent = len([s for s in submissions if s.urgency == "urgent"])
        high = len([s for s in submissions if s.urgency == "high"])
        
        return {
            "total_submissions": total,
            "pending": pending,
            "completed": completed,
            "urgent_requests": urgent,
            "high_priority": high,
            "completion_rate": round((completed / total * 100) if total > 0 else 0, 2)
        }
        
    except Exception as e:
        logger.error(f"Error getting contact stats: {e}")
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Statistikalar əldə edilərkən xəta baş verdi"
        )