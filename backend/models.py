from pydantic import BaseModel, EmailStr, Field
from typing import Optional, List
from datetime import datetime
from enum import Enum

# Enums
class BookingType(str, Enum):
    VERGADERRUIMTE = "vergaderruimte"
    COWORKING = "coworking"

class BookingStatus(str, Enum):
    PENDING = "pending"
    PENDING_PAYMENT = "pending_payment"
    PAYMENT_PROCESSING = "payment_processing"
    CONFIRMED = "confirmed"
    CANCELLED = "cancelled"
    COMPLETED = "completed"

class PaymentStatus(str, Enum):
    OPEN = "open"
    PENDING = "pending"
    PAID = "paid"
    FAILED = "failed"
    CANCELLED = "cancelled"
    EXPIRED = "expired"

# Room Models
class Room(BaseModel):
    id: str
    naam: str
    capaciteit: int
    oppervlakte: str
    prijs: float
    afbeelding: str
    faciliteiten: List[str]
    beschikbaar: bool = True

class RoomCreate(BaseModel):
    naam: str
    capaciteit: int
    oppervlakte: str
    prijs: float
    afbeelding: str
    faciliteiten: List[str]

# Package Models
class Package(BaseModel):
    id: str
    naam: str
    prijs: float
    beschrijving: str
    voordelen: List[str]

# Booking Models
class ContactInfo(BaseModel):
    naam: str
    bedrijf: Optional[str] = None
    email: EmailStr
    telefoon: str
    aantal_personen: Optional[int] = None
    opmerkingen: Optional[str] = None

class BookingCreate(BaseModel):
    type: BookingType
    room_id: Optional[str] = None
    package_id: Optional[str] = None
    date: str
    start_time: Optional[str] = None
    end_time: Optional[str] = None
    contact: ContactInfo

class Booking(BaseModel):
    id: str
    type: BookingType
    room_id: Optional[str] = None
    package_id: Optional[str] = None
    date: str
    start_time: Optional[str] = None
    end_time: Optional[str] = None
    contact: ContactInfo
    status: BookingStatus = BookingStatus.PENDING
    total_price: float
    payment_id: Optional[str] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# Payment Models
class PaymentMethodInfo(BaseModel):
    id: str
    description: str
    image: str = ""

class PaymentInitiate(BaseModel):
    booking_id: str
    payment_method: Optional[str] = None  # bancontact, ideal, creditcard, paypal

class Payment(BaseModel):
    id: str
    booking_id: str
    mollie_payment_id: Optional[str] = None
    amount: float
    currency: str = "EUR"
    status: PaymentStatus
    payment_method: Optional[str] = None
    checkout_url: Optional[str] = None
    paid_at: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)

# Contact Form Models
class ContactSubmission(BaseModel):
    naam: str
    bedrijf: Optional[str] = None
    email: EmailStr
    telefoon: Optional[str] = None
    bericht: str

class ContactSubmissionDB(ContactSubmission):
    id: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    status: str = "new"  # new, read, responded

# Availability Models
class TimeSlot(BaseModel):
    time: str
    available: bool

class AvailabilityResponse(BaseModel):
    date: str
    room_id: str
    available_slots: List[TimeSlot]
