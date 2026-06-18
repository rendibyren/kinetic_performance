import axios from 'axios';

const API = axios.create({
    baseURL: 'https://exercises-api-green.vercel.app/api', // <-- URL Produksi Vercel Kamu
    headers: {
        'Content-Type': 'application/json',
    },
});

// Middleware otomatis untuk menyisipkan Bearer Token JWT dari LocalStorage di setiap request
API.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default API;