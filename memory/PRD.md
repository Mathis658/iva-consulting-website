# IVA Consulting Website - Product Requirements Document

**Project:** IVA Consulting Zakencentrum Website  
**Created:** December 2024  
**Status:** MVP Frontend Complete (Mock Data)

## Original Problem Statement

Ontwikkel een professionele website voor IVA Consulting Comm V., een industrieel adviseur en zakencentrum in Mechelen. De website moet:
- Moderne en professionele uitstraling
- Informatie over faciliteiten (vergaderruimtes, co-working, restaurant)
- Online boekingssysteem
- Contactformulieren met automatische e-mail notificaties
- Google Maps integratie
- Reviews showcase
- Responsive design

## Business Information

**Bedrijf:** IVA Consulting Comm V.  
**Type:** Industrieel Adviseur / Zakencentrum  
**Adres:** Motstraat 30, 2800 Mechelen  
**Telefoon:** 015 23 84 11  
**Google Rating:** 4.3/5 (32 reviews)

## User Personas

1. **Bedrijfsleiders & Managers**
   - Zoeken professionele vergaderruimtes voor meetings en trainingen
   - Waarde: Kwaliteit, professionaliteit, moderne faciliteiten

2. **Freelancers & Remote Workers**
   - Hebben flexibele werkplekken nodig
   - Waarde: Flexibiliteit, netwerkmogelijkheden, goede voorzieningen

3. **HR Managers**
   - Organiseren bedrijfssessies en workshops
   - Waarde: Ruimte, catering mogelijkheden, professionele setting

## Architecture & Tech Stack

**Frontend:**
- React 19.0.0
- React Router DOM 7.5.1
- Tailwind CSS
- Shadcn/UI components
- Axios voor API calls
- Sonner voor toasts

**Backend (To Be Implemented):**
- FastAPI
- MongoDB (Motor driver)
- SendGrid voor e-mail notificaties
- JWT authenticatie (optioneel voor admin)

**Deployment:**
- Frontend: Port 3000
- Backend: Port 8001
- Preview URL: https://coworking-mechelen.preview.emergentagent.com

## Core Requirements

### Must Have (P0)
- [x] Homepage met hero sectie en bedrijf foto
- [x] Over Ons pagina
- [x] Faciliteiten pagina met categorieën
- [x] Reviews pagina
- [x] Contact pagina met formulier
- [x] Boekingssysteem met stappen flow
- [x] Responsive design
- [x] Donkerblauw & wit kleurenschema
- [x] Professional header & footer
- [ ] Backend API endpoints
- [ ] Database integratie
- [ ] E-mail notificaties (SendGrid)

### Should Have (P1)
- [ ] Admin dashboard voor boekingen
- [ ] Beschikbaarheidskalender real-time updates
- [ ] Betalingsintegratie (optioneel)
- [ ] Google Reviews API integratie
- [ ] Bevestigingsmails met booking details
- [ ] PDF generatie voor facturen

### Nice to Have (P2)
- [ ] Multi-language support (NL/EN)
- [ ] Blog sectie
- [ ] Newsletter signup
- [ ] Social media integratie
- [ ] Live chat support
- [ ] Virtual tour van faciliteiten

## What's Been Implemented (December 2024)

### ✅ Completed

**Frontend Components:**
- Header met navigatie en mobile menu
- Footer met bedrijfsinformatie
- Home page met hero, stats, faciliteiten preview, features
- Over Ons page met waarden en unique selling points
- Faciliteiten page met tabs en filtering
- Reviews page met ratings en testimonials
- Contact page met formulier en Google Maps
- Boeken page met 4-stappen booking flow

**Features:**
- Responsive design voor mobile/tablet/desktop
- Smooth transitions en hover effecten
- Toast notifications (Sonner)
- Calendar component (Shadcn)
- Mock data in `/app/frontend/src/data/mockData.js`
- Professional color scheme (blue-900, white)

**Mock Data Includes:**
- 3 faciliteiten categorieën
- 4 vergaderruimtes met details
- 3 co-working pakketten
- 6 klant reviews
- Bedrijfsinformatie
- Tijdslots voor boekingen

## API Contracts (To Be Implemented)

### Booking Endpoints

**POST /api/bookings**
```json
{
  "type": "vergaderruimte" | "coworking",
  "room_id": "string",
  "package_id": "string",
  "date": "ISO date",
  "start_time": "HH:MM",
  "end_time": "HH:MM",
  "contact": {
    "naam": "string",
    "bedrijf": "string",
    "email": "string",
    "telefoon": "string",
    "aantal_personen": number,
    "opmerkingen": "string"
  }
}
```

**GET /api/bookings/availability**
- Query params: room_id, date
- Returns: Available time slots

**GET /api/bookings/:id**
- Returns: Booking details

### Contact Endpoints

**POST /api/contact**
```json
{
  "naam": "string",
  "bedrijf": "string",
  "email": "string",
  "telefoon": "string",
  "bericht": "string"
}
```

### Room Endpoints

**GET /api/rooms**
- Returns: List of all rooms

**GET /api/rooms/:id**
- Returns: Room details with availability

### Package Endpoints

**GET /api/packages**
- Returns: Co-working packages

## Integration Requirements

### SendGrid Email Service
- **Purpose:** Automated emails for bookings and contact forms
- **API Key:** Required from SendGrid
- **Templates needed:**
  - Booking confirmation (client)
  - Booking notification (admin)
  - Contact form notification (admin)
  - Contact form acknowledgment (client)

## Next Tasks

### Phase 1: Backend Development (Priority)
1. Set up FastAPI backend structure
2. Create MongoDB models for:
   - Bookings
   - Rooms
   - Packages
   - Contact submissions
3. Implement CRUD endpoints
4. Add input validation
5. Error handling

### Phase 2: Email Integration
1. Install SendGrid dependencies
2. Configure environment variables
3. Create email templates
4. Implement email sending functions
5. Test email delivery

### Phase 3: Frontend-Backend Integration
1. Remove mock data
2. Connect booking form to API
3. Connect contact form to API
4. Add loading states
5. Add error handling
6. Test complete flow

### Phase 4: Testing & Polish
1. Cross-browser testing
2. Mobile responsiveness testing
3. Form validation testing
4. Email delivery testing
5. Performance optimization
6. SEO optimization

## Success Metrics

- Page load time < 3 seconds
- Mobile-friendly score > 95
- Booking completion rate > 60%
- Contact form submission rate > 10%
- Zero critical bugs in production

## Notes

- Website is currently using MOCK data
- All booking and contact forms store data in browser console only
- Backend implementation required for production use
- SendGrid integration needed for email notifications
- Google Maps embedded but coordinates may need adjustment
