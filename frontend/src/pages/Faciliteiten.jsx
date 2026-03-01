import React, { useState, useEffect } from 'react';
import { faciliteiten } from '../data/mockData';
import { Users, Square, CheckCircle } from 'lucide-react';
import { getRooms, getPackages } from '../api/api';
import { toast } from 'sonner';

const Faciliteiten = () => {
  const [activeTab, setActiveTab] = useState('alles');
  const [vergaderruimtes, setVergaderruimtes] = useState([]);
  const [coworkingPakketten, setCoworkingPakketten] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [roomsData, packagesData] = await Promise.all([
          getRooms(),
          getPackages()
        ]);
        setVergaderruimtes(roomsData);
        setCoworkingPakketten(packagesData);
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error('Kon gegevens niet laden.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const filterFaciliteiten = () => {
    if (activeTab === 'alles') return faciliteiten;
    return faciliteiten.filter(f => 
      f.categorie.toLowerCase().includes(activeTab.toLowerCase())
    );
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Onze Faciliteiten</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Ontdek onze moderne werkruimtes en faciliteiten, perfect afgestemd op uw zakelijke behoeften
            </p>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-20 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {['alles', 'vergaderzalen', 'co-working', 'restaurant'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-200 ${
                  activeTab === tab
                    ? 'bg-blue-900 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Faciliteiten */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {filterFaciliteiten().map((faciliteit) => (
              <div
                key={faciliteit.id}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-80">
                  <img
                    src={faciliteit.afbeelding}
                    alt={faciliteit.titel}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 px-4 py-2 bg-white/95 backdrop-blur-sm rounded-full">
                    <span className="text-sm font-semibold text-blue-900">
                      {faciliteit.categorie}
                    </span>
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-3xl font-bold text-gray-900 mb-4">
                    {faciliteit.titel}
                  </h3>
                  <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                    {faciliteit.beschrijving}
                  </p>
                  <div className="mb-6">
                    <div className="text-blue-900 font-bold text-2xl mb-4">
                      Vanaf {faciliteit.prijsVanaf}
                    </div>
                    <div className="space-y-3">
                      {faciliteit.kenmerken.map((kenmerk, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <CheckCircle className="text-blue-900 flex-shrink-0 mt-0.5" size={20} />
                          <span className="text-gray-700">{kenmerk}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <a
                    href="/boeken"
                    className="block w-full px-6 py-3 bg-blue-900 text-white text-center rounded-lg font-semibold hover:bg-blue-800 transition-all duration-200"
                  >
                    Reserveer Nu
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vergaderruimtes Details */}
      {(activeTab === 'alles' || activeTab === 'vergaderzalen') && (
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Beschikbare Vergaderruimtes
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Kies de perfecte ruimte voor uw meeting of training
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {vergaderruimtes.map((ruimte) => (
                <div
                  key={ruimte.id}
                  className="bg-white border-2 border-gray-200 rounded-xl overflow-hidden hover:border-blue-900 hover:shadow-xl transition-all duration-300"
                >
                  <div className="relative h-48">
                    <img
                      src={ruimte.afbeelding}
                      alt={ruimte.naam}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {ruimte.naam}
                    </h3>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center text-gray-600">
                        <Users size={18} className="mr-2" />
                        <span className="text-sm">Tot {ruimte.capaciteit} personen</span>
                      </div>
                      <div className="flex items-center text-gray-600">
                        <Square size={18} className="mr-2" />
                        <span className="text-sm">{ruimte.oppervlakte}</span>
                      </div>
                    </div>
                    <div className="text-blue-900 font-bold text-xl mb-4">
                      €{ruimte.prijs}/uur
                    </div>
                    <ul className="space-y-1 mb-4 text-sm">
                      {ruimte.faciliteiten.slice(0, 3).map((fac, idx) => (
                        <li key={idx} className="flex items-center text-gray-600">
                          <div className="w-1.5 h-1.5 bg-blue-900 rounded-full mr-2"></div>
                          {fac}
                        </li>
                      ))}
                    </ul>
                    <a
                      href="/boeken"
                      className="block w-full px-4 py-2 bg-blue-900 text-white text-center rounded-lg font-medium hover:bg-blue-800 transition-colors"
                    >
                      Boek Deze Ruimte
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Co-working Pakketten */}
      {(activeTab === 'alles' || activeTab === 'co-working') && (
        <section className="py-20 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">
                Co-working Pakketten
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Flexibele oplossingen voor modern werken
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {coworkingPakketten.map((pakket) => (
                <div
                  key={pakket.id}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-gray-200 hover:border-blue-900"
                >
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">
                    {pakket.naam}
                  </h3>
                  <p className="text-gray-600 mb-6">{pakket.beschrijving}</p>
                  <div className="mb-6">
                    <div className="text-4xl font-bold text-blue-900">
                      €{pakket.prijs}
                    </div>
                    <div className="text-sm text-gray-500">
                      {pakket.id === 'dag' && 'per dag'}
                      {pakket.id === 'week' && 'per week'}
                      {pakket.id === 'maand' && 'per maand'}
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {pakket.voordelen.map((voordeel, idx) => (
                      <li key={idx} className="flex items-start space-x-3">
                        <CheckCircle className="text-blue-900 flex-shrink-0 mt-0.5" size={20} />
                        <span className="text-gray-700 text-sm">{voordeel}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href="/boeken"
                    className="block w-full px-6 py-3 bg-blue-900 text-white text-center rounded-lg font-semibold hover:bg-blue-800 transition-colors"
                  >
                    Kies Dit Pakket
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Nog Vragen Over Onze Faciliteiten?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Neem contact met ons op voor meer informatie of plan een rondleiding
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-4 bg-white text-blue-900 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-200 shadow-lg"
          >
            Contacteer Ons
          </a>
        </div>
      </section>
    </div>
  );
};

export default Faciliteiten;
