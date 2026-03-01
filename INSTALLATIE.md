# IVA Consulting Website - Installatie Instructies

## 📋 Wat u nodig heeft

- Node.js 18+ (voor frontend)
- Python 3.11+ (voor backend)
- MongoDB (database)
- Mollie API key (voor betalingen)
- SendGrid API key (optioneel, voor emails)

---

## 🚀 Snelle Start

### 1. Repository Clonen

```bash
git clone https://github.com/jouw-account/iva-consulting-website.git
cd iva-consulting-website
```

### 2. Backend Opzetten

```bash
cd backend

# Maak virtual environment
python -m venv venv
source venv/bin/activate  # Mac/Linux
# of: venv\Scripts\activate  # Windows

# Installeer dependencies
pip install -r requirements.txt

# Kopieer .env.example naar .env
cp .env.example .env

# Edit .env en voeg je credentials toe:
nano .env
```

**In .env bestand:**
```bash
MONGO_URL=mongodb://localhost:27017
DB_NAME=iva_consulting
MOLLIE_API_KEY=live_jouw_mollie_key
SENDGRID_API_KEY=jouw_sendgrid_key  # optioneel
SENDER_EMAIL=info@ivaconsulting.be
ADMIN_EMAIL=info@ivaconsulting.be
FRONTEND_URL=https://www.ivaconsulting.be
```

**Start backend:**
```bash
uvicorn server:app --host 0.0.0.0 --port 8001
```

### 3. Frontend Opzetten

```bash
cd ../frontend

# Installeer dependencies
yarn install  # of: npm install

# Kopieer .env.example naar .env
cp .env.example .env

# Edit .env:
nano .env
```

**In .env bestand:**
```bash
REACT_APP_BACKEND_URL=https://api.ivaconsulting.be
# of voor lokaal testen:
# REACT_APP_BACKEND_URL=http://localhost:8001
```

**Start frontend:**
```bash
yarn start  # of: npm start
```

### 4. MongoDB Setup

**Lokaal:**
```bash
# Installeer MongoDB
# Mac: brew install mongodb-community
# Ubuntu: sudo apt-get install mongodb

# Start MongoDB
mongod --dbpath /data/db
```

**Of gebruik MongoDB Atlas** (cloud, gratis tier):
1. https://www.mongodb.com/cloud/atlas
2. Maak account + cluster
3. Krijg connection string
4. Gebruik in .env als MONGO_URL

---

## 🌐 Deployment naar Productie

### Optie 1: Vercel (Makkelijkst, Aanbevolen)

1. Push code naar GitHub
2. Ga naar https://vercel.com
3. Klik "New Project"
4. Import GitHub repository
5. Voeg environment variables toe
6. Deploy!

### Optie 2: Railway (Full-stack)

1. https://railway.app
2. "New Project" → "Deploy from GitHub"
3. Railway detecteert automatisch alles
4. Deploy!

---

## ✅ Controle Checklist

- [ ] Website bereikbaar
- [ ] HTTPS werkt
- [ ] Booking flow werkt
- [ ] Mollie betalingen werken
- [ ] Admin dashboard toegankelijk

---

**Meer info: zie OVERDRACHT_DOCUMENTATIE.md en MOLLIE_SETUP_KLANT.md**
