import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Bedrijfsinfo */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">IVA</span>
              </div>
              <div>
                <h3 className="text-white font-bold">IVA Consulting</h3>
                <p className="text-xs text-gray-400">Zakencentrum Mechelen</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              De ideale locatie voor professioneel werken en ontmoeten in het hart van Mechelen.
            </p>
          </div>

          {/* Snelle Links */}
          <div>
            <h4 className="text-white font-semibold mb-4">Snelle Links</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-sm hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/over-ons" className="text-sm hover:text-white transition-colors">
                  Over Ons
                </Link>
              </li>
              <li>
                <Link to="/faciliteiten" className="text-sm hover:text-white transition-colors">
                  Faciliteiten
                </Link>
              </li>
              <li>
                <Link to="/reviews" className="text-sm hover:text-white transition-colors">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/boeken" className="text-sm hover:text-white transition-colors">
                  Boeken
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm">
                  Motstraat 30<br />
                  2800 Mechelen
                </span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-blue-400 flex-shrink-0" />
                <a href="tel:015238411" className="text-sm hover:text-white transition-colors">
                  015 23 84 11
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={18} className="text-blue-400 flex-shrink-0" />
                <a href="mailto:info@ivaconsulting.be" className="text-sm hover:text-white transition-colors">
                  info@ivaconsulting.be
                </a>
              </li>
            </ul>
          </div>

          {/* Openingsuren */}
          <div>
            <h4 className="text-white font-semibold mb-4">Openingsuren</h4>
            <div className="flex items-start space-x-3 mb-3">
              <Clock size={18} className="text-blue-400 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-sm font-medium text-white">Maandag - Vrijdag</p>
                <p className="text-sm text-gray-400">08:30 - 18:00</p>
              </div>
            </div>
            <div className="pl-9">
              <p className="text-sm font-medium text-white">Weekend</p>
              <p className="text-sm text-gray-400">Gesloten</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-gray-400">
            © 2024 IVA Consulting Comm V. Alle rechten voorbehouden.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/privacy" className="text-sm text-gray-400 hover:text-white transition-colors">
              Privacybeleid
            </Link>
            <Link to="/voorwaarden" className="text-sm text-gray-400 hover:text-white transition-colors">
              Algemene Voorwaarden
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
