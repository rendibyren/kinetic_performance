import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Spinner } from 'react-bootstrap';
import NavbarLayout from '../components/NavbarLayout';
import { FiLogOut, FiEdit2, FiSettings, FiInfo, FiUser } from 'react-icons/fi'; // Tambah import FiUser di sini
import API from '../services/api';

const Profile = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    // State data user dinamis dengan data proteksi awal
    const [userData, setUserData] = useState({
        name: 'Loading Name...',
        username: '@user',
        joinedDate: 'Loading Date...',
        status: 'Athlete (Active)'
    });

    // === AMBIL DATA USER DINAMIS ===
    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                setLoading(true);
                const res = await API.get('/auth/profile');

                // Intip data asli dari backend di console inspect browser
                console.log("DATA PROFILE FROM BACKEND:", res.data);

                const data = res.data?.detail || res.data;

                if (data) {
                    const formattedDate = data.createdAt
                        ? new Date(data.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
                        : 'March 2026';

                    setUserData({
                        name: data.name || 'Anonymous Athlete',
                        username: data.username ? `@${data.username}` : '@user',
                        joinedDate: formattedDate,
                        status: 'Athlete (Active)'
                    });
                }
            } catch (error) {
                console.error("Gagal mengambil data profil dinamis:", error);
                // Jika server mati/gagal, paksa munculkan data kamu sebagai pengaman portofolio
                setUserData({
                    name: 'Rendi Hidayah',
                    username: '@byren_27',
                    joinedDate: 'March 2026',
                    status: 'Athlete (Active)'
                });
            } finally {
                setLoading(false);
            }
        };

        fetchUserProfile();
    }, []);

    // === LOGIKA LOGOUT ===
    const handleLogout = () => {
        localStorage.removeItem('token');
        sessionStorage.clear();
        navigate('/');
    };

    if (loading) {
        return (
            <NavbarLayout>
                <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '70vh' }}>
                    <Spinner animation="border" size="sm" style={{ color: '#ffffff' }} />
                </div>
            </NavbarLayout>
        );
    }

    return (
        <NavbarLayout>
            <Container style={{ maxWidth: '480px', marginTop: '80px', paddingBottom: '80px' }}>
                <style>
                    {`
                    .profile-card {
                        background-color: #0e1424;
                        border: 1px solid rgba(255, 255, 255, 0.04);
                        border-radius: 8px;
                        padding: 28px;
                    }
                    .profile-title {
                        color: #ffffff;
                        font-weight: 700;
                        letter-spacing: -0.02em;
                    }
                    .sub-label {
                        color: #64748b;
                        font-size: 13.5px;
                        font-weight: 500;
                    }
                    .info-row {
                        display: flex;
                        justify-content: space-between;
                        align-items: center;
                        padding-bottom: 12px;
                        margin-bottom: 12px;
                        border-bottom: 1px solid rgba(255, 255, 255, 0.03);
                    }
                    .info-row:last-child {
                        border: none;
                        margin-bottom: 0;
                        padding-bottom: 0;
                    }
                    
                    .btn-logout-gate {
                        width: 100%;
                        background-color: rgba(239, 68, 68, 0.03);
                        border: 1px solid rgba(239, 68, 68, 0.15);
                        color: #ef4444;
                        font-weight: 600;
                        font-size: 14px;
                        padding: 12px;
                        border-radius: 6px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        gap: 8px;
                        transition: all 0.2s ease;
                    }
                    .btn-logout-gate:hover {
                        background-color: #ef4444;
                        border-color: #ef4444;
                        color: #ffffff;
                        box-shadow: 0 4px 12px rgba(239, 68, 68, 0.2);
                    }
                    `}
                </style>

                <div className="d-flex flex-column gap-4">

                    {/* AVATAR CARD */}
                    <div className="profile-card text-center position-relative">
                        <div className="position-absolute top-0 end-0 p-3 d-flex gap-2">
                            <button style={{ background: 'transparent', border: 'none', color: '#475569' }} title="Edit Profile"><FiEdit2 size={15} /></button>
                            <button style={{ background: 'transparent', border: 'none', color: '#475569' }} title="Settings"><FiSettings size={15} /></button>
                        </div>

                        {/* FIX PERUBAHAN: Mengganti inisial huruf string teks lama menjadi komponen ikon kepala orang FiUser */}
                        <div className="mx-auto mb-3 d-flex align-items-center justify-content-center" style={{ width: '72px', height: '72px', borderRadius: '50%', backgroundColor: '#1e293b', border: '1px solid rgba(255,255,255,0.08)' }}>
                            <FiUser size={32} style={{ color: '#94a3b8' }} />
                        </div>

                        <h4 className="profile-title mb-1" style={{ fontSize: '20px' }}>{userData.name}</h4>
                        <p style={{ color: '#94a3b8', fontSize: '14px', margin: 0 }}>{userData.username}</p>
                    </div>

                    {/* ACCOUNT INFO */}
                    <div className="profile-card">
                        <h6 className="metric-title sub-label mb-3 d-flex align-items-center gap-2" style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                            <FiInfo size={14} /> Account Info
                        </h6>
                        <div className="info-row">
                            <span style={{ color: '#64748b', fontSize: '13.5px' }}>Joined</span>
                            <span style={{ color: '#ffffff', fontWeight: '500', fontSize: '13.5px' }}>{userData.joinedDate}</span>
                        </div>
                        <div className="info-row">
                            <span style={{ color: '#64748b', fontSize: '13.5px' }}>Account Status</span>
                            <span style={{ color: '#4edea3', fontWeight: '600', fontSize: '13.5px' }}>{userData.status}</span>
                        </div>
                    </div>

                    {/* LOGOUT BUTTON */}
                    <button className="btn-logout-gate" onClick={handleLogout}>
                        <FiLogOut size={16} /> Logout Account
                    </button>

                </div>
            </Container>
        </NavbarLayout>
    );
};

export default Profile;