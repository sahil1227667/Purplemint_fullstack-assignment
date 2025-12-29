import axios from 'axios';

// Automatically picks the right URL
// If you are running locally, it uses localhost.
// If on Vercel, it uses your Render URL.
const API_URL = window.location.hostname === 'localhost' 
  ? 'http://localhost:5000' 
  : 'https://backend-api-sahil.onrender.com'; // <--- VERIFY THIS IS YOUR RENDER LINK

const api = axios.create({
  baseURL: API_URL,
});

export default api;