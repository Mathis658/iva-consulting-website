# Mollie Configuratie Stappen voor IVA Consulting

## Stap 1: API Keys Verkrijgen (5 minuten)

### In Mollie Dashboard:
1. Log in op: https://www.mollie.com/dashboard
2. Klik links op **"Ontwikkelaars"** of **"Developers"**
3. Klik op **"API-sleutels"**
4. Je ziet nu 2 keys:

```
Test API-sleutel:    test_dHar4XY7LxsDOtmnkVtjNVWXLSlXsM
Live API-sleutel:    live_WzG8rj3kMp5QvN2BfXyT4LcDaE9HbS
```

### Kopieer BEIDE keys!

---

## Stap 2: Keys in Website Zetten

### Optie A: Via Bestandsbewerker (Klant doet zelf)

1. Open het bestand: `/app/backend/.env`
2. Zoek deze regels:

```bash
# Mollie Payment Configuration
# MOLLIE_API_KEY=test_jouw_mollie_api_key_hier
```

3. Vervang met:

```bash
# Mollie Payment Configuration - IVA Consulting
MOLLIE_TEST_API_KEY=test_dHar4XY7LxsDOtmnkVtjNVWXLSlXsM
MOLLIE_API_KEY=live_WzG8rj3kMp5QvN2BfXyT4LcDaE9HbS
```

4. **Sla op**

### Optie B: Via Command Line

```bash
# Open het .env bestand
nano /app/backend/.env

# Voeg toe aan het einde:
MOLLIE_TEST_API_KEY=test_jouw_test_key_hier
MOLLIE_API_KEY=live_jouw_live_key_hier

# Opslaan: CTRL+X, dan Y, dan ENTER
```

---

## Stap 3: Website Herstarten

### Via Emergent/Terminal:

```bash
# Backend herstarten (zodat nieuwe keys worden geladen)
sudo supervisorctl restart backend

# Check of het werkt
sudo supervisorctl status backend
```

**Verwachte output:**
```
backend    RUNNING   pid 1234, uptime 0:00:05
```

---

## Stap 4: Testen met Test Mode

### Test Payment Doen:

1. Ga naar: **https://coworking-mechelen.preview.emergentagent.com/boeken**
2. Doorloop booking:
   - Kies vergaderruimte
   - Selecteer datum/tijd
   - Vul contactgegevens in
   - Kies betaalmethode (bijvoorbeeld Bancontact)
3. Je wordt doorgestuurd naar **Mollie Test Checkout**
4. Gebruik test credentials:
   - Voor creditcard: `5555 5555 5555 4444`
   - CVV: `123`
   - Expiry: elke datum in de toekomst
5. Klik **"Betalen"**
6. Je komt terug op de website met **bevestiging**

### Controleren in Mollie:

1. Ga naar Mollie Dashboard
2. Klik **"Transacties"** in menu
3. Je ziet de test betaling met status **"Betaald"**
4. **Geld komt NIET op je rekening** (het is test mode)

---

## Stap 5: Live Mode Activeren (ECHTE BETALINGEN)

### Wanneer klaar voor echte betalingen:

1. **Verander in `.env` bestand:**

Van:
```bash
MOLLIE_TEST_API_KEY=test_...
```

Naar:
```bash
MOLLIE_API_KEY=live_...
```

2. **Herstart backend:**
```bash
sudo supervisorctl restart backend
```

3. **Nu gebruiken klanten ECHTE betaalmethoden**
4. **Geld komt op de bankrekening** die gekoppeld is aan Mollie

---

## Stap 6: Betalingen Controleren

### In Mollie Dashboard:

**Dashboard → Transacties**
- Zie alle betalingen (geslaagd/mislukt)
- Download rapporten
- Bekijk uitbetalingen naar bankrekening

**Dashboard → Uitbetalingen**
- Zie wanneer geld op rekening komt
- Standaard: dagelijks om 09:00

### In Website Admin:

**https://uw-domein.be/admin**
- Zie boekingen met betaalstatus
- Check welke boekingen bevestigd zijn
- Contactgegevens klanten

---

## 📊 Kosten Overzicht

### Mollie Transactiekosten (per betaling):

| Betaalmethode | Kosten |
|---------------|--------|
| Bancontact | €0,29 |
| iDEAL | €0,29 |
| Visa/Mastercard | 1,8% + €0,25 |
| PayPal | 3,4% |
| Apple Pay | 1,8% + €0,25 |

**Voorbeeld:**
- Boeking van €150 met Bancontact
- Klant betaalt: €150
- Mollie houdt in: €0,29
- **U ontvangt: €149,71**

