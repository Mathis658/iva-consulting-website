# IVA Consulting Website - Overdracht Documentatie

## Voor: IVA Consulting Comm V.
## Van: [Uw Bedrijf/Naam]
## Datum: December 2024

---

## 📋 Inhoudsopgave
1. [Overzicht Website](#overzicht)
2. [Mollie Betalingen Configureren](#mollie-setup)
3. [Website Beheer](#website-beheer)
4. [Code Overdracht](#code-overdracht)
5. [Deployment Opties](#deployment)
6. [Onderhoud & Support](#onderhoud)

---

## 🌐 Overzicht Website

### Wat is gebouwd:
✅ **Volledige Zakencentrum Website** met:
- 6 pagina's (Home, Over Ons, Faciliteiten, Reviews, Contact, Boeken)
- Online boekingssysteem voor vergaderruimtes en co-working
- Meerdere betaalmethoden (Bancontact, iDEAL, Visa/Mastercard, PayPal)
- Automatische email bevestigingen
- Admin dashboard voor boekingen beheer
- Responsive design (werkt op alle apparaten)
- Modern professioneel design in donkerblauw/wit

### Technologie:
- **Frontend**: React (JavaScript framework)
- **Backend**: FastAPI (Python)
- **Database**: MongoDB
- **Betalingen**: Mollie Payment Gateway
- **Email**: SendGrid (optioneel)

---

## 💳 Mollie Betalingen Configureren

### BELANGRIJK: Betalingen gaan naar UW rekening!

#### Stap 1: Maak een Mollie Account
1. Ga naar: https://www.mollie.com/dashboard/signup
2. Registreer met uw bedrijfsgegevens:
   - Bedrijfsnaam: IVA Consulting Comm V.
   - KVK nummer
   - Bank rekeningnummer (waar geld naartoe moet)
3. Verifieer uw account (ID + bedrijfsdocumenten)

#### Stap 2: Verkrijg API Keys
1. Log in op Mollie Dashboard
2. Ga naar: **Instellingen** → **Website profielen**
3. Selecteer uw profiel
4. Ga naar **Ontwikkelaars** → **API-sleutels**
5. Kopieer:
   - **Test API key** (begint met `test_`)
   - **Live API key** (begint met `live_`)

#### Stap 3: Configureer Website
1. Open bestand: `/app/backend/.env`
2. Voeg toe:
```
# TEST MODE - Voor testen met nep betalingen
MOLLIE_TEST_API_KEY=test_jouw_test_key_hier

# LIVE MODE - Voor echte betalingen
MOLLIE_API_KEY=live_jouw_live_key_hier
```
3. Herstart de website

#### Stap 4: Test Betalingen
**Test mode (geen echt geld):**
- Gebruik test credit card: `5555 5555 5555 4444`
- Alle test betalingen worden automatisch "geslaagd"

**Live mode (echt geld):**
- Schakel test mode uit
- Echte betalingen gaan naar UW bankrekening
- Mollie factureert transactiekosten (zie Mollie dashboard)

### 💰 Kosten Mollie:
- **Bancontact**: 0,29€ per transactie
- **iDEAL**: 0,29€ per transactie
- **Credit Card**: 1,8% + 0,25€ per transactie
- **PayPal**: 3,4% per transactie

Mollie betaalt automatisch uit naar uw rekening (dagelijks/wekelijks).

---

## 🔧 Website Beheer

### Admin Dashboard Toegang
**URL**: https://uw-domein.be/admin

Hier kunt u zien:
- Alle boekingen (met status)
- Contact berichten
- Klantgegevens
- Betaalstatus

⚠️ **Belangrijk**: Deze pagina is nu openbaar. Voor productie moet je authenticatie toevoegen!

### Database Toegang
Alle data wordt opgeslagen in MongoDB:
- **Bookings** (boekingen)
- **Payments** (betalingen)
- **Rooms** (vergaderruimtes)
- **Packages** (co-working pakketten)
- **Contact submissions** (contact berichten)

### Email Configuratie (Optioneel)
Om automatische bevestigingsmails te versturen:

1. Maak SendGrid account: https://sendgrid.com/
2. Verkrijg API key
3. Voeg toe aan `/app/backend/.env`:
```
SENDGRID_API_KEY=jouw_sendgrid_key
SENDER_EMAIL=info@ivaconsulting.be
ADMIN_EMAIL=info@ivaconsulting.be
```

**ZONDER SendGrid**: Website werkt nog steeds, maar geen automatische emails.

---

## 📦 Code Overdracht

### Optie 1: GitHub Repository (AANBEVOLEN)

1. **Maak GitHub account** (als je die nog niet hebt)
2. **Developer maakt repository aan** en geeft u toegang
3. **U kunt dan**:
   - Code bekijken en aanpassen
   - Versie history zien
   - Samenwerken met andere developers

### Optie 2: ZIP Download

Alle code kan gedownload worden als ZIP bestand met:
- Frontend code (`/app/frontend`)
- Backend code (`/app/backend`)
- Database models
- Configuratie bestanden

### Wat krijgt u:
```
📁 IVA-Consulting-Website/
├── 📁 frontend/          # React website
│   ├── src/
│   │   ├── pages/        # Alle pagina's
│   │   ├── components/   # Herbruikbare componenten
│   │   └── api/          # API connectie
│   └── package.json
├── 📁 backend/           # Python API
│   ├── server.py         # Hoofd server
│   ├── models.py         # Database modellen
│   ├── mollie_service.py # Betaling integratie
│   └── email_service.py  # Email functionaliteit
├── 📄 README.md          # Instructies
└── 📄 .env.example       # Configuratie voorbeeld
```

---

## 🚀 Deployment Opties

### Voor Niet-Technische Klanten:

#### Optie A: Managed Hosting (MAKKELIJKST)
**Aanbevolen service**: Vercel / Netlify / Railway
- **Kosten**: €0-25/maand
- **Voordeel**: Automatische updates, geen technische kennis nodig
- **Nadeel**: Afhankelijk van externe partij

**Setup**:
1. Account aanmaken op Vercel.com
2. Repository koppelen
3. Automatische deployment bij elke update
4. Eigen domein koppelen (ivaconsulting.be)

#### Optie B: Volledige Hosting (WordPress-achtig)
**Service**: Managed VPS (bijv. Cloudways, Digital Ocean)
- **Kosten**: €10-50/maand
- **Voordeel**: Meer controle, eigen server
- **Nadeel**: Technische kennis nodig voor setup

### Voor Technische Klanten:

#### Optie C: Eigen Server (VPS)
- Digital Ocean Droplet
- AWS EC2
- Google Cloud
- **Kosten**: €5-50/maand afhankelijk van traffic

**Vereisten**:
- Ubuntu Server
- Docker (optioneel maar aanbevolen)
- Node.js 18+
- Python 3.11+
- MongoDB

---

## 📝 Hoe Aanpassingen Te Maken

### Teksten Wijzigen
**Voorbeeld**: Review teksten aanpassen

1. Open: `/app/frontend/src/data/mockData.js`
2. Zoek `reviews` sectie
3. Pas teksten aan
4. Sla op en herstart frontend

### Prijzen Aanpassen
1. Open MongoDB database
2. Zoek `rooms` of `packages` collection
3. Update `prijs` veld
4. Wijzigingen zijn direct zichtbaar

### Nieuwe Vergaderruimte Toevoegen
Via Admin dashboard of direct in database:
```javascript
{
  "id": "nieuwe-ruimte",
  "naam": "Executive Suite",
  "capaciteit": 20,
  "prijs": 120.0,
  "oppervlakte": "60m²",
  "faciliteiten": ["Beamer", "Koffie"],
  "beschikbaar": true
}
```

### Kleuren/Design Aanpassen
**Hoofdkleuren** in: `/app/frontend/tailwind.config.js`

Huidige kleuren:
- Primary: `blue-900` (donkerblauw)
- Secundary: `white`

Om te wijzigen naar andere kleur:
1. Zoek/vervang `blue-900` met gewenste kleur
2. Hercompileer frontend

---

## 🛠️ Technische Ondersteuning

### Veelvoorkomende Taken

#### Server Herstarten
```bash
# Frontend herstarten
sudo supervisorctl restart frontend

# Backend herstarten
sudo supervisorctl restart backend

# Alles herstarten
sudo supervisorctl restart all
```

#### Logs Bekijken
```bash
# Backend logs
tail -f /var/log/supervisor/backend.err.log

# Frontend logs
tail -f /var/log/supervisor/frontend.err.log
```

#### Database Backup
```bash
# MongoDB backup maken
mongodump --db test_database --out /backup/

# Restore
mongorestore --db test_database /backup/test_database
```

---

## 📞 Support Contact

### Voor de Developer:
- **Eerste 3 maanden**: Gratis support voor bugs en vragen
- **Daarna**: Support contract beschikbaar

### Wat is inbegrepen:
✅ Bug fixes
✅ Mollie configuratie hulp  
✅ Deployment assistentie
✅ Kleine aanpassingen (max 2 uur/maand)

### Wat NIET inbegrepen:
❌ Nieuwe features
❌ Design wijzigingen
❌ Content management
❌ Marketing/SEO

### Contact:
- **Email**: [uw email]
- **Telefoon**: [uw nummer]
- **Response tijd**: Binnen 24 uur op werkdagen

---

## ✅ Overdracht Checklist

### Vóór Overdracht:
- [ ] Mollie account klant aangemaakt
- [ ] Test betalingen succesvol
- [ ] Alle functionaliteit getest
- [ ] Documentatie doorgenomen met klant
- [ ] Domain naam geconfigureerd
- [ ] SSL certificaat actief (HTTPS)
- [ ] Email configuratie (indien gewenst)

### Tijdens Overdracht:
- [ ] Code overgedragen (GitHub/ZIP)
- [ ] Database export geleverd
- [ ] Toegang credentials gedeeld
- [ ] Live deployment voltooid
- [ ] Admin training gegeven

### Na Overdracht:
- [ ] Klant kan inloggen op alle systemen
- [ ] Test boeking gedaan door klant
- [ ] Mollie betalingen werken
- [ ] Klant heeft backup van code
- [ ] Support contract getekend (indien van toepassing)

---

## 🎓 Extra Resources

### Leren & Documentatie:
- **React**: https://react.dev/learn
- **Mollie**: https://docs.mollie.com/
- **MongoDB**: https://www.mongodb.com/docs/

### Video Tutorials (in Engels):
- React Basics: https://www.youtube.com/watch?v=Tn6-PIqc4UM
- MongoDB Tutorial: https://www.youtube.com/watch?v=ExcRbA7fy_A

### Nederlandse Resources:
- Mollie Support (NL): https://help.mollie.com/hc/nl
- React Tutorial (NL): https://nl.reactjs.org/tutorial/tutorial.html

---

## 💡 Tips voor Klant

1. **Maak regelmatig backups** van uw database
2. **Test altijd in test mode** voordat u live gaat
3. **Monitor uw Mollie dashboard** voor transacties
4. **Check admin dashboard dagelijks** voor nieuwe boekingen
5. **Bewaar alle credentials veilig** (wachtwoord manager)

---

## 🔐 Veiligheid

### Belangrijk:
- **Verander alle wachtwoorden** na overdracht
- **Update API keys** naar uw eigen accounts
- **Backup regelmatig** uw database
- **Monitor voor verdachte activiteit**
- **Houd software up-to-date**

### Aanbevolen:
- 2FA (Two-Factor Authentication) op alle accounts
- Sterke wachtwoorden (min 16 karakters)
- Regelmatige security updates
- SSL/HTTPS verplicht voor productie

---

## 📊 Licentie & Eigendom

**Code Eigendom**: Na volledige betaling is alle code eigendom van IVA Consulting Comm V.

**Wat u mag**:
✅ Code aanpassen naar wens
✅ Doorverkopen (indien gewenst)
✅ Nieuwe features toevoegen
✅ Design wijzigen

**Wat u NIET mag**:
❌ Hergebruiken voor andere bedrijven zonder licentie
❌ Open source maken zonder toestemming
❌ Template verkopen

---

**Einde Documentatie**

Succes met uw IVA Consulting website! 🎉

Voor vragen: [Uw Contact Info]
