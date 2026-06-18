import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Spinner, Button, Badge } from 'react-bootstrap';
import NavbarLayout from '../components/NavbarLayout';
import { FiArrowLeft, FiPlus, FiInfo, FiYoutube, FiCheckCircle } from 'react-icons/fi';
import API from '../services/api';

const ExerciseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [exercise, setExercise] = useState(null);
    const [loading, setLoading] = useState(true);
    const [addedAlert, setAddedAlert] = useState(false);

    // === AMBIL DETAIL DATA LANGSUNG BY ID ===
    useEffect(() => {
        const fetchDetail = async () => {
            try {
                setLoading(true);
                // Langsung tembak endpoint spesifik ID yang sudah ter-populate dari backend
                const res = await API.get(`/exercises/${id}`);
                setExercise(res.data?.detail || res.data || null);
            } catch (error) {
                console.error("Gagal mengambil detail gerakan latihan:", error);
            } finally {
                setLoading(false);
            }
        };

        if (id) fetchDetail();
    }, [id]);

    // === UTILITY: EKSTRAKSI ID YOUTUBE UNTUK EMBED IFRAME ===
    const getYoutubeEmbedUrl = (url) => {
        if (!url) return null;
        // Regex pintar untuk menangkap 11 karakter ID video YouTube dari berbagai format link
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);

        if (match && match[2].length === 11) {
            // Ditambahkan parameter autoplay=1 dan mute=1 agar langsung play otomatis dengan aman di browser
            return `https://www.youtube.com/embed/${match[2]}?autoplay=1&mute=1&modestbranding=1&rel=0`;
        }
        return null;
    };

    // === EXTRACT METADATA TEXT ===
    const getMuscleNames = (ex) => {
        if (!ex || !ex.muscles || ex.muscles.length === 0) return 'Full Body';
        return ex.muscles.map(m => m.muscleId?.name || 'Strength').join(', ');
    };

    const getEquipmentName = (ex) => {
        if (!ex || !ex.equipment) return 'Barbell';
        return typeof ex.equipment === 'object' ? ex.equipment.name : 'Barbell';
    };

    const handleAddToRoutine = () => {
        setAddedAlert(true);
        setTimeout(() => setAddedAlert(false), 3000);
    };

    const embedUrl = exercise ? getYoutubeEmbedUrl(exercise.videoUrl) : null;

    return (
        <NavbarLayout>
            <div style={{ backgroundColor: '#070b14', minHeight: '100vh', paddingTop: '40px', paddingBottom: '80px' }}>
                <Container style={{ maxWidth: '1050px' }}>
                    <style>
                        {`
                        .btn-back-library {
                            background: transparent;
                            border: none;
                            color: #64748b;
                            display: flex;
                            align-items: center;
                            gap: 8px;
                            padding: 0;
                            margin-bottom: 32px;
                            font-size: 14.5px;
                            font-weight: 600;
                            transition: color 0.15s ease;
                        }
                        .btn-back-library:hover {
                            color: #ffffff;
                        }
                        .detail-panel-card {
                            background-color: #0e1424;
                            border: 1px solid rgba(255, 255, 255, 0.04);
                            border-radius: 12px;
                            padding: 32px;
                            height: 100%;
                        }
                        /* Responsive 16:9 Video Container Aspect Ratio */
                        .video-responsive-wrapper {
                            position: relative;
                            width: 100%;
                            padding-top: 56.25%; /* 16:9 Aspect Ratio */
                            background-color: #000000;
                            border-radius: 12px;
                            border: 1px solid rgba(255, 255, 255, 0.04);
                            overflow: hidden;
                        }
                        .video-responsive-wrapper iframe {
                            position: absolute;
                            top: 0;
                            left: 0;
                            width: 100%;
                            height: 100%;
                            border: none;
                        }
                        .video-placeholder-frame {
                            position: absolute;
                            top: 0;
                            left: 0;
                            width: 100%;
                            height: 100%;
                            display: flex;
                            flex-direction: column;
                            justify-content: center;
                            align-items: center;
                            color: #475569;
                        }
                        `}
                    </style>

                    {/* BACK CONTROL */}
                    <button className="btn-back-library" onClick={() => navigate('/exercises')}>
                        <FiArrowLeft size={16} /> Back to Library
                    </button>

                    {loading ? (
                        <div className="text-center py-5">
                            <Spinner animation="border" size="sm" style={{ color: '#ffffff' }} />
                            <p className="mt-3" style={{ color: '#64748b', fontSize: '13px', fontFamily: "'JetBrains Mono', monospace" }}>loading movement master info...</p>
                        </div>
                    ) : !exercise ? (
                            <div className="text-center py-5" style={{ color: '#64748b' }}>
                                <h4 className="fw-bold text-white mb-2">Exercise Not Found</h4>
                                <p className="font-monospace" style={{ fontSize: '13px' }}>ID: {id} does not exist in public collection.</p>
                            </div>
                        ) : (
                            <>
                                    {/* TOP HEADER INFO BLOCK */}
                                    <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-start mb-5 gap-4">
                                        <div>
                                            <h1 className="fw-bold mb-3" style={{ color: '#ffffff', fontSize: '36px', letterSpacing: '-0.03em' }}>
                                                {exercise.name}
                                            </h1>
                                            <div className="d-flex flex-wrap gap-2">
                                                <Badge style={{ backgroundColor: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', color: '#94a3b8', padding: '6px 12px', fontSize: '11.5px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                                                    {getEquipmentName(exercise)}
                                                </Badge>
                                                <Badge style={{ backgroundColor: 'rgba(78, 222, 163, 0.05)', border: '1px solid rgba(78, 222, 163, 0.1)', color: '#4edea3', padding: '6px 12px', fontSize: '11.5px', fontWeight: '600', textTransform: 'capitalize' }}>
                                                    {getMuscleNames(exercise)}
                                                </Badge>
                                            </div>
                                        </div>

                                        <div className="d-flex flex-column align-items-md-end gap-2">
                                            <Button
                                                onClick={handleAddToRoutine}
                                                style={{ backgroundColor: '#ffffff', color: '#070b14', border: 'none', padding: '12px 24px', fontWeight: '600', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14.5px', transition: 'opacity 0.15s' }}
                                                onMouseEnter={(e) => e.target.style.opacity = '0.9'}
                                                onMouseLeave={(e) => e.target.style.opacity = '1'}
                                            >
                                                <FiPlus size={18} /> Add to Routine
                                            </Button>
                                            {addedAlert && (
                                                <span style={{ color: '#4edea3', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                                                    <FiCheckCircle size={13} /> Added successfully!
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    {/* MAIN VISUAL & INFORMATION GRID */}
                                    <Row className="g-4">
                                        {/* LEFT COLUMN: LIVE STREAMING EMBED PLAYER */}
                                        <Col lg={7} md={12}>
                                            <div className="video-responsive-wrapper">
                                                {embedUrl ? (
                                                    <iframe
                                                        src={embedUrl}
                                                        title={`Tutorial ${exercise.name}`}
                                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                                        allowFullScreen
                                                    ></iframe>
                                                ) : (
                                                    <div className="video-placeholder-frame">
                                                        <FiYoutube size={48} style={{ color: '#1e293b', marginBottom: '12px' }} />
                                                        <span style={{ fontSize: '13.5px', fontWeight: '500', color: '#475569' }}>Visual guide coming soon</span>
                                                    </div>
                                                )}
                                            </div>
                                        </Col>

                                        {/* RIGHT COLUMN: PERFORMANCE METHOD INSTRUCTIONS */}
                                        <Col lg={5} md={12}>
                                            <div className="detail-panel-card">
                                                <h4 className="fw-bold mb-4" style={{ color: '#ffffff', fontSize: '18px', display: 'flex', alignItems: 'center', gap: '8px', letterSpacing: '-0.01em' }}>
                                                    <FiInfo style={{ color: '#4edea3' }} size={18} /> Execution Guide
                                                </h4>

                                                {exercise.instructions ? (
                                                    <p style={{ color: '#94a3b8', fontSize: '14.5px', lineHeight: '1.7', whiteSpace: 'pre-wrap', margin: 0 }}>
                                                        {exercise.instructions}
                                                    </p>
                                                ) : (
                                            <p style={{ color: '#475569', fontStyle: 'italic', fontSize: '13.5px', margin: 0 }}>
                                                No specific execution directions available for this template. Focus on maintaining a controlled tempo, eccentric contraction, and pristine mechanical posture.
                                            </p>
                                        )}
                                    </div>
                                </Col>
                            </Row>
                        </>
                    )}
                </Container>
            </div>
        </NavbarLayout>
    );
};

export default ExerciseDetail;