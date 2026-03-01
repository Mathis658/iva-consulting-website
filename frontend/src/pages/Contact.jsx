import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { bedrijfsInfo } from '../data/mockData';
import { toast } from 'sonner';
import { submitContactForm } from '../api/api';

const Contact = () => {
  const [formData, setFormData] = useState({
    naam: '',
    bedrijf: '',
    email: '',
    telefoon: '',
    bericht: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await submitContactForm(formData);
      console.log('Contact form submitted:', response);
      toast.success('Bericht verzonden! We nemen zo spoedig mogelijk contact met u op.');
      
      // Reset form
      setFormData({
        naam: '',
        bedrijf: '',
        email: '',
        telefoon: '',
        bericht: ''
      });
    } catch (error) {
      console.error('Contact form error:', error);
      toast.error(
        error.response?.data?.detail || 
        'Er is een fout opgetreden. Probeer opnieuw.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Contact</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Neem contact met ons op. We helpen u graag verder!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Contact Info */}
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-8">
                Kom in Contact
              </h2>
              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                Heeft u vragen over onze faciliteiten, beschikbaarheid of prijzen? 
                Vul het contactformulier in of neem direct contact met ons op via 
                telefoon of e-mail.
              </p>

              <div className="space-y-6">
                {/* Adres */}
                <div className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <MapPin size={24} className="text-blue-900" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Adres</h3>
                    <p className="text-gray-600">
                      {bedrijfsInfo.adres.straat}<br />
                      {bedrijfsInfo.adres.postcode} {bedrijfsInfo.adres.stad}<br />
                      {bedrijfsInfo.adres.land}
                    </p>
                  </div>
                </div>

                {/* Telefoon */}
                <div className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Phone size={24} className="text-blue-900" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Telefoon</h3>
                    <a
                      href={`tel:${bedrijfsInfo.contact.telefoon.replace(/\s/g, '')}`}
                      className="text-blue-900 hover:text-blue-700 font-medium"
                    >
                      {bedrijfsInfo.contact.telefoon}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Mail size={24} className="text-blue-900" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">E-mail</h3>
                    <a
                      href={`mailto:${bedrijfsInfo.contact.email}`}
                      className="text-blue-900 hover:text-blue-700 font-medium"
                    >
                      {bedrijfsInfo.contact.email}
                    </a>
                  </div>
                </div>

                {/* Openingsuren */}
                <div className="flex items-start space-x-4 bg-white p-6 rounded-xl shadow-md">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Clock size={24} className="text-blue-900" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 mb-2">Openingsuren</h3>
                    <p className="text-gray-600">
                      {bedrijfsInfo.openingsuren.weekdagen}<br />
                      {bedrijfsInfo.openingsuren.weekend}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-2xl p-8 shadow-xl">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Stuur een Bericht
              </h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="naam" className="block text-sm font-medium text-gray-700 mb-2">
                    Naam *
                  </label>
                  <input
                    type="text"
                    id="naam"
                    name="naam"
                    value={formData.naam}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all"
                    placeholder="Uw naam"
                  />
                </div>

                <div>
                  <label htmlFor="bedrijf" className="block text-sm font-medium text-gray-700 mb-2">
                    Bedrijf
                  </label>
                  <input
                    type="text"
                    id="bedrijf"
                    name="bedrijf"
                    value={formData.bedrijf}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all"
                    placeholder="Uw bedrijfsnaam"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    E-mail *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all"
                    placeholder="uw.email@bedrijf.be"
                  />
                </div>

                <div>
                  <label htmlFor="telefoon" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefoon
                  </label>
                  <input
                    type="tel"
                    id="telefoon"
                    name="telefoon"
                    value={formData.telefoon}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all"
                    placeholder="Uw telefoonnummer"
                  />
                </div>

                <div>
                  <label htmlFor="bericht" className="block text-sm font-medium text-gray-700 mb-2">
                    Bericht *
                  </label>
                  <textarea
                    id="bericht"
                    name="bericht"
                    value={formData.bericht}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 focus:border-transparent transition-all resize-none"
                    placeholder="Hoe kunnen we u helpen?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full px-6 py-4 bg-blue-900 text-white rounded-lg font-semibold hover:bg-blue-800 transition-all duration-200 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <span>Verzenden...</span>
                  ) : (
                    <>
                      <Send size={20} />
                      <span>Verstuur Bericht</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-12">
            Locatie & Routebeschrijving
          </h2>
          <div className="max-w-5xl mx-auto">
            <div className="bg-gray-200 rounded-2xl overflow-hidden shadow-xl h-96">
              <iframe
                src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2510.8!2d${bedrijfsInfo.coordinates.lng}!3d${bedrijfsInfo.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDAxJzMzLjIiTiA0wrAyOCczOS43IkU!5e0!3m2!1snl!2sbe!4v1234567890`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="IVA Consulting Locatie"
              ></iframe>
            </div>
            <div className="mt-8 bg-blue-50 rounded-xl p-6">
              <h3 className="font-bold text-gray-900 mb-3">Bereikbaarheid</h3>
              <div className="grid md:grid-cols-2 gap-4 text-gray-700">
                <div>
                  <p className="font-medium mb-2">Met de auto:</p>
                  <p className="text-sm">
                    Goed bereikbaar via de E19. Voldoende parkeerplaatsen beschikbaar.
                  </p>
                </div>
                <div>
                  <p className="font-medium mb-2">Openbaar vervoer:</p>
                  <p className="text-sm">
                    Gelegen op 10 minuten wandelen van station Mechelen.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
