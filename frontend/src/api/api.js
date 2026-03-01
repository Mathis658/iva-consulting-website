import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API_BASE_URL = `${BACKEND_URL}/api`;

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000,
});

// Room APIs
export const getRooms = async () => {
  const response = await api.get('/rooms');
  return response.data;
};

export const getRoom = async (roomId) => {
  const response = await api.get(`/rooms/${roomId}`);
  return response.data;
};

// Package APIs
export const getPackages = async () => {
  const response = await api.get('/packages');
  return response.data;
};

// Booking APIs
export const createBooking = async (bookingData) => {
  const response = await api.post('/bookings', bookingData);
  return response.data;
};

export const getBookings = async (filters = {}) => {
  const response = await api.get('/bookings', { params: filters });
  return response.data;
};

export const getBooking = async (bookingId) => {
  const response = await api.get(`/bookings/${bookingId}`);
  return response.data;
};

export const getRoomAvailability = async (roomId, date) => {
  const response = await api.get(`/bookings/availability/${roomId}`, {
    params: { date }
  });
  return response.data;
};

// Contact APIs
export const submitContactForm = async (formData) => {
  const response = await api.post('/contact', formData);
  return response.data;
};

export default api;