---

## ⚠️ Belangrijke Aandachtspunten

### 1. Test Mode vs Live Mode
- ❌ **Test keys beginnen met `test_`** - Geen echt geld
- ✅ **Live keys beginnen met `live_`** - Echt geld

### 2. Verificatie Vereist
Mollie vereist bedrijfsverificatie voor live mode:
- KVK uittreksel
- ID bewijs
- Bankrekening verificatie
- **Duurt 1-3 werkdagen**

### 3. Betaalmethoden Activeren
In Mollie Dashboard:
- **Instellingen → Betaalmethoden**
- Activeer gewenste methoden:
  - ✅ Bancontact (moet voor België!)
  - ✅ iDEAL
  - ✅ Credit Card
  - ✅ PayPal
  - ⬜ Apple Pay (optioneel)

### 4. Webhook URL
Mollie heeft al de juiste webhook URL:
```
https://coworking-mechelen.preview.emergentagent.com/api/webhooks/payment
```

**Verander dit NIET** tenzij je naar een nieuw domein verhuist!

---

## 🧪 Test Scenarios

### Test Scenario 1: Succesvolle Betaling
```
1. Maak boeking voor €75 (2 uur vergaderruimte)
2. Kies Bancontact
3. Mollie test checkout: klik "Betalen"
4. Terug op website: zie "Betaling Succesvol"
5. Check admin dashboard: status = "confirmed"
6. Check Mollie dashboard: betaling = "paid"
```

### Test Scenario 2: Mislukte Betaling
```
1. Maak boeking
2. Kies betaalmethode
3. Mollie test checkout: klik "Annuleren"
4. Terug op website: zie "Betaling Mislukt"
5. Booking status blijft "cancelled"
```

### Test Scenario 3: Verlaten Checkout
```
1. Maak boeking
2. Kies betaalmethode
3. Sluit browser tijdens Mollie checkout
4. Booking blijft in status "payment_processing"
5. Na 15 minuten: automatisch "expired"
```

---

## 🆘 Troubleshooting

### Probleem: "Mollie betalingen niet geconfigureerd"

**Oplossing:**
1. Check of API key correct is in `.env`
2. Check of key begint met `test_` of `live_`
3. Herstart backend
4. Check logs: `tail -f /var/log/supervisor/backend.err.log`

### Probleem: Betaling blijft "pending"

**Oplossing:**
1. Check Mollie dashboard voor status
2. Webhook moet correct geconfigureerd zijn
3. Test webhook handmatig in Mollie dashboard

### Probleem: Geld komt niet op rekening

**Oplossing:**
1. Check of je LIVE key gebruikt (niet TEST key)
2. Check Mollie uitbetalingen in dashboard
3. Verificatie voltooid? (KVK, ID, bank)
4. Eerste uitbetaling kan 1-2 werkdagen duren

---

## ✅ Checklist voor Go-Live

Voordat je live gaat met echte betalingen:

- [ ] Mollie account volledig geverifieerd
- [ ] Live API key in `.env` bestand
- [ ] Backend herstart met live key
- [ ] Test betaling gedaan in test mode
- [ ] Alle betaalmethoden geactiveerd in Mollie
- [ ] Bankrekening gekoppeld en geverifieerd
- [ ] Webhook URL correct geconfigureerd
- [ ] SSL certificaat actief (HTTPS)
- [ ] Admin dashboard toegankelijk
- [ ] Email bevestigingen testen (optioneel)

---

## 📞 Mollie Support

Als er problemen zijn:

**Mollie Support (Nederlands):**
- Email: info@mollie.com
- Telefoon: 020 - 612 88 55
- Chat: In Mollie Dashboard (rechtsonder)
- Help center: https://help.mollie.com/hc/nl

**Normale responstijd: 2-4 uur**

---

## 💰 Eerste Uitbetaling

### Wanneer krijg je geld?

**Eerste betaling:**
- Na verificatie: 1-2 werkdagen
- Mollie checkt alles extra

**Daarna:**
- **Dagelijks**: Automatisch om 09:00
- **Of wekelijks**: Instelbaar in dashboard

### Hoe werkt het?

```
Klant betaalt €150
    ↓
Mollie ontvangt betaling
    ↓
Mollie trekt transactiekosten af (€0,29)
    ↓
€149,71 naar jouw rekening (volgende werkdag)
```

---

**Klaar! De klant kan nu betalingen ontvangen! 🎉**

Voor vragen: Mollie Support of de developer die de website maakte.
