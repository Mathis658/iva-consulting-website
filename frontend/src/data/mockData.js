// Mock data voor IVA Consulting website

export const faciliteiten = [
  {
    id: 1,
    categorie: 'Vergaderzalen',
    titel: 'Professionele Vergaderruimtes',
    beschrijving: 'Ruime vergaderzalen uitgerust met moderne faciliteiten voor productieve meetings en bedrijfssessies.',
    kenmerken: [
      'Verschillende ruimtegroottes (4-50 personen)',
      'Moderne audiovisuele apparatuur',
      'Whiteboard en flip-charts',
      'Hoogsnelheid WiFi',
      'Catering service beschikbaar'
    ],
    afbeelding: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407',
    prijsVanaf: '€50/uur'
  },
  {
    id: 2,
    categorie: 'Co-working',
    titel: 'Flexibele Werkplekken',
    beschrijving: 'Moderne co-working ruimtes ideaal voor flexibel werken in een professionele omgeving.',
    kenmerken: [
      'Flexplekken beschikbaar',
      'Ergonomisch meubilair',
      'Stille werkruimtes',
      'Netwerkgelegenheid',
      'Koffie & thee inbegrepen'
    ],
    afbeelding: 'https://images.unsplash.com/photo-1556761175-4b46a572b786',
    prijsVanaf: '€25/dag'
  },
  {
    id: 3,
    categorie: 'Restaurant',
    titel: 'Bedrijfsrestaurant',
    beschrijving: 'Ons moderne restaurant biedt dagelijks verse maaltijden en salades in een aangename omgeving.',
    kenmerken: [
      'Verse dagelijkse lunch',
      'Gezonde saladebar',
      'Gratis water',
      'Moderne inrichting',
      'Ruime zitplaatsen'
    ],
    afbeelding: 'https://images.unsplash.com/photo-1639405091806-01e8ab3cd13a',
    prijsVanaf: '€12/maaltijd'
  }
];

export const reviews = [
  {
    id: 1,
    naam: 'Jan Vermeulen',
    bedrijf: 'TechStart NV',
    rating: 5,
    datum: '2024-11-15',
    tekst: 'Veel plaats wanneer je iets te organiseren hebt, uitermate geschikt voor bedrijfssessies. Het personeel is zeer behulpzaam en de faciliteiten zijn top!'
  },
  {
    id: 2,
    naam: 'Sophie Martens',
    bedrijf: 'Innovate Solutions',
    rating: 5,
    datum: '2024-10-28',
    tekst: 'Geweldige locatie om de nieuwe manier van werken te ondersteunen. De co-working ruimtes zijn perfect ingericht en de sfeer is professioneel maar toch relaxed.'
  },
  {
    id: 3,
    naam: 'Peter De Vries',
    bedrijf: 'Consulting Pro',
    rating: 4,
    datum: '2024-10-10',
    tekst: 'Modern, luchtig en aangenaam. Ideale plek voor meetings en workshops. Het restaurant is een grote plus!'
  },
  {
    id: 4,
    naam: 'Lisa Hendrickx',
    bedrijf: 'Marketing Masters',
    rating: 5,
    datum: '2024-09-22',
    tekst: 'Echt een gaaf zakencentrum met een leuk restaurant. De vergaderzalen zijn goed uitgerust en de WiFi is razendsnel.'
  },
  {
    id: 5,
    naam: 'Mark Janssens',
    bedrijf: 'Business Development BV',
    rating: 4,
    datum: '2024-09-05',
    tekst: 'Zeer professionele omgeving met alle nodige faciliteiten. Parkeren is gemakkelijk en de locatie is goed bereikbaar.'
  },
  {
    id: 6,
    naam: 'Emma Claes',
    bedrijf: 'Digital Agency',
    rating: 5,
    datum: '2024-08-18',
    tekst: 'De flexplekken zijn perfect voor als je in de buurt moet werken. Moderne inrichting en goede koffie. Aanrader!'
  }
];

export const vergaderruimtes = [
  {
    id: 'boardroom',
    naam: 'Boardroom',
    capaciteit: 12,
    oppervlakte: '35m²',
    prijs: 75,
    afbeelding: 'https://images.unsplash.com/photo-1431540015161-0bf868a2d407',
    faciliteiten: ['Videoconferentie', 'Presentatiescherm', 'Whiteboard', 'Catering mogelijk'],
    beschikbaar: true
  },
  {
    id: 'projectroom',
    naam: 'Projectroom',
    capaciteit: 8,
    oppervlakte: '25m²',
    prijs: 55,
    afbeelding: 'https://images.unsplash.com/photo-1517502884422-41eaead166d4',
    faciliteiten: ['Beamer', 'Flip-chart', 'WiFi', 'Koffie/thee'],
    beschikbaar: true
  },
  {
    id: 'training',
    naam: 'Trainingsruimte',
    capaciteit: 20,
    oppervlakte: '55m²',
    prijs: 95,
    afbeelding: 'https://images.pexels.com/photos/159805/meeting-modern-room-conference-159805.jpeg',
    faciliteiten: ['U-opstelling', 'Audiovisueel', 'Klimaatregeling', 'Catering mogelijk'],
    beschikbaar: true
  },
  {
    id: 'creative',
    naam: 'Creative Space',
    capaciteit: 15,
    oppervlakte: '40m²',
    prijs: 80,
    afbeelding: 'https://images.unsplash.com/photo-1556761175-4b46a572b786',
    faciliteiten: ['Modulair meubilair', 'Whiteboard wanden', 'Presentatiescherm', 'Brainstorm materiaal'],
    beschikbaar: true
  }
];

export const coworkingPakketten = [
  {
    id: 'dag',
    naam: 'Dagpas',
    prijs: 25,
    beschrijving: 'Flexibel werken voor één dag',
    voordelen: ['Toegang tot werkplekken', 'WiFi', 'Koffie/thee', 'Gebruik van vergaderruimtes (beperkt)']
  },
  {
    id: 'week',
    naam: 'Weekpas',
    prijs: 100,
    beschrijving: 'Volledige week flexibel werken',
    voordelen: ['Toegang tot werkplekken', 'WiFi', 'Koffie/thee', 'Gebruik van vergaderruimtes', 'Postadres']
  },
  {
    id: 'maand',
    naam: 'Maandabonnement',
    prijs: 350,
    beschrijving: 'Volledige maand onbeperkt werken',
    voordelen: ['Vaste werkplek', 'WiFi', 'Koffie/thee', 'Gebruik van vergaderruimtes', 'Postadres', 'Toegang restaurant korting']
  }
];

export const bedrijfsInfo = {
  naam: 'IVA Consulting Comm V.',
  adres: {
    straat: 'Motstraat 30',
    postcode: '2800',
    stad: 'Mechelen',
    land: 'België'
  },
  contact: {
    telefoon: '015 23 84 11',
    email: 'info@ivaconsulting.be',
    website: 'www.ivaconsulting.be'
  },
  openingsuren: {
    weekdagen: 'Maandag - Vrijdag: 08:30 - 18:00',
    weekend: 'Gesloten'
  },
  rating: {
    score: 4.3,
    aantal: 32
  },
  coordinates: {
    lat: 51.0259,
    lng: 4.4777
  }
};

// Mock bookings voor demo
export const mockBookings = [];

export const tijdslots = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '12:00', '12:30', '13:00', '13:30',
  '14:00', '14:30', '15:00', '15:30', '16:00', '16:30',
  '17:00', '17:30', '18:00'
];
