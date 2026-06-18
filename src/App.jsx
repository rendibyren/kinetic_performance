import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';

// Import semua halaman
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Routines from './pages/Routines';
import ActiveWorkout from './pages/ActiveWorkout';
import Exercises from './pages/Exercises';
import ExerciseDetail from './pages/ExerciseDetail'; // <-- 1. IMPORT HALAMAN DETAIL DI SINI
import Profile from './pages/Profile';

// Komponen Satpam (Proteksi Halaman)
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return null; // Tunggu loading selesai sebelum menendang user

  return user ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Rute Bebas (Publik) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Rute Terkunci (Wajib Login) */}
        <Route path="/dashboard" element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        } />

        {/* Rute Daftar Program / Templat Latihan */}
        <Route path="/routines" element={
          <ProtectedRoute>
            <Routines />
          </ProtectedRoute>
        } />

        {/* Rute Sesi Latihan Aktif (Timer berjalan) */}
        <Route path="/active" element={
          <ProtectedRoute>
            <ActiveWorkout />
          </ProtectedRoute>
        } />

        {/* Rute Pustaka Gerakan (Exercise Library) */}
        <Route path="/exercises" element={
          <ProtectedRoute>
            <Exercises />
          </ProtectedRoute>
        } />

        {/* Rute Detail Latihan Spesifik */}
        <Route path="/exercises/:id" element={
          <ProtectedRoute>
            <ExerciseDetail /> {/* <-- 2. PASANG ROUTE DETAIL DI SINI */}
          </ProtectedRoute>
        } />

        {/* Rute Profil Atlet */}
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />

        {/* Rute Sementara untuk Menu Lain (Belum dibuat) */}
        <Route path="/statistics" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

        {/* Lempar ke Login jika mengetik URL ngawur */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;