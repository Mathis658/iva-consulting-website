import React, { useState, useEffect } from 'react';
import { Calendar as CalendarIcon, Clock, Users, Square, CheckCircle, ArrowRight, CreditCard } from 'lucide-react';
import { Calendar } from '../components/ui/calendar';
import { tijdslots } from '../data/mockData';
import { toast } from 'sonner';
import { getRooms, getPackages, createBooking } from '../api/api';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_BASE = `${BACKEND_URL}/api`;

const Boeken = () => {
  const [bookingType, setBookingType] = useState('vergaderruimte'); // vergaderruimte or coworking
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [date, setDate] = useState(null);
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [formData, setFormData] = useState({
    naam: '',
    bedrijf: '',
    email: '',
    telefoon: '',
    aantalPersonen: '',
    opmerkingen: ''
  });

  const [step, setStep] = useState(1); // 1: Type selectie, 2: Details, 3: Contactinfo, 4: Betaling
  
  // Data from API
  const [vergaderruimtes, setVergaderruimtes] = useState([]);
  const [coworkingPakketten, setCoworkingPakketten] = useState([]);
  const [paymentMethods, setPaymentMethods] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('bancontact');
  const [bookingId, setBookingId] = useState(null);

  // Fetch rooms, packages, and payment methods on mount
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [roomsData, packagesData, methodsData] = await Promise.all([
          getRooms(),
          getPackages(),
          axios.get(`${API_BASE}/payments/methods`).then(res => res.data).catch(() => [
            { id: 'bancontact', description: 'Bancontact', image: '' },
            { id: 'ideal', description: 'iDEAL', image: '' },
            { id: 'creditcard', description: 'Credit Card (Visa/Mastercard)', image: '' },
            { id: 'paypal', description: 'PayPal', image: '' },
          ])
        ]);
        setVergaderruimtes(roomsData);
        setCoworkingPakketten(packagesData);
        setPaymentMethods(methodsData);
      } catch (error) {
        console.error('Error fetching data:', error);
        toast.error('Kon gegevens niet laden. Probeer opnieuw.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const calculatePrice = () => {
    if (bookingType === 'vergaderruimte' && selectedRoom && startTime && endTime) {
      const start = parseInt(startTime.split(':')[0]);
      const end = parseInt(endTime.split(':')[0]);
      const hours = end - start;
      return hours * selectedRoom.prijs;
    }
    if (bookingType === 'coworking' && selectedPackage) {
      return selectedPackage.prijs;
    }
    return 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      // First create booking
      const bookingData = {
        type: bookingType,
        room_id: selectedRoom?.id,
        package_id: selectedPackage?.id,
        date: date ? date.toISOString().split('T')[0] : '',
        start_time: startTime,
        end_time: endTime,
        contact: {
          naam: formData.naam,
          bedrijf: formData.bedrijf,
          email: formData.email,
          telefoon: formData.telefoon,
          aantal_personen: formData.aantalPersonen ? parseInt(formData.aantalPersonen) : null,
          opmerkingen: formData.opmerkingen
        }
      };

      const bookingResponse = await createBooking(bookingData);
      setBookingId(bookingResponse.id);
      
      // Now initiate payment
      const paymentResponse = await axios.post(`${API_BASE}/payments/initiate`, {
        booking_id: bookingResponse.id,
        payment_method: selectedPaymentMethod
      });
      
      // Redirect to Mollie checkout
      if (paymentResponse.data.checkout_url) {
        toast.success('Doorsturen naar betaling...');
        window.location.href = paymentResponse.data.checkout_url;
      } else {
        toast.error('Betaling kon niet worden gestart. Probeer opnieuw.');
      }
      
    } catch (error) {
      console.error('Boeking/betaling fout:', error);
      toast.error(
        error.response?.data?.detail || 
        'Er is een fout opgetreden. Probeer opnieuw.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen pt-20 bg-gray-50">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-br from-blue-900 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-4">Online Boeken</h1>
            <p className="text-xl text-blue-100">
              Reserveer uw vergaderruimte of co-working plek in enkele stappen
            </p>
          </div>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            {[
              { num: 1, label: 'Type Selectie' },
              { num: 2, label: 'Details' },
              { num: 3, label: 'Contactinfo' },
              { num: 4, label: 'Bevestiging' }
            ].map((s, idx) => (
              <React.Fragment key={s.num}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center font-bold mb-2 transition-all ${
                      step >= s.num
                        ? 'bg-blue-900 text-white'
                        : 'bg-gray-200 text-gray-500'
                    }`}
                  >
                    {s.num}
                  </div>
                  <div
                    className={`text-sm font-medium hidden sm:block ${
                      step >= s.num ? 'text-blue-900' : 'text-gray-500'
                    }`}
                  >
                    {s.label}
                  </div>
                </div>
                {idx < 3 && (
                  <div
                    className={`flex-1 h-1 mx-4 ${
                      step > s.num ? 'bg-blue-900' : 'bg-gray-200'
                    }`}
                  ></div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            {/* Step 1: Type Selection */}
            {step === 1 && (
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Wat wilt u boeken?</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <button
                    onClick={() => {
                      setBookingType('vergaderruimte');
                      setStep(2);
                    }}
                    className="p-8 border-2 border-gray-200 rounded-xl hover:border-blue-900 hover:bg-blue-50 transition-all text-left group"
                  >
                    <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-900 transition-all">
                      <Users size={32} className="text-blue-900 group-hover:text-white transition-all" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Vergaderruimte</h3>
                    <p className="text-gray-600 mb-4">
                      Boek een professionele vergaderruimte per uur
                    </p>
                    <div className="text-blue-900 font-semibold flex items-center">
                      Selecteer <ArrowRight size={20} className="ml-2" />
                    </div>
                  </button>

                  <button
                    onClick={() => {
                      setBookingType('coworking');
                      setStep(2);
                    }}
                    className="p-8 border-2 border-gray-200 rounded-xl hover:border-blue-900 hover:bg-blue-50 transition-all text-left group"
                  >
                    <div className="w-16 h-16 bg-blue-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-blue-900 transition-all">
                      <CalendarIcon size={32} className="text-blue-900 group-hover:text-white transition-all" />
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">Co-working Plek</h3>
                    <p className="text-gray-600 mb-4">
                      Reserveer een flexibele werkplek
                    </p>
                    <div className="text-blue-900 font-semibold flex items-center">
                      Selecteer <ArrowRight size={20} className="ml-2" />
                    </div>
                  </button>
                </div>
              </div>
            )}

            {/* Step 2: Details Selection */}
            {step === 2 && (
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                {loading ? (
                  <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-900"></div>
                    <p className="mt-4 text-gray-600">Gegevens laden...</p>
                  </div>
                ) : bookingType === 'vergaderruimte' ? (
                  <>
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">
                      Selecteer een Vergaderruimte
                    </h2>
                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                      {vergaderruimtes.map((room) => (
                        <div
                          key={room.id}
                          onClick={() => setSelectedRoom(room)}
                          className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                            selectedRoom?.id === room.id
                              ? 'border-blue-900 bg-blue-50'
                              : 'border-gray-200 hover:border-blue-900'
                          }`}
                        >
                          <img
                            src={room.afbeelding}
                            alt={room.naam}
                            className="w-full h-40 object-cover rounded-lg mb-4"
                          />
                          <h3 className="text-xl font-bold text-gray-900 mb-2">{room.naam}</h3>
                          <div className="space-y-2 mb-4">
                            <div className="flex items-center text-gray-600 text-sm">
                              <Users size={16} className="mr-2" />
                              <span>Tot {room.capaciteit} personen</span>
                            </div>
                            <div className="flex items-center text-gray-600 text-sm">
                              <Square size={16} className="mr-2" />
                              <span>{room.oppervlakte}</span>
                            </div>
                          </div>
                          <div className="text-blue-900 font-bold text-lg">
                            €{room.prijs}/uur
                          </div>
                        </div>
                      ))}
                    </div>

                    {selectedRoom && (
                      <>
                        <div className="mb-8">
                          <h3 className="text-xl font-bold text-gray-900 mb-4">Selecteer Datum</h3>
                          <div className="flex justify-center">
                            <Calendar
                              mode="single"
                              selected={date}
                              onSelect={setDate}
                              disabled={(date) => date < new Date()}
                              className="rounded-lg border border-gray-200"
                            />
                          </div>
                        </div>

                        {date && (
                          <div className="grid md:grid-cols-2 gap-6 mb-8">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Starttijd
                              </label>
                              <select
                                value={startTime}
                                onChange={(e) => setStartTime(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                              >
                                <option value="">Selecteer starttijd</option>
                                {tijdslots.map((slot) => (
                                  <option key={slot} value={slot}>
                                    {slot}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">
                                Eindtijd
                              </label>
                              <select
                                value={endTime}
                                onChange={(e) => setEndTime(e.target.value)}
                                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                              >
                                <option value="">Selecteer eindtijd</option>
                                {tijdslots.filter(slot => slot > startTime).map((slot) => (
                                  <option key={slot} value={slot}>
                                    {slot}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </>
                ) : (
                  <>
                    <h2 className="text-3xl font-bold text-gray-900 mb-8">
                      Selecteer een Co-working Pakket
                    </h2>
                    <div className="grid md:grid-cols-3 gap-6 mb-8">
                      {coworkingPakketten.map((pakket) => (
                        <div
                          key={pakket.id}
                          onClick={() => setSelectedPackage(pakket)}
                          className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                            selectedPackage?.id === pakket.id
                              ? 'border-blue-900 bg-blue-50'
                              : 'border-gray-200 hover:border-blue-900'
                          }`}
                        >
                          <h3 className="text-2xl font-bold text-gray-900 mb-2">
                            {pakket.naam}
                          </h3>
                          <div className="text-3xl font-bold text-blue-900 mb-4">
                            €{pakket.prijs}
                          </div>
                          <p className="text-gray-600 mb-4">{pakket.beschrijving}</p>
                          <ul className="space-y-2">
                            {pakket.voordelen.slice(0, 3).map((voordeel, idx) => (
                              <li key={idx} className="flex items-center text-sm text-gray-700">
                                <CheckCircle size={16} className="text-blue-900 mr-2 flex-shrink-0" />
                                {voordeel}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>

                    {selectedPackage && (
                      <div className="mb-8">
                        <h3 className="text-xl font-bold text-gray-900 mb-4">Selecteer Startdatum</h3>
                        <div className="flex justify-center">
                          <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            disabled={(date) => date < new Date()}
                            className="rounded-lg border border-gray-200"
                          />
                        </div>
                      </div>
                    )}
                  </>
                )}

                <div className="flex justify-between mt-8">
                  <button
                    onClick={() => {
                      setStep(1);
                      // Reset selections when going back
                      setSelectedRoom(null);
                      setSelectedPackage(null);
                      setDate(null);
                      setStartTime('');
                      setEndTime('');
                    }}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                  >
                    Terug
                  </button>
                  <button
                    onClick={() => setStep(3)}
                    disabled={
                      bookingType === 'vergaderruimte'
                        ? !selectedRoom || !date || !startTime || !endTime
                        : !selectedPackage || !date
                    }
                    className="px-6 py-3 bg-blue-900 text-white rounded-lg font-semibold hover:bg-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Volgende
                  </button>
                </div>
              </div>
            )}

            {/* Step 3: Contact Info */}
            {step === 3 && (
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Uw Gegevens</h2>
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Naam *
                      </label>
                      <input
                        type="text"
                        name="naam"
                        value={formData.naam}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                        placeholder="Uw naam"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Bedrijf
                      </label>
                      <input
                        type="text"
                        name="bedrijf"
                        value={formData.bedrijf}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                        placeholder="Uw bedrijf"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        E-mail *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                        placeholder="uw.email@bedrijf.be"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Telefoon *
                      </label>
                      <input
                        type="tel"
                        name="telefoon"
                        value={formData.telefoon}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                        placeholder="Uw telefoonnummer"
                      />
                    </div>
                  </div>

                  {bookingType === 'vergaderruimte' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Aantal Personen
                      </label>
                      <input
                        type="number"
                        name="aantalPersonen"
                        value={formData.aantalPersonen}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900"
                        placeholder="Aantal deelnemers"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Opmerkingen
                    </label>
                    <textarea
                      name="opmerkingen"
                      value={formData.opmerkingen}
                      onChange={handleInputChange}
                      rows={4}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-900 resize-none"
                      placeholder="Speciale wensen of vragen?"
                    ></textarea>
                  </div>
                </form>

                <div className="flex justify-between mt-8">
                  <button
                    onClick={() => setStep(2)}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-all"
                  >
                    Terug
                  </button>
                  <button
                    onClick={() => setStep(4)}
                    disabled={!formData.naam || !formData.email || !formData.telefoon}
                    className="px-6 py-3 bg-blue-900 text-white rounded-lg font-semibold hover:bg-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Naar Betaling
                  </button>
                </div>
              </div>
            )}

            {/* Step 4: Payment Selection */}
            {step === 4 && (
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h2 className="text-3xl font-bold text-gray-900 mb-8">Kies Uw Betaalmethode</h2>
                
                {/* Booking Summary */}
                <div className="bg-gray-50 rounded-xl p-6 mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Boeking Samenvatting</h3>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Type:</span>
                      <span className="font-medium text-gray-900">
                        {bookingType === 'vergaderruimte' ? 'Vergaderruimte' : 'Co-working'}
                      </span>
                    </div>
                    
                    {bookingType === 'vergaderruimte' ? (
                      <>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Ruimte:</span>
                          <span className="font-medium text-gray-900">{selectedRoom?.naam}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Datum:</span>
                          <span className="font-medium text-gray-900">
                            {date?.toLocaleDateString('nl-BE')}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Tijd:</span>
                          <span className="font-medium text-gray-900">
                            {startTime} - {endTime}
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Pakket:</span>
                          <span className="font-medium text-gray-900">{selectedPackage?.naam}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Startdatum:</span>
                          <span className="font-medium text-gray-900">
                            {date?.toLocaleDateString('nl-BE')}
                          </span>
                        </div>
                      </>
                    )}
                    
                    <div className="border-t border-gray-300 pt-3 mt-3">
                      <div className="flex justify-between text-xl">
                        <span className="font-bold text-gray-900">Totale Prijs:</span>
                        <span className="font-bold text-blue-900">€{calculatePrice()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Payment Methods */}
                <div className="mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Selecteer Betaalmethode</h3>
                  <p className="text-gray-600 mb-6">Alle betaalmethoden worden veilig verwerkt door Mollie</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {paymentMethods.length > 0 ? (
                      paymentMethods.map((method) => (
                        <label
                          key={method.id}
                          className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all ${
                            selectedPaymentMethod === method.id
                              ? 'border-blue-900 bg-blue-50'
                              : 'border-gray-200 hover:border-blue-300'
                          }`}
                        >
                          <input
                            type="radio"
                            name="payment_method"
                            value={method.id}
                            checked={selectedPaymentMethod === method.id}
                            onChange={(e) => setSelectedPaymentMethod(e.target.value)}
                            className="mr-4"
                          />
                          <div className="flex-1">
                            <div className="font-semibold text-gray-900">{method.description}</div>
                            {method.id === 'bancontact' && (
                              <div className="text-sm text-gray-600">Meest populair in België</div>
                            )}
                            {method.id === 'creditcard' && (
                              <div className="text-sm text-gray-600">Visa, Mastercard</div>
                            )}
                          </div>
                          <CreditCard size={24} className="text-blue-900" />
                        </label>
                      ))
                    ) : (
                      <div className="col-span-2 p-6 bg-yellow-50 border border-yellow-200 rounded-xl">
                        <p className="text-yellow-800">
                          ⚠️ Betaalmethoden worden geladen of Mollie is niet geconfigureerd.
                          Standaard methoden zijn beschikbaar.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Contact Info Summary */}
                <div className="bg-blue-50 rounded-xl p-6 mb-8">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Uw Gegevens</h3>
                  <div className="space-y-2">
                    <p><span className="font-medium">Naam:</span> {formData.naam}</p>
                    {formData.bedrijf && <p><span className="font-medium">Bedrijf:</span> {formData.bedrijf}</p>}
                    <p><span className="font-medium">E-mail:</span> {formData.email}</p>
                    <p><span className="font-medium">Telefoon:</span> {formData.telefoon}</p>
                  </div>
                </div>

                {/* Security Notice */}
                <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-6">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="text-green-600 flex-shrink-0 mt-0.5" size={20} />
                    <div>
                      <p className="text-sm font-medium text-green-900">Veilige Betaling</p>
                      <p className="text-sm text-green-700">
                        Uw betaling wordt veilig verwerkt door Mollie, een PCI DSS Level 1 gecertificeerde betalingsprovider.
                        Wij slaan geen creditcard gegevens op.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-between">
                  <button
                    onClick={() => setStep(3)}
                    disabled={isSubmitting}
                    className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-all disabled:opacity-50"
                  >
                    Terug
                  </button>
                  <button
                    onClick={handleSubmit}
                    disabled={isSubmitting || !selectedPaymentMethod}
                    className="px-8 py-3 bg-blue-900 text-white rounded-lg font-semibold hover:bg-blue-800 transition-all shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        <span>Verwerken...</span>
                      </>
                    ) : (
                      <>
                        <CreditCard size={20} />
                        <span>Betaal €{calculatePrice()}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Boeken;
