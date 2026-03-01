import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Users, Wifi, Coffee, Calendar, Star, Building2 } from 'lucide-react';
import { bedrijfsInfo, faciliteiten } from '../data/mockData';

const Home = () => {
  const buildingImage = 'https://customer-assets.emergentagent.com/job_coworking-mechelen/artifacts/4sn5kho1_image.png';

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center">
        <div className="absolute inset-0 z-0">
          <img
            src={buildingImage}
            alt="IVA Consulting Gebouw"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/95 to-blue-900/70"></div>
        </div>

        <div className="container mx-auto px-4 z-10 relative">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              De ideale locatie voor professioneel werken
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
              Moderne vergaderruimtes, flexibele werkplekken en een aangenaam restaurant in het hart van Mechelen
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/boeken"
                className="group px-8 py-4 bg-white text-blue-900 rounded-lg font-semibold text-lg hover:bg-blue-50 transition-all duration-200 shadow-xl hover:shadow-2xl flex items-center justify-center space-x-2"
              >
                <span>Boek een Ruimte</span>
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/contact"
                className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-lg font-semibold text-lg hover:bg-white hover:text-blue-900 transition-all duration-200 flex items-center justify-center"
              >
                Neem Contact Op
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Building2 size={32} className="text-blue-900" />
              </div>
              <div className="text-4xl font-bold text-blue-900 mb-2">10+</div>
              <div className="text-gray-600">Vergaderruimtes</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={32} className="text-blue-900" />
              </div>
              <div className="text-4xl font-bold text-blue-900 mb-2">50+</div>
              <div className="text-gray-600">Werkplekken</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star size={32} className="text-blue-900" />
              </div>
              <div className="text-4xl font-bold text-blue-900 mb-2">4.3</div>
              <div className="text-gray-600">Google Rating</div>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar size={32} className="text-blue-900" />
              </div>
              <div className="text-4xl font-bold text-blue-900 mb-2">24/7</div>
              <div className="text-gray-600">Online Boeken</div>
            </div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Welkom bij IVA Consulting
            </h2>
            <p className="text-xl text-gray-700 leading-relaxed mb-8">
              IVA Consulting biedt een moderne en professionele omgeving voor bedrijven 
              die op zoek zijn naar de perfecte plek voor vergaderingen, trainingen en 
              dagelijks werk. Ontdek onze state-of-the-art faciliteiten in het hart van Mechelen.
            </p>
          </div>
        </div>
      </section>

      {/* Faciliteiten Preview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Onze Faciliteiten
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Alles wat u nodig heeft voor productief en comfortabel werken
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {faciliteiten.map((faciliteit) => (
              <div
                key={faciliteit.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={faciliteit.afbeelding}
                    alt={faciliteit.titel}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 px-4 py-2 bg-white/95 backdrop-blur-sm rounded-full">
                    <span className="text-sm font-semibold text-blue-900">
                      {faciliteit.categorie}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {faciliteit.titel}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {faciliteit.beschrijving}
                  </p>
                  <div className="text-blue-900 font-bold text-lg mb-4">
                    Vanaf {faciliteit.prijsVanaf}
                  </div>
                  <ul className="space-y-2 mb-6">
                    {faciliteit.kenmerken.slice(0, 3).map((kenmerk, index) => (
                      <li key={index} className="flex items-center text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 bg-blue-900 rounded-full mr-2"></div>
                        {kenmerk}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/faciliteiten"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-blue-900 text-white rounded-lg font-semibold hover:bg-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              <span>Bekijk Alle Faciliteiten</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Waarom IVA Consulting?
            </h2>
            <p className="text-xl text-blue-100 max-w-2xl mx-auto">
              De nieuwe manier van werken in een inspirerende omgeving
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/15 transition-all duration-200">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                <Wifi size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Hoogsnelheid WiFi</h3>
              <p className="text-blue-100 leading-relaxed">
                Supersnel internet voor alle uw zakelijke behoeften, ideaal voor videoconferenties en data-intensieve taken.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/15 transition-all duration-200">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                <Users size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Netwerkmogelijkheden</h3>
              <p className="text-blue-100 leading-relaxed">
                Ontmoet andere professionals en bouw waardevolle zakelijke connecties in een inspirerende omgeving.
              </p>
            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 hover:bg-white/15 transition-all duration-200">
              <div className="w-14 h-14 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                <Coffee size={28} />
              </div>
              <h3 className="text-2xl font-bold mb-4">Restaurant & Catering</h3>
              <p className="text-blue-100 leading-relaxed">
                Geniet van verse maaltijden, gezonde salades en onbeperkt koffie en thee in ons moderne restaurant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="grid md:grid-cols-2">
              <div className="p-12 flex flex-col justify-center">
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  Klaar om te starten?
                </h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  Reserveer vandaag nog uw vergaderruimte of flexwerkplek en ervaar het verschil van professioneel werken bij IVA Consulting.
                </p>
                <div className="space-y-4">
                  <Link
                    to="/boeken"
                    className="block w-full px-8 py-4 bg-blue-900 text-white rounded-lg font-semibold text-center hover:bg-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl"
                  >
                    Reserveer Nu
                  </Link>
                  <Link
                    to="/contact"
                    className="block w-full px-8 py-4 bg-gray-100 text-gray-900 rounded-lg font-semibold text-center hover:bg-gray-200 transition-all duration-200"
                  >
                    Stel een Vraag
                  </Link>
                </div>
              </div>
              <div className="relative h-64 md:h-auto">
                <img
                  src="https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2"
                  alt="Modern workspace"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
