from mollie.api.client import Client
from mollie.api.error import Error
import os
import logging
from typing import Optional, Dict, Any

logger = logging.getLogger(__name__)

class MolliePaymentService:
    """Service voor Mollie payment integratie met support voor alle betaalmethoden"""
    
    def __init__(self):
        self.client = Client()
        # Use test API key if available, warn if not configured
        api_key = os.getenv('MOLLIE_API_KEY', os.getenv('MOLLIE_TEST_API_KEY'))
        
        if not api_key:
            logger.warning("MOLLIE_API_KEY niet geconfigureerd. Betalingen worden disabled.")
            self.enabled = False
        else:
            self.client.set_api_key(api_key)
            self.enabled = True
            logger.info("Mollie Payment Service geïnitialiseerd")
    
    def create_payment(
        self,
        amount: float,
        description: str,
        booking_id: str,
        redirect_url: str,
        webhook_url: str,
        customer_email: Optional[str] = None,
        payment_method: Optional[str] = None
    ) -> Dict[str, Any]:
        """
        Creëer een nieuwe betaling via Mollie
        
        Ondersteunde betaalmethoden:
        - bancontact (meest populair in België)
        - ideal
        - creditcard (Visa/Mastercard)
        - paypal
        - applepay
        - sofort
        - przelewy24
        """
        if not self.enabled:
            raise Exception("Mollie betalingen zijn niet geconfigureerd")
        
        try:
            payment_data = {
                'amount': {
                    'currency': 'EUR',
                    'value': f"{amount:.2f}"
                },
                'description': description,
                'redirectUrl': redirect_url,
                'webhookUrl': webhook_url,
                'metadata': {
                    'booking_id': booking_id,
                }
            }
            
            # Voeg payment method toe indien gespecificeerd
            if payment_method:
                payment_data['method'] = payment_method
            
            # Voeg klant email toe
            if customer_email:
                payment_data['customer'] = {'email': customer_email}
            
            # Create payment
            payment = self.client.payments.create(payment_data)
            
            logger.info(f"Betaling gecreëerd: {payment.id} voor booking {booking_id}")
            
            return {
                'payment_id': payment.id,
                'status': payment.status,
                'checkout_url': payment.get_checkout_url(),
                'amount': float(payment.amount['value']),
                'currency': payment.amount['currency']
            }
            
        except Error as e:
            logger.error(f"Mollie API error: {str(e)}")
            raise Exception(f"Betaling creatie mislukt: {str(e)}")
    
    def get_payment(self, payment_id: str) -> Dict[str, Any]:
        """Haal payment status op van Mollie"""
        if not self.enabled:
            raise Exception("Mollie betalingen zijn niet geconfigureerd")
        
        try:
            payment = self.client.payments.get(payment_id)
            
            return {
                'payment_id': payment.id,
                'status': payment.status,
                'is_paid': payment.is_paid(),
                'is_pending': payment.is_pending(),
                'is_open': payment.is_open(),
                'is_failed': payment.is_failed() or payment.is_expired() or payment.is_cancelled(),
                'amount': float(payment.amount['value']),
                'currency': payment.amount['currency'],
                'method': payment.method if hasattr(payment, 'method') else None,
                'paid_at': payment.paid_at if hasattr(payment, 'paid_at') else None
            }
            
        except Error as e:
            logger.error(f"Kon payment status niet ophalen: {str(e)}")
            raise Exception(f"Payment status ophalen mislukt: {str(e)}")
    
    def get_available_methods(self) -> list:
        """Haal beschikbare betaalmethoden op voor België"""
        if not self.enabled:
            return []
        
        try:
            methods = self.client.methods.all()
            return [
                {
                    'id': method.id,
                    'description': method.description,
                    'image': getattr(method.image, 'size2x', '') if hasattr(method, 'image') else ''
                }
                for method in methods
            ]
        except Error as e:
            logger.error(f"Kon betaalmethoden niet ophalen: {str(e)}")
            return []
    
    def cancel_payment(self, payment_id: str) -> bool:
        """Annuleer een betaling"""
        if not self.enabled:
            return False
        
        try:
            payment = self.client.payments.get(payment_id)
            if payment.is_open():
                payment.cancel()
                logger.info(f"Betaling geannuleerd: {payment_id}")
                return True
            return False
        except Error as e:
            logger.error(f"Kon betaling niet annuleren: {str(e)}")
            return False

# Singleton instance
mollie_service = MolliePaymentService()
