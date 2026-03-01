#!/usr/bin/env python3

import requests
import sys
import json
from datetime import datetime, timedelta
from typing import Dict, Any

class IVAConsultingAPITester:
    def __init__(self, base_url="https://coworking-mechelen.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_base = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0
        self.session = requests.Session()
        self.session.headers.update({'Content-Type': 'application/json'})
        
        print(f"🚀 Testing IVA Consulting API at: {self.api_base}")
        print("=" * 60)

    def run_test(self, name: str, method: str, endpoint: str, expected_status: int, data: Dict[str, Any] = None) -> tuple:
        """Run a single API test"""
        url = f"{self.api_base}{endpoint}"
        self.tests_run += 1
        
        print(f"\n🔍 Testing {name}...")
        print(f"   {method} {url}")
        
        try:
            if method == 'GET':
                response = self.session.get(url, timeout=10)
            elif method == 'POST':
                response = self.session.post(url, json=data, timeout=10)
            else:
                raise ValueError(f"Unsupported method: {method}")
            
            success = response.status_code == expected_status
            
            if success:
                self.tests_passed += 1
                print(f"   ✅ Status: {response.status_code}")
                
                # Try to parse response as JSON
                try:
                    response_data = response.json()
                    if isinstance(response_data, list):
                        print(f"   📊 Returned {len(response_data)} items")
                    elif isinstance(response_data, dict):
                        print(f"   📊 Response keys: {list(response_data.keys())}")
                    return True, response_data
                except:
                    return True, response.text
            else:
                print(f"   ❌ Expected {expected_status}, got {response.status_code}")
                print(f"   📄 Response: {response.text[:200]}")
                return False, {}
                
        except requests.exceptions.Timeout:
            print(f"   ❌ Timeout - API took longer than 10 seconds")
            return False, {}
        except requests.exceptions.ConnectionError:
            print(f"   ❌ Connection Error - Unable to reach API")
            return False, {}
        except Exception as e:
            print(f"   ❌ Error: {str(e)}")
            return False, {}

    def test_api_root(self):
        """Test API root endpoint"""
        success, response = self.run_test("API Root", "GET", "/", 200)
        return success

    def test_get_rooms(self):
        """Test retrieving all meeting rooms"""
        success, response = self.run_test("Get All Rooms", "GET", "/rooms", 200)
        
        if success and isinstance(response, list):
            # Validate room structure
            if len(response) > 0:
                room = response[0]
                required_fields = ['id', 'naam', 'capaciteit', 'oppervlakte', 'prijs', 'afbeelding', 'faciliteiten']
                missing_fields = [field for field in required_fields if field not in room]
                if missing_fields:
                    print(f"   ⚠️  Missing room fields: {missing_fields}")
                else:
                    print(f"   ✅ Room structure valid")
                    self.room_data = response
                    return True
        
        return success

    def test_get_packages(self):
        """Test retrieving all co-working packages"""
        success, response = self.run_test("Get All Packages", "GET", "/packages", 200)
        
        if success and isinstance(response, list):
            # Validate package structure
            if len(response) > 0:
                package = response[0]
                required_fields = ['id', 'naam', 'prijs', 'beschrijving', 'voordelen']
                missing_fields = [field for field in required_fields if field not in package]
                if missing_fields:
                    print(f"   ⚠️  Missing package fields: {missing_fields}")
                else:
                    print(f"   ✅ Package structure valid")
                    self.package_data = response
                    return True
        
        return success

    def test_create_room_booking(self):
        """Test creating a meeting room booking"""
        if not hasattr(self, 'room_data') or not self.room_data:
            print("   ⚠️  Skipping - No room data available")
            return False
        
        # Use first available room
        room = self.room_data[0]
        tomorrow = (datetime.now() + timedelta(days=1)).strftime('%Y-%m-%d')
        
        booking_data = {
            "type": "vergaderruimte",
            "room_id": room['id'],
            "date": tomorrow,
            "start_time": "10:00",
            "end_time": "12:00",
            "contact": {
                "naam": "Test User",
                "bedrijf": "Test Company",
                "email": "test@example.com",
                "telefoon": "+32 123 456 789",
                "aantal_personen": 5,
                "opmerkingen": "Test meeting booking"
            }
        }
        
        success, response = self.run_test("Create Room Booking", "POST", "/bookings", 200, booking_data)
        
        if success and isinstance(response, dict):
            if 'id' in response:
                print(f"   ✅ Booking created with ID: {response['id']}")
                self.room_booking_id = response['id']
                return True
            else:
                print(f"   ⚠️  No booking ID in response")
        
        return success

    def test_create_coworking_booking(self):
        """Test creating a co-working booking"""
        if not hasattr(self, 'package_data') or not self.package_data:
            print("   ⚠️  Skipping - No package data available")
            return False
        
        # Use first available package
        package = self.package_data[0]
        tomorrow = (datetime.now() + timedelta(days=1)).strftime('%Y-%m-%d')
        
        booking_data = {
            "type": "coworking",
            "package_id": package['id'],
            "date": tomorrow,
            "contact": {
                "naam": "Test User",
                "bedrijf": "Test Company",
                "email": "test@example.com",
                "telefoon": "+32 123 456 789",
                "opmerkingen": "Test co-working booking"
            }
        }
        
        success, response = self.run_test("Create Co-working Booking", "POST", "/bookings", 200, booking_data)
        
        if success and isinstance(response, dict):
            if 'id' in response:
                print(f"   ✅ Booking created with ID: {response['id']}")
                self.coworking_booking_id = response['id']
                return True
            else:
                print(f"   ⚠️  No booking ID in response")
        
        return success

    def test_get_bookings(self):
        """Test retrieving all bookings"""
        success, response = self.run_test("Get All Bookings", "GET", "/bookings", 200)
        
        if success and isinstance(response, list):
            print(f"   ✅ Found {len(response)} bookings")
            # Validate booking structure if any bookings exist
            if len(response) > 0:
                booking = response[0]
                required_fields = ['id', 'type', 'date', 'contact', 'status', 'total_price']
                missing_fields = [field for field in required_fields if field not in booking]
                if missing_fields:
                    print(f"   ⚠️  Missing booking fields: {missing_fields}")
                else:
                    print(f"   ✅ Booking structure valid")
        
        return success

    def test_room_availability(self):
        """Test room availability endpoint"""
        if not hasattr(self, 'room_data') or not self.room_data:
            print("   ⚠️  Skipping - No room data available")
            return False
        
        room_id = self.room_data[0]['id']
        tomorrow = (datetime.now() + timedelta(days=1)).strftime('%Y-%m-%d')
        
        success, response = self.run_test("Get Room Availability", "GET", f"/bookings/availability/{room_id}?date={tomorrow}", 200)
        
        if success and isinstance(response, dict):
            if 'available_slots' in response:
                slots = response['available_slots']
                print(f"   ✅ Retrieved {len(slots)} time slots")
                return True
            else:
                print(f"   ⚠️  No available_slots in response")
        
        return success

    def test_contact_form_submission(self):
        """Test contact form submission"""
        contact_data = {
            "naam": "Test Contact",
            "bedrijf": "Test Company",
            "email": "contact@example.com",
            "telefoon": "+32 123 456 789",
            "bericht": "This is a test contact form submission from the API test suite."
        }
        
        success, response = self.run_test("Submit Contact Form", "POST", "/contact", 200, contact_data)
        
        if success and isinstance(response, dict):
            if 'status' in response and response['status'] == 'success':
                print(f"   ✅ Contact form submitted successfully")
                if 'submission_id' in response:
                    print(f"   ✅ Submission ID: {response['submission_id']}")
                return True
            else:
                print(f"   ⚠️  Unexpected response format")
        
        return success

    def test_invalid_booking_data(self):
        """Test error handling with invalid booking data"""
        invalid_data = {
            "type": "vergaderruimte",
            # Missing required room_id
            "date": "2024-12-31",
            "contact": {
                "naam": "Test",
                "email": "invalid-email",  # Invalid email
                "telefoon": "123"
            }
        }
        
        success, response = self.run_test("Invalid Booking Data", "POST", "/bookings", 400, invalid_data)
        return success  # We expect this to fail with 400, so success means proper error handling

    def run_all_tests(self):
        """Run all API tests"""
        print(f"🧪 Starting IVA Consulting API Test Suite")
        print(f"📅 {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}\n")
        
        # Core API tests
        tests = [
            ("API Root", self.test_api_root),
            ("Get Rooms", self.test_get_rooms),
            ("Get Packages", self.test_get_packages),
            ("Room Booking", self.test_create_room_booking),
            ("Co-working Booking", self.test_create_coworking_booking),
            ("Get Bookings", self.test_get_bookings),
            ("Room Availability", self.test_room_availability),
            ("Contact Form", self.test_contact_form_submission),
            ("Error Handling", self.test_invalid_booking_data)
        ]
        
        failed_tests = []
        
        for test_name, test_func in tests:
            try:
                if not test_func():
                    failed_tests.append(test_name)
            except Exception as e:
                print(f"   💥 Exception in {test_name}: {str(e)}")
                failed_tests.append(test_name)
        
        # Final Results
        print("\n" + "=" * 60)
        print(f"📊 Test Results: {self.tests_passed}/{self.tests_run} tests passed")
        success_rate = (self.tests_passed / self.tests_run * 100) if self.tests_run > 0 else 0
        print(f"📈 Success Rate: {success_rate:.1f}%")
        
        if failed_tests:
            print(f"\n❌ Failed Tests: {', '.join(failed_tests)}")
            return 1
        else:
            print(f"\n✅ All tests passed!")
            return 0

def main():
    tester = IVAConsultingAPITester()
    return tester.run_all_tests()

if __name__ == "__main__":
    exit_code = main()
    sys.exit(exit_code)