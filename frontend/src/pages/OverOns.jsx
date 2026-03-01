import React from 'react';
import { CheckCircle, Building2, Users, Lightbulb, Target } from 'lucide-react';

const OverOns = () => {
  const buildingImage = 'https://customer-assets.emergentagent.com/job_coworking-mechelen/artifacts/4sn5kho1_image.png';

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Over IVA Consulting</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Uw partner in professioneel werken en ontmoeten sinds vele jaren
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Industrieel Adviseur & Zakencentrum
              </h2>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                IVA Consulting Comm V. is meer dan een traditioneel zakencentrum. Wij bieden een 
                complete ecosysteem voor moderne bedrijven die op zoek zijn naar een professionele 
                en inspirerende werkplek in Mechelen.
              </p>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                Onze locatie aan de Motstraat combineert moderne infrastructuur met een warme, 
                uitnodigende sfeer. Of u nu een vergaderruimte zoekt voor een belangrijke 
                bedrijfssessie, een flexibele werkplek voor de dag, of een vaste basis voor uw team - 
                bij IVA Consulting vindt u wat u nodig heeft.
              </p>
            </div>
            <div className="relative">
              <img
                src={buildingImage}
                alt="IVA Consulting Gebouw"
                className="w-full rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          {/* Values */}
          <div className="mb-20">
            <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
              Onze Waarden
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Building2 size={32} className="text-blue-900" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Professionaliteit</h3>
                <p className="text-gray-600">
                  Hoogwaardige faciliteiten en service voor al uw zakelijke behoeften
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users size={32} className="text-blue-900" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Community</h3>
                <p className="text-gray-600">
                  Een levendige gemeenschap van ondernemers en professionals
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Lightbulb size={32} className="text-blue-900" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Innovatie</h3>
                <p className="text-gray-600">
                  Moderne technologie en nieuwe manieren van werken
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target size={32} className="text-blue-900" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">Flexibiliteit</h3>
                <p className="text-gray-600">
                  Oplossingen op maat voor elke zakelijke situatie
                </p>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="bg-gray-50 rounded-3xl p-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
              Wat Maakt Ons Uniek?
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="flex items-start space-x-4">
                <CheckCircle className="text-blue-900 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Moderne & Luchtige Infrastructuur
                  </h3>
                  <p className="text-gray-600">
                    Onze ruimtes zijn ontworpen voor maximaal comfort en productiviteit met 
                    natuurlijk licht en hoogwaardige inrichting.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="text-blue-900 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Ideaal voor Bedrijfssessies
                  </h3>
                  <p className="text-gray-600">
                    Ruime vergaderzalen perfect geschikt voor workshops, trainingen en 
                    belangrijke meetings met uw team of klanten.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="text-blue-900 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Flexibele Werkplekken
                  </h3>
                  <p className="text-gray-600">
                    Co-working ruimtes met flexplekken, ideaal voor professionals die in de 
                    buurt moeten werken of een professionele omgeving zoeken.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="text-blue-900 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Restaurant & Catering
                  </h3>
                  <p className="text-gray-600">
                    Ons bedrijfsrestaurant biedt dagelijks verse maaltijden en salades. 
                    Catering mogelijk voor uw evenementen.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="text-blue-900 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Centrale Locatie
                  </h3>
                  <p className="text-gray-600">
                    Gunstig gelegen in Mechelen met goede bereikbaarheid via auto en 
                    openbaar vervoer, en voldoende parkeergelegenheid.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <CheckCircle className="text-blue-900 flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    Netwerkmogelijkheden
                  </h3>
                  <p className="text-gray-600">
                    Deel van een dynamische community van ondernemers en professionals. 
                    Ideaal voor het uitbreiden van uw netwerk.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Kom Kennismaken met IVA Consulting
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Wilt u onze faciliteiten zelf ervaren? Neem contact met ons op voor een 
            rondleiding of om uw vragen te beantwoorden.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-blue-900 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl"
          >
            Plan een Bezoek
          </a>
        </div>
      </section>
    </div>
  );
};

export default OverOns;
