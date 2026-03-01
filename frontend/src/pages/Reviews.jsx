import React from 'react';
import { reviews, bedrijfsInfo } from '../data/mockData';
import { Star, StarHalf, Quote } from 'lucide-react';

const Reviews = () => {
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={`full-${i}`} size={20} className="fill-yellow-400 text-yellow-400" />
      );
    }

    if (hasHalfStar) {
      stars.push(
        <StarHalf key="half" size={20} className="fill-yellow-400 text-yellow-400" />
      );
    }

    const remainingStars = 5 - Math.ceil(rating);
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} size={20} className="text-gray-300" />
      );
    }

    return stars;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('nl-BE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Klantbeoordelingen</h1>
            <p className="text-xl text-blue-100 leading-relaxed mb-8">
              Ontdek wat onze klanten over ons zeggen
            </p>
            <div className="flex items-center justify-center space-x-4 bg-white/10 backdrop-blur-sm rounded-2xl p-8">
              <div className="text-center">
                <div className="text-6xl font-bold mb-2">
                  {bedrijfsInfo.rating.score}
                </div>
                <div className="flex items-center justify-center mb-2">
                  {renderStars(bedrijfsInfo.rating.score)}
                </div>
                <div className="text-blue-100">
                  Gebaseerd op {bedrijfsInfo.rating.aantal} beoordelingen
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <div
                key={review.id}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 relative"
              >
                <div className="absolute top-6 right-6 text-blue-100">
                  <Quote size={48} />
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-center mb-4">
                    {renderStars(review.rating)}
                  </div>

                  <p className="text-gray-700 mb-6 leading-relaxed text-lg">
                    "{review.tekst}"
                  </p>

                  <div className="border-t border-gray-200 pt-4">
                    <div className="font-bold text-gray-900 mb-1">
                      {review.naam}
                    </div>
                    <div className="text-sm text-gray-600 mb-2">
                      {review.bedrijf}
                    </div>
                    <div className="text-xs text-gray-500">
                      {formatDate(review.datum)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Google Reviews CTA */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-blue-900 to-blue-800 rounded-3xl p-12 text-white text-center">
            <h2 className="text-4xl font-bold mb-6">
              Heeft U Ervaring Met IVA Consulting?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              We stellen uw feedback op prijs! Deel uw ervaring met andere professionals.
            </p>
            <a
              href="https://www.google.com/search?q=iva+consulting+mechelen"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-4 bg-white text-blue-900 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Schrijf een Google Review
            </a>
          </div>
        </div>
      </section>

      {/* Key Highlights from Reviews */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
            Wat Klanten het Meest Waarderen
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star size={32} className="text-blue-900" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Moderne Faciliteiten
              </h3>
              <p className="text-gray-600">
                Klanten waarderen onze luchtige en moderne infrastructuur die ideaal is voor professioneel werk
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star size={32} className="text-blue-900" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Perfect voor Sessies
              </h3>
              <p className="text-gray-600">
                Veel ruimte voor bedrijfssessies en workshops met uitstekende audiovisuele voorzieningen
              </p>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star size={32} className="text-blue-900" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                Uitstekend Restaurant
              </h3>
              <p className="text-gray-600">
                Het bedrijfsrestaurant met verse maaltijden is een grote toegevoegde waarde
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ervaar Zelf Het Verschil
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Ontdek waarom zoveel bedrijven kiezen voor IVA Consulting
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/boeken"
              className="px-8 py-4 bg-white text-blue-900 rounded-lg font-semibold hover:bg-blue-50 transition-all duration-200 shadow-lg"
            >
              Reserveer Nu
            </a>
            <a
              href="/contact"
              className="px-8 py-4 bg-transparent border-2 border-white rounded-lg font-semibold hover:bg-white hover:text-blue-900 transition-all duration-200"
            >
              Plan een Bezoek
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Reviews;
