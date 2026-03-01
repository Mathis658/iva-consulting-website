from fastapi import FastAPI, APIRouter, HTTPException, Query
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import List, Optional
import uuid
from datetime import datetime, timedelta

from models import (
    Booking, BookingCreate, BookingStatus, BookingType,
    Room, RoomCreate, Package,
    ContactSubmission, ContactSubmissionDB,
    AvailabilityResponse, TimeSlot
)
from email_service import email_service

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI(title="IVA Consulting API")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Initialize data
@app.on_event("startup")
async def startup_event():
    """Initialize database with default data"""
    # Check if rooms already exist
    existing_rooms = await db.rooms.count_documents({})
    if existing_rooms == 0:
        # Insert default rooms
        default_rooms = [
            {
                "id": "boardroom",
                "naam": "Boardroom",
                "capaciteit": 12,
                "oppervlakte": "35m²",
                "prijs": 75.0,
                "afbeelding": "https://images.unsplash.com/photo-1431540015161-0bf868a2d407",
                "faciliteiten": ["Videoconferentie", "Presentatiescherm", "Whiteboard", "Catering mogelijk"],
                "beschikbaar": True
            },
            {
                "id": "projectroom",
                "naam": "Projectroom",
                "capaciteit": 8,
                "oppervlakte": "25m²",
                "prijs": 55.0,
                "afbeelding": "https://images.unsplash.com/photo-1517502884422-41eaead166d4",
                "faciliteiten": ["Beamer", "Flip-chart", "WiFi", "Koffie/thee"],
                "beschikbaar": True
            },
            {
                "id": "training",
                "naam": "Trainingsruimte",
                "capaciteit": 20,
                "oppervlakte": "55m²",
                "prijs": 95.0,
                "afbeelding": "https://images.pexels.com/photos/159805/meeting-modern-room-conference-159805.jpeg",
                "faciliteiten": ["U-opstelling", "Audiovisueel", "Klimaatregeling", "Catering mogelijk"],
                "beschikbaar": True
            },
            {
                "id": "creative",
                "naam": "Creative Space",
                "capaciteit": 15,
                "oppervlakte": "40m²",
                "prijs": 80.0,
                "afbeelding": "https://images.unsplash.com/photo-1556761175-4b46a572b786",
                "faciliteiten": ["Modulair meubilair", "Whiteboard wanden", "Presentatiescherm", "Brainstorm materiaal"],
                "beschikbaar": True
            }
        ]
        await db.rooms.insert_many(default_rooms)
        logging.info("Default rooms inserted")
    
    # Check if packages already exist
    existing_packages = await db.packages.count_documents({})
    if existing_packages == 0:
        default_packages = [
            {
                "id": "dag",
                "naam": "Dagpas",
                "prijs": 25.0,
                "beschrijving": "Flexibel werken voor één dag",
                "voordelen": ["Toegang tot werkplekken", "WiFi", "Koffie/thee", "Gebruik van vergaderruimtes (beperkt)"]
            },
            {
                "id": "week",
                "naam": "Weekpas",
                "prijs": 100.0,
                "beschrijving": "Volledige week flexibel werken",
                "voordelen": ["Toegang tot werkplekken", "WiFi", "Koffie/thee", "Gebruik van vergaderruimtes", "Postadres"]
            },
            {
                "id": "maand",
                "naam": "Maandabonnement",
                "prijs": 350.0,
                "beschrijving": "Volledige maand onbeperkt werken",
                "voordelen": ["Vaste werkplek", "WiFi", "Koffie/thee", "Gebruik van vergaderruimtes", "Postadres", "Toegang restaurant korting"]
            }
        ]
        await db.packages.insert_many(default_packages)
        logging.info("Default packages inserted")

# Root endpoint
@api_router.get("/")
async def root():
    return {"message": "IVA Consulting API", "version": "1.0.0"}

# Room endpoints
@api_router.get("/rooms", response_model=List[Room])
async def get_rooms():
    """Get all available rooms"""
    rooms = await db.rooms.find().to_list(100)
    return [Room(**room) for room in rooms]

@api_router.get("/rooms/{room_id}", response_model=Room)
async def get_room(room_id: str):
    """Get specific room details"""
    room = await db.rooms.find_one({"id": room_id})
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    return Room(**room)

# Package endpoints
@api_router.get("/packages", response_model=List[Package])
async def get_packages():
    """Get all co-working packages"""
    packages = await db.packages.find().to_list(100)
    return [Package(**pkg) for pkg in packages]

