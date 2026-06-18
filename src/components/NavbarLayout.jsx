import React, { useState, useEffect } from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import { FiUser } from 'react-icons/fi'; // Tambah import FiUser di sini

const NavbarLayout = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();

    const navQuotes = [
        "Consistent actions create consistent results.",
        "Suffer the pain of discipline or suffer the pain of regret.",
        "Grind in silence, let your progress make the noise.",
        "No citizen has the right to be an amateur in physical training.",
        "Energy flows where attention goes.",
        "What hurts today makes you stronger tomorrow.",
        "Mastery demands focus, discipline requires pain.",
        "Conquer from within."
    ];

    const [currentQuote, setCurrentQuote] = useState("");

    useEffect(() => {
        const randomQuote = navQuotes[Math.floor(Math.random() * navQuotes.length)];
        setCurrentQuote(randomQuote);
    }, [location.pathname]);

    return (
        <div style={{ backgroundColor: '#070b14', minHeight: '100vh', color: '#dae2fd' }}>

            {/* TOP NAVIGATION BAR */}
            <Navbar expand="lg" style={{ backgroundColor: '#0d1324', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', padding: '16px 0' }}>
                <Container style={{ maxWidth: '1100px' }}>

                    <Navbar.Brand
                        onClick={() => navigate('/dashboard')}
                        style={{ cursor: 'pointer', color: '#ffffff', fontWeight: '700', fontSize: '18px', letterSpacing: '-0.03em' }}
                    >
                        kinetic performance
                    </Navbar.Brand>

                    <Navbar.Toggle aria-controls="kinetic-navbar-nav" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

                    <Navbar.Collapse id="kinetic-navbar-nav">
                        {/* NAV LINKS */}
                        <Nav className="me-auto ms-lg-5 gap-3 mt-2 mt-lg-0">
                            {[
                                { name: 'Dashboard', path: '/dashboard' },
                                { name: 'Workouts', path: '/routines' },
                                { name: 'Exercises', path: '/exercises' }
                            ].map((item) => {
                                const isActive = location.pathname === item.path || (item.path === '/routines' && location.pathname === '/active');
                                return (
                                    <Nav.Link
                                        key={item.path}
                                        onClick={() => navigate(item.path)}
                                        style={{
                                            color: isActive ? '#ffffff' : '#64748b',
                                            fontWeight: isActive ? '600' : '500',
                                            fontSize: '14px',
                                            transition: 'color 0.15s ease',
                                            padding: '4px 8px'
                                        }}
                                        onMouseEnter={(e) => { if (!isActive) e.target.style.color = '#94a3b8'; }}
                                        onMouseLeave={(e) => { if (!isActive) e.target.style.color = '#64748b'; }}
                                    >
                                        {item.name}
                                    </Nav.Link>
                                );
                            })}
                        </Nav>

                        {/* RIGHT CONTENT */}
                        <Nav className="ms-auto d-none d-lg-flex align-items-center gap-3">
                            <div
                                style={{
                                    fontFamily: "'JetBrains Mono', monospace",
                                    fontSize: '11px',
                                    color: '#ffffff',
                                    maxWidth: '340px',
                                    textAlign: 'right',
                                    lineHeight: '1.4',
                                    letterSpacing: '-0.01em',
                                    fontWeight: '500'
                                }}
                            >
                                "{currentQuote}"
                            </div>

                            <div style={{ height: '16px', width: '1px', backgroundColor: 'rgba(255, 255, 255, 0.08)' }}></div>

                            {/* SHORTCUT LINGKARAN PROFILE */}
                            <div
                                onClick={() => navigate('/profile')}
                                style={{
                                    width: '28px',
                                    height: '28px',
                                    borderRadius: '50%',
                                    backgroundColor: '#1e293b',
                                    color: '#94a3b8',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    cursor: 'pointer',
                                    border: '1px solid rgba(255, 255, 255, 0.1)',
                                    transition: 'all 0.2s ease'
                                }}
                                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#ffffff'; e.currentTarget.style.color = '#ffffff'; }}
                                onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)'; e.currentTarget.style.color = '#94a3b8'; }}
                            >
                                {/* FIX PERUBAHAN: String teks "R" lama diganti menggunakan ikon kepala orang FiUser */}
                                <FiUser size={14} style={{ color: 'currentColor' }} />
                            </div>
                        </Nav>
                    </Navbar.Collapse>

                </Container>
            </Navbar>

            {/* MAIN CONTENT WRAPPER */}
            <div>
                {children}
            </div>
        </div>
    );
};

export default NavbarLayout;