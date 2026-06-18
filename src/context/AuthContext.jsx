import React, { createContext, useState, useEffect } from 'react';
import API from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Cek apakah ada token yang tersimpan di lokal komputer saat aplikasi pertama kali dibuka
        const token = localStorage.getItem('token');
        if (token) {
            // Opsional: Kamu bisa tembak endpoint /api/auth/me di sini untuk validasi token ke backend
            setUser({ loggedIn: true });
        }
        setLoading(false);
    }, []);

    // Fungsi untuk menangani login sukses
    const login = (token) => {
        localStorage.setItem('token', token);
        setUser({ loggedIn: true });
    };

    // Fungsi untuk logout
    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};