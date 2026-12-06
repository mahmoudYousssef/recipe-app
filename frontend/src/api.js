// Base URL of the backend API.
// Locally it defaults to http://localhost:5000 (see backend/.env.example).
// Set VITE_API_URL in a .env file to point at a deployed backend.
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