# Booking endpoints
@api_router.post("/bookings", response_model=Booking)
async def create_booking(booking_data: BookingCreate):
    """Create a new booking"""
    # Calculate total price
    total_price = 0.0
    room_name = None
    
    if booking_data.type == BookingType.VERGADERRUIMTE:
        if not booking_data.room_id:
            raise HTTPException(status_code=400, detail="room_id is required for vergaderruimte bookings")
        
        # Get room details
        room = await db.rooms.find_one({"id": booking_data.room_id})
        if not room:
            raise HTTPException(status_code=404, detail="Room not found")
        
        room_name = room["naam"]
        
        # Calculate hours and price
        if booking_data.start_time and booking_data.end_time:
            start_hour = int(booking_data.start_time.split(':')[0])
            end_hour = int(booking_data.end_time.split(':')[0])
            hours = end_hour - start_hour
            total_price = hours * room["prijs"]
    
    elif booking_data.type == BookingType.COWORKING:
        if not booking_data.package_id:
            raise HTTPException(status_code=400, detail="package_id is required for coworking bookings")
        
        # Get package details
        package = await db.packages.find_one({"id": booking_data.package_id})
        if not package:
            raise HTTPException(status_code=404, detail="Package not found")
        
        total_price = package["prijs"]
    
    # Create booking
    booking_id = str(uuid.uuid4())[:8]
    booking = Booking(
        id=booking_id,
        type=booking_data.type,
        room_id=booking_data.room_id,
        package_id=booking_data.package_id,
        date=booking_data.date,
        start_time=booking_data.start_time,
        end_time=booking_data.end_time,
        contact=booking_data.contact,
        status=BookingStatus.CONFIRMED,
        total_price=total_price
    )
    
    # Save to database
    await db.bookings.insert_one(booking.model_dump())
    
    # Send confirmation emails
    try:
        email_service.send_booking_confirmation_to_client(booking, room_name)
        email_service.send_booking_notification_to_admin(booking, room_name)
    except Exception as e:
        logging.error(f"Failed to send booking emails: {str(e)}")
    
    return booking

@api_router.get("/bookings", response_model=List[Booking])
async def get_bookings(
    status: Optional[BookingStatus] = None,
    date: Optional[str] = None
):
    """Get all bookings with optional filters"""
    query = {}
    if status:
        query["status"] = status
    if date:
        query["date"] = date
    
    bookings = await db.bookings.find(query).to_list(1000)
    return [Booking(**booking) for booking in bookings]

@api_router.get("/bookings/{booking_id}", response_model=Booking)
async def get_booking(booking_id: str):
    """Get specific booking details"""
    booking = await db.bookings.find_one({"id": booking_id})
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    return Booking(**booking)

@api_router.get("/bookings/availability/{room_id}")
async def get_room_availability(
    room_id: str,
    date: str = Query(..., description="Date in YYYY-MM-DD format")
):
    """Check room availability for a specific date"""
    # Get all bookings for this room on this date
    bookings = await db.bookings.find({
        "room_id": room_id,
        "date": date,
        "status": {"$in": [BookingStatus.CONFIRMED, BookingStatus.PENDING]}
    }).to_list(100)
    
    # Generate time slots (8:00 - 18:00)
    all_slots = [f"{h:02d}:00" for h in range(8, 19)]
    booked_slots = set()
    
    for booking in bookings:
        if booking.get("start_time") and booking.get("end_time"):
            start_hour = int(booking["start_time"].split(':')[0])
            end_hour = int(booking["end_time"].split(':')[0])
            for h in range(start_hour, end_hour):
                booked_slots.add(f"{h:02d}:00")
    
    available_slots = [
        TimeSlot(time=slot, available=(slot not in booked_slots))
        for slot in all_slots
    ]
    
    return AvailabilityResponse(
        date=date,
        room_id=room_id,
        available_slots=available_slots
    )

# Contact endpoints
@api_router.post("/contact")
async def submit_contact_form(submission: ContactSubmission):
    """Submit contact form"""
    # Create submission with ID
    submission_id = str(uuid.uuid4())[:8]
    submission_db = ContactSubmissionDB(
        id=submission_id,
        **submission.model_dump()
    )
    
    # Save to database
    await db.contact_submissions.insert_one(submission_db.model_dump())
    
    # Send emails
    try:
        email_service.send_contact_confirmation_to_client(submission_db)
        email_service.send_contact_notification_to_admin(submission_db)
    except Exception as e:
        logging.error(f"Failed to send contact emails: {str(e)}")
    
    return {
        "status": "success",
        "message": "Uw bericht is succesvol verzonden. We nemen zo spoedig mogelijk contact met u op.",
        "submission_id": submission_id
    }

@api_router.get("/contact")
async def get_contact_submissions():
    """Get all contact submissions (admin only)"""
    submissions = await db.contact_submissions.find().sort("created_at", -1).to_list(100)
    return [ContactSubmissionDB(**sub) for sub in submissions]

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
