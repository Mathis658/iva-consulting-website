import React, { useState, useEffect } from 'react';
import { Calendar, Users, Mail, Phone, Package } from 'lucide-react';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_BASE_URL = `${BACKEND_URL}/api`;

const Admin = () => {
  const [bookings, setBookings] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('bookings');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [bookingsRes, contactsRes] = await Promise.all([
        axios.get(`${API_BASE_URL}/bookings`),
        axios.get(`${API_BASE_URL}/contact`)
      ]);
      setBookings(bookingsRes.data);
      setContacts(contactsRes.data);
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('nl-BE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen pt-20 bg-gray-50">
      <section className="py-16 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Admin Dashboard</h1>
          <p className="text-xl text-blue-100">Beheer boekingen en contact berichten</p>
        </div>
      </section>

      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Tabs */}
          <div className="flex gap-4 mb-8">
            <button
              onClick={() => setActiveTab('bookings')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'bookings'
                  ? 'bg-blue-900 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Boekingen ({bookings.length})
            </button>
            <button
              onClick={() => setActiveTab('contacts')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'contacts'
                  ? 'bg-blue-900 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              Contact Berichten ({contacts.length})
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900"></div>
              <p className="mt-4 text-gray-600">Laden...</p>
            </div>
          ) : (
            <>
              {/* Bookings Tab */}
              {activeTab === 'bookings' && (
                <div className="space-y-4">
                  {bookings.length === 0 ? (
                    <div className="bg-white rounded-lg p-8 text-center">
                      <p className="text-gray-600">Nog geen boekingen</p>
                    </div>
                  ) : (
                    bookings.map((booking) => (
                      <div key={booking.id} className="bg-white rounded-lg p-6 shadow-md">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                              Boeking #{booking.id}
                            </h3>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                              booking.status === 'confirmed' 
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {booking.status}
                            </span>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-blue-900">
                              €{booking.total_price}
                            </div>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold text-gray-900 mb-3">Boeking Details</h4>
                            <div className="space-y-2 text-sm">
                              <div className="flex items-center text-gray-600">
                                {booking.type === 'vergaderruimte' ? (
                                  <Users size={16} className="mr-2" />
                                ) : (
                                  <Package size={16} className="mr-2" />
                                )}
                                <span className="font-medium">Type:</span>
                                <span className="ml-2">
                                  {booking.type === 'vergaderruimte' ? 'Vergaderruimte' : 'Co-working'}
                                </span>
                              </div>
                              <div className="flex items-center text-gray-600">
                                <Calendar size={16} className="mr-2" />
                                <span className="font-medium">Datum:</span>
                                <span className="ml-2">{booking.date}</span>
                              </div>
                              {booking.start_time && (
                                <div className="flex items-center text-gray-600">
                                  <span className="font-medium ml-6">Tijd:</span>
                                  <span className="ml-2">
                                    {booking.start_time} - {booking.end_time}
                                  </span>
                                </div>
                              )}
                              {booking.room_id && (
                                <div className="text-gray-600">
                                  <span className="font-medium">Ruimte ID:</span> {booking.room_id}
                                </div>
                              )}
                            </div>
                          </div>

                          <div>
                            <h4 className="font-semibold text-gray-900 mb-3">Contact Info</h4>
                            <div className="space-y-2 text-sm">
                              <div className="text-gray-600">
                                <span className="font-medium">Naam:</span> {booking.contact.naam}
                              </div>
                              {booking.contact.bedrijf && (
                                <div className="text-gray-600">
                                  <span className="font-medium">Bedrijf:</span> {booking.contact.bedrijf}
                                </div>
                              )}
                              <div className="flex items-center text-gray-600">
                                <Mail size={14} className="mr-2" />
                                {booking.contact.email}
                              </div>
                              <div className="flex items-center text-gray-600">
                                <Phone size={14} className="mr-2" />
                                {booking.contact.telefoon}
                              </div>
                              {booking.contact.aantal_personen && (
                                <div className="text-gray-600">
                                  <span className="font-medium">Aantal personen:</span> {booking.contact.aantal_personen}
                                </div>
                              )}
                              {booking.contact.opmerkingen && (
                                <div className="text-gray-600 mt-2">
                                  <span className="font-medium">Opmerkingen:</span>
                                  <p className="mt-1">{booking.contact.opmerkingen}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Contacts Tab */}
              {activeTab === 'contacts' && (
                <div className="space-y-4">
                  {contacts.length === 0 ? (
                    <div className="bg-white rounded-lg p-8 text-center">
                      <p className="text-gray-600">Nog geen contact berichten</p>
                    </div>
                  ) : (
                    contacts.map((contact) => (
                      <div key={contact.id} className="bg-white rounded-lg p-6 shadow-md">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">
                              {contact.naam}
                            </h3>
                            {contact.bedrijf && (
                              <p className="text-gray-600">{contact.bedrijf}</p>
                            )}
                          </div>
                          <div className="text-sm text-gray-500">
                            {formatDate(contact.created_at)}
                          </div>
                        </div>

                        <div className="mb-4">
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <div className="flex items-center">
                              <Mail size={14} className="mr-2" />
                              {contact.email}
                            </div>
                            {contact.telefoon && (
                              <div className="flex items-center">
                                <Phone size={14} className="mr-2" />
                                {contact.telefoon}
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="bg-gray-50 rounded-lg p-4">
                          <h4 className="font-semibold text-gray-900 mb-2">Bericht:</h4>
                          <p className="text-gray-700 whitespace-pre-wrap">{contact.bericht}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Admin;
