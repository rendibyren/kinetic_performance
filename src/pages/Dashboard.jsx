import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import NavbarLayout from '../components/NavbarLayout';
import { FiPlay, FiZap, FiYoutube } from 'react-icons/fi';

// === IMPORT FOTO ASLI DARI FOLDER ASSETS ===
import samImg from '../assets/sam.jpg';
import cbumImg from '../assets/cbum.jpg';
import jeffImg from '../assets/jeff.jpg';
import noelImg from '../assets/noel.jpg';

const Dashboard = () => {
    const navigate = useNavigate();

    // === STATE DAN ARRAY UNTUK SLIDESHOW BG HERO BANNER ===
    const [heroIndex, setHeroIndex] = useState(0);
    const heroImages = [
        'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?q=80&w=1200', // Foto 1 (Awal)
        'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=1200', // Foto 2
        'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200', // Foto 3
        'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1200'  // Foto 4
    ];

    // Efek untuk memutar gambar setiap 5 detik secara otomatis
    useEffect(() => {
        const interval = setInterval(() => {
            setHeroIndex((prevIndex) => (prevIndex + 1) % heroImages.length);
        }, 5000); // 5000ms = 5 detik

        return () => clearInterval(interval); // Bersihkan interval saat komponen mati
    }, []);

    // 1. Kumpulan kutipan motivasi dari legenda gym
    const quotes = [
        {
            quote: "The last three or four reps is what makes the muscle grow. This area of pain divides a champion from someone who is not.",
            author: "Arnold Schwarzenegger",
            bg: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800"
        },
        {
            quote: "Everybody wants to be a bodybuilder, but nobody wants to lift no heavy-ass weights.",
            author: "Ronnie Coleman",
            bg: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800"
        },
        {
            quote: "To be successful, you must dedicate yourself to your kingdom. Compete against yourself, not others.",
            author: "Chris Bumstead (CBum)",
            bg: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800"
        },
        {
            quote: "Don't stop when you're tired. Stop when you're done. You are in danger of living a life so comfortable and soft.",
            author: "David Goggins",
            bg: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800"
        }
    ];

    // 2. DATA INFLUENCER DENGAN SOURCE GAMBAR ASSETS LOKAL
    const influencers = [
        {
            name: "Sam Sulek",
            tag: "Daily Bulk Logs & Real Talk",
            url: "https://www.youtube.com/@samsulek",
            bg: samImg
        },
        {
            name: "Chris Bumstead",
            tag: "Mr. Olympia Training & Lifestyle",
            url: "https://www.youtube.com/@ChrisBumstead",
            bg: cbumImg
        },
        {
            name: "Jeff Nippard",
            tag: "Science-Based Hypertrophy",
            url: "https://www.youtube.com/@JeffNippard",
            bg: jeffImg
        },
        {
            name: "Noel Deyzel",
            tag: "Motivation & Gym Positivity",
            url: "https://www.youtube.com/@NoelDeyzel",
            bg: noelImg
        }
    ];

    return (
        <NavbarLayout>
            <style>
                {`
                /* HERO BANNER - DIBUAT DINAMIS VIA INLINE STYLE JSX */
                .strong-hero {
                    position: relative;
                    width: 100%;
                    height: 520px;
                    border-radius: 16px;
                    overflow: hidden;
                    background-size: cover;
                    background-position: center 30%;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    align-items: center;
                    text-align: center;
                    padding: 40px;
                    margin-bottom: 48px;
                    border: 1px solid #1f2937;
                    transition: background-image 0.8s ease-in-out; /* Animasi transisi smooth */
                }
                .strong-title {
                    font-size: 72px;
                    font-weight: 900;
                    letter-spacing: -0.03em;
                    line-height: 1.1;
                    color: #ffffff;
                    margin-bottom: 16px;
                }
                .strong-subtext {
                    color: #c2c6d6;
                    font-size: 18px;
                    max-width: 600px;
                    line-height: 1.6;
                    margin-bottom: 32px;
                }
                .btn-grind {
                    background-color: #4edea3 !important;
                    color: #00311f !important;
                    border: none;
                    border-radius: 8px;
                    font-weight: 800;
                    padding: 14px 36px;
                    font-size: 16px;
                    display: inline-flex;
                    align-items: center;
                    gap: 10px;
                    transition: all 0.2s ease;
                    box-shadow: 0 4px 20px rgba(78, 222, 163, 0.3);
                }
                .btn-grind:hover {
                    transform: translateY(-2px);
                    box-shadow: 0 6px 24px rgba(78, 222, 163, 0.5);
                }

                /* CARD MOTIVASI INFLUENCER GYM */
                .quote-card {
                    position: relative;
                    border-radius: 12px;
                    overflow: hidden;
                    height: 280px;
                    display: flex;
                    flex-direction: column;
                    justify-content: flex-end;
                    padding: 24px;
                    border: 1px solid #2d3449;
                    transition: all 0.3s ease;
                }
                .quote-card:hover {
                    transform: translateY(-4px);
                    border-color: #4d8eff;
                }
                .quote-overlay {
                    position: absolute;
                    top: 0; left: 0; width: 100%; height: 100%;
                    background: linear-gradient(rgba(23, 31, 51, 0.2), rgba(10, 15, 26, 0.95));
                    z-index: 1;
                }
                .quote-content {
                    position: relative;
                    z-index: 2;
                }
                .quote-text {
                    color: #dae2fd;
                    font-size: 14.5px;
                    font-style: italic;
                    line-height: 1.5;
                    margin-bottom: 12px;
                    font-weight: 500;
                }
                .quote-author {
                    color: #4d8eff;
                    font-weight: 700;
                    font-size: 12px;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    display: flex;
                    align-items: center;
                    gap: 6px;
                }

                /* STYLE INFLUENCER PORTAL CARDS WITH DARK GRADIENT OVERLAY */
                .influencer-card {
                    position: relative;
                    border-radius: 12px;
                    overflow: hidden;
                    height: 180px; 
                    display: flex;
                    flex-direction: column;
                    justify-content: flex-end;
                    padding: 20px;
                    border: 1px solid #2d3449;
                    cursor: pointer;
                    transition: all 0.2s ease-in-out;
                }
                .influencer-card:hover {
                    transform: translateY(-4px);
                    border-color: #ff4444;
                }
                .influencer-overlay {
                    position: absolute;
                    top: 0; left: 0; width: 100%; height: 100%;
                    background: linear-gradient(rgba(10, 15, 26, 0.2), rgba(10, 15, 26, 0.85));
                    z-index: 1;
                }
                .influencer-content {
                    position: relative;
                    z-index: 2;
                }
                .influencer-name {
                    color: #ffffff;
                    font-weight: 800;
                    font-size: 20px;
                    margin-bottom: 2px;
                    text-shadow: 0 2px 4px rgba(0,0,0,0.6);
                }
                .influencer-tag {
                    color: #c2c6d6;
                    font-size: 13px;
                    margin-bottom: 12px;
                    text-shadow: 0 1px 3px rgba(0,0,0,0.5);
                }
                .youtube-badge {
                    background-color: rgba(255, 68, 68, 0.2);
                    color: #ff4444;
                    font-size: 11px;
                    font-weight: 700;
                    padding: 6px 12px;
                    border-radius: 6px;
                    border: 1px solid rgba(255, 68, 68, 0.3);
                    display: inline-flex;
                    align-items: center;
                    gap: 6px;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    transition: 0.2s;
                }
                .influencer-card:hover .youtube-badge {
                    background-color: #ff4444;
                    color: #ffffff;
                }
                `}
            </style>

            <Container style={{ maxWidth: '1100px', marginTop: '32px', paddingBottom: '40px' }}>

                {/* 1. HERO BANNER WITH DYNAMIC BACKGROUND IMAGE SLIDESHOW */}
                <div
                    className="strong-hero"
                    style={{
                        backgroundImage: `linear-gradient(rgba(10, 15, 26, 0.4), rgba(10, 15, 26, 0.9)), url('${heroImages[heroIndex]}')`
                    }}
                >
                    <h1 className="strong-title">Think less.<br />Lift more.</h1>
                    <p className="strong-subtext">
                        Kinetic Performance eliminates excuses. Track your sets, push your progressive overload, and build your kingdom today.
                    </p>
                    <Button className="btn-grind" onClick={() => navigate('/routines')}>
                        <FiPlay size={18} fill="currentColor" /> START YOUR GRIND
                    </Button>
                </div>

                {/* 2. SECTION: HALL OF LEGENDS QUOTES */}
                <div className="mb-4">
                    <h4 className="fw-bold" style={{ color: '#dae2fd', letterSpacing: '-0.01em' }}>Hall of Legends Motivation</h4>
                    <p className="text-muted small m-0">Kutipan mentalitas baja dari para master industri kebugaran.</p>
                </div>

                <Row className="g-4 mb-5">
                    {quotes.map((item, index) => (
                        <Col md={6} key={index}>
                            <div
                                className="quote-card"
                                style={{
                                    backgroundImage: `url('${item.bg}')`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center'
                                }}
                            >
                                <div className="quote-overlay"></div>
                                <div className="quote-content">
                                    <p className="quote-text">"{item.quote}"</p>
                                    <div className="quote-author">
                                        <FiZap size={14} fill="currentColor" /> {item.author}
                                    </div>
                                </div>
                            </div>
                        </Col>
                    ))}
                </Row>

                {/* 3. SECTION: FITNESS INFLUENCER CHANNELS */}
                <div className="mb-4 pt-2">
                    <h4 className="fw-bold" style={{ color: '#dae2fd', letterSpacing: '-0.01em' }}>Elite Training Channels</h4>
                    <p className="text-muted small m-0">Klik kartu untuk menjelajahi strategi latihan langsung di YouTube mereka.</p>
                </div>

                <Row className="g-4">
                    {influencers.map((channel, index) => (
                        <Col sm={6} md={3} key={index}>
                            <div
                                className="influencer-card"
                                onClick={() => window.open(channel.url, '_blank', 'noopener,noreferrer')}
                                style={{
                                    backgroundImage: `url('${channel.bg}')`,
                                    backgroundSize: 'cover',
                                    backgroundPosition: 'center top'
                                }}
                            >
                                <div className="influencer-overlay"></div>
                                <div className="influencer-content">
                                    <div className="influencer-name">{channel.name}</div>
                                    <div className="influencer-tag">{channel.tag}</div>
                                    <div className="youtube-badge">
                                        <FiYoutube size={14} /> Watch Channel
                                    </div>
                                </div>
                            </div>
                        </Col>
                    ))}
                </Row>

                {/* 4. FOOTER COMPONENT */}
                <hr style={{ borderColor: '#2d3449', marginTop: '64px', marginBottom: '24px' }} />
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-center" style={{ color: '#8c909f', fontSize: '14px' }}>
                    <div className="mb-2 mb-md-0">
                        © 2026 <span className="fw-bold" style={{ color: '#dae2fd' }}>Kinetic Performance</span>. All rights reserved.
                    </div>
                    <div style={{ fontSize: '13px' }}>
                        Designed & Engineered by <span style={{ color: '#4d8eff', fontWeight: '600' }}>Rendi Hidayah</span>
                    </div>
                </div>

            </Container>
        </NavbarLayout>
    );
};

export default Dashboard;