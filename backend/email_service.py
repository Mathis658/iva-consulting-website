from sendgrid import SendGridAPIClient
from sendgrid.helpers.mail import Mail
import os
from typing import Optional
from models import Booking, ContactSubmissionDB, BookingType
import logging

logger = logging.getLogger(__name__)

class EmailService:
    def __init__(self):
        self.api_key = os.getenv('SENDGRID_API_KEY')
        self.sender_email = os.getenv('SENDER_EMAIL', 'info@ivaconsulting.be')
        self.admin_email = os.getenv('ADMIN_EMAIL', 'info@ivaconsulting.be')
        
        if not self.api_key:
            logger.warning("SENDGRID_API_KEY not configured. Email notifications will be disabled.")
            self.client = None
        else:
            self.client = SendGridAPIClient(self.api_key)
    
    def send_email(self, to_email: str, subject: str, html_content: str) -> bool:
        """Send email using SendGrid"""
        if not self.client:
            logger.warning(f"Email service not configured. Would send to {to_email}: {subject}")
            return False
        
        try:
            message = Mail(
                from_email=self.sender_email,
                to_emails=to_email,
                subject=subject,
                html_content=html_content
            )
            
            response = self.client.send(message)
            logger.info(f"Email sent to {to_email}. Status: {response.status_code}")
            return response.status_code == 202
        except Exception as e:
            logger.error(f"Failed to send email to {to_email}: {str(e)}")
            return False
    
    def send_booking_confirmation_to_client(self, booking: Booking, room_name: Optional[str] = None) -> bool:
        """Send booking confirmation email to client"""
        contact = booking.contact
        
        # Format booking details
        if booking.type == BookingType.VERGADERRUIMTE:
            booking_details = f"""
            <strong>Ruimte:</strong> {room_name}<br>
            <strong>Datum:</strong> {booking.date}<br>
            <strong>Tijd:</strong> {booking.start_time} - {booking.end_time}<br>
            """
        else:
            booking_details = f"""
            <strong>Type:</strong> Co-working<br>
            <strong>Startdatum:</strong> {booking.date}<br>
            """
        
        html_content = f"""
        <html>
        <body style="font-family: Arial, sans-serif; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                <div style="background-color: #1e3a8a; color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
                    <h1 style="margin: 0;">IVA Consulting</h1>
                    <p style="margin: 10px 0 0 0;">Zakencentrum Mechelen</p>
                </div>
                
                <div style="background-color: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px;">
                    <h2 style="color: #1e3a8a;">Bevestiging van Uw Boeking</h2>
                    
                    <p>Beste {contact.naam},</p>
                    
                    <p>Bedankt voor uw boeking bij IVA Consulting! We hebben uw reservering succesvol ontvangen.</p>
                    
                    <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h3 style="color: #1e3a8a; margin-top: 0;">Boeking Details</h3>
                        <p style="margin: 10px 0;">
                            <strong>Boeking ID:</strong> {booking.id}<br>
                            {booking_details}
                            <strong>Totale Prijs:</strong> €{booking.total_price}<br>
                            {f"<strong>Aantal Personen:</strong> {contact.aantal_personen}<br>" if contact.aantal_personen else ""}
                        </p>
                        
                        {f'<p style="margin: 10px 0;"><strong>Opmerkingen:</strong><br>{contact.opmerkingen}</p>' if contact.opmerkingen else ''}
                    </div>
                    
                    <div style="background-color: #e0e7ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h3 style="color: #1e3a8a; margin-top: 0;">Contactinformatie</h3>
                        <p style="margin: 5px 0;">
                            <strong>IVA Consulting Comm V.</strong><br>
                            Motstraat 30<br>
                            2800 Mechelen<br>
                            <strong>Tel:</strong> 015 23 84 11<br>
                            <strong>Email:</strong> info@ivaconsulting.be
                        </p>
                    </div>
                    
                    <p>We kijken ernaar uit u te verwelkomen!</p>
                    
                    <p style="margin-top: 30px;">
                        Met vriendelijke groet,<br>
                        <strong>Het IVA Consulting Team</strong>
                    </p>
                </div>
                
                <div style="text-align: center; padding: 20px; color: #666; font-size: 12px;">
                    <p>© 2024 IVA Consulting Comm V. Alle rechten voorbehouden.</p>
                </div>
            </div>
        </body>
        </html>
        """
        
        subject = f"Bevestiging Boeking - IVA Consulting ({booking.id})"
        return self.send_email(contact.email, subject, html_content)
    
    def send_booking_notification_to_admin(self, booking: Booking, room_name: Optional[str] = None) -> bool:
        """Send booking notification to admin"""
        contact = booking.contact
        
        # Format booking details
        if booking.type == BookingType.VERGADERRUIMTE:
            booking_details = f"""
            <strong>Type:</strong> Vergaderruimte<br>
            <strong>Ruimte:</strong> {room_name}<br>
            <strong>Datum:</strong> {booking.date}<br>
            <strong>Tijd:</strong> {booking.start_time} - {booking.end_time}<br>
            """
        else:
            booking_details = f"""
            <strong>Type:</strong> Co-working<br>
            <strong>Pakket ID:</strong> {booking.package_id}<br>
            <strong>Startdatum:</strong> {booking.date}<br>
            """
        
        html_content = f"""
        <html>
        <body style="font-family: Arial, sans-serif; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                <h2 style="color: #1e3a8a;">Nieuwe Boeking Ontvangen</h2>
                
                <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3>Boeking Details</h3>
                    <p>
                        <strong>Boeking ID:</strong> {booking.id}<br>
                        {booking_details}
                        <strong>Totale Prijs:</strong> €{booking.total_price}<br>
                        <strong>Status:</strong> {booking.status}<br>
                    </p>
                </div>
                
                <div style="background-color: #e0e7ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3>Klant Informatie</h3>
                    <p>
                        <strong>Naam:</strong> {contact.naam}<br>
                        {f"<strong>Bedrijf:</strong> {contact.bedrijf}<br>" if contact.bedrijf else ""}
                        <strong>Email:</strong> {contact.email}<br>
                        <strong>Telefoon:</strong> {contact.telefoon}<br>
                        {f"<strong>Aantal Personen:</strong> {contact.aantal_personen}<br>" if contact.aantal_personen else ""}
                    </p>
                    {f'<p><strong>Opmerkingen:</strong><br>{contact.opmerkingen}</p>' if contact.opmerkingen else ''}
                </div>
                
                <p style="color: #666; font-size: 12px;">
                    Deze email is automatisch gegenereerd door het IVA Consulting boekingssysteem.
                </p>
            </div>
        </body>
        </html>
        """
        
        subject = f"Nieuwe Boeking - {booking.type} ({booking.id})"
        return self.send_email(self.admin_email, subject, html_content)
    
    def send_contact_confirmation_to_client(self, submission: ContactSubmissionDB) -> bool:
        """Send contact form confirmation to client"""
        html_content = f"""
        <html>
        <body style="font-family: Arial, sans-serif; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                <div style="background-color: #1e3a8a; color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
                    <h1 style="margin: 0;">IVA Consulting</h1>
                    <p style="margin: 10px 0 0 0;">Zakencentrum Mechelen</p>
                </div>
                
                <div style="background-color: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px;">
                    <h2 style="color: #1e3a8a;">Bedankt voor Uw Bericht</h2>
                    
                    <p>Beste {submission.naam},</p>
                    
                    <p>Bedankt voor uw interesse in IVA Consulting. We hebben uw bericht succesvol ontvangen en zullen zo spoedig mogelijk contact met u opnemen.</p>
                    
                    <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <h3 style="color: #1e3a8a; margin-top: 0;">Uw Bericht</h3>
                        <p style="margin: 10px 0;">
                            {submission.bericht}
                        </p>
                    </div>
                    
                    <div style="background-color: #e0e7ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
                        <p style="margin: 5px 0;">
                            <strong>Direct Contact:</strong><br>
                            Telefoon: 015 23 84 11<br>
                            Email: info@ivaconsulting.be
                        </p>
                    </div>
                    
                    <p style="margin-top: 30px;">
                        Met vriendelijke groet,<br>
                        <strong>Het IVA Consulting Team</strong>
                    </p>
                </div>
            </div>
        </body>
        </html>
        """
        
        subject = "Bevestiging - Uw Bericht aan IVA Consulting"
        return self.send_email(submission.email, subject, html_content)
    
    def send_contact_notification_to_admin(self, submission: ContactSubmissionDB) -> bool:
        """Send contact form notification to admin"""
        html_content = f"""
        <html>
        <body style="font-family: Arial, sans-serif; color: #333;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                <h2 style="color: #1e3a8a;">Nieuw Contact Formulier Bericht</h2>
                
                <div style="background-color: #f9fafb; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3>Contact Informatie</h3>
                    <p>
                        <strong>Naam:</strong> {submission.naam}<br>
                        {f"<strong>Bedrijf:</strong> {submission.bedrijf}<br>" if submission.bedrijf else ""}
                        <strong>Email:</strong> {submission.email}<br>
                        {f"<strong>Telefoon:</strong> {submission.telefoon}<br>" if submission.telefoon else ""}
                        <strong>Datum:</strong> {submission.created_at.strftime('%d-%m-%Y %H:%M')}<br>
                    </p>
                </div>
                
                <div style="background-color: #e0e7ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
                    <h3>Bericht</h3>
                    <p>{submission.bericht}</p>
                </div>
                
                <p style="color: #666; font-size: 12px;">
                    Deze email is automatisch gegenereerd door het IVA Consulting contactformulier.
                </p>
            </div>
        </body>
        </html>
        """
        
        subject = f"Nieuw Contact Bericht van {submission.naam}"
        return self.send_email(self.admin_email, subject, html_content)

# Singleton instance
email_service = EmailService()
