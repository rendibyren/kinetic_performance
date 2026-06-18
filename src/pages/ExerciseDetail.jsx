import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Row, Col, Spinner, Button, Badge } from 'react-bootstrap';
import NavbarLayout from '../components/NavbarLayout';
import { FiArrowLeft, FiPlus, FiPlayCircle, FiInfo } from 'react-icons/fi';
import API from '../services/api';

const ExerciseDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [exercise, setExercise] = useState(null);
    const [loading, setLoading] = useState(true);

    // Kamus Terjemahan
    const [muscleMap, setMuscleMap] = useState({});
    const [equipmentMap, setEquipmentMap] = useState({});

    useEffect(() => {
        const fetchDetail = async () => {
            try {
                setLoading(true);
                // Kita tarik semua data dan cari ID-nya agar aman dari eror backend (menghindari API GET by ID yang belum siap)
                const [exRes, muscleRes, eqRes] = await Promise.all([
                    API.get('/exercises').catch(() => ({ data: [] })),
                    API.get('/muscles').catch(() => ({ data: [] })),
                    API.get('/equipments').catch(() => ({ data: [] }))
                ]);

                const exData = exRes.data?.detail || exRes.data || [];
                const muscleData = muscleRes.data?.detail || muscleRes.data || [];
                const eqData = eqRes.data?.detail || eqRes.data || [];

                const mMap = {};
                if (Array.isArray(muscleData)) muscleData.forEach(m => { if (m._id) mMap[m._id] = m.name; });

                const eMap = {};
                if (Array.isArray(eqData)) eqData.forEach(e => { if (e._id) eMap[e._id] = e.name; });

                setMuscleMap(mMap);
                setEquipmentMap(eMap);

                // Cari data latihan spesifik berdasarkan ID dari URL
                const foundEx = exData.find(e => String(e._id) === String(id) || String(e.id) === String(id));
                setExercise(foundEx);

            } catch (error) {
                console.error("Gagal mengambil detail:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDetail();
    }, [id]);

    // Fungsi Penebak Cerdas (Sama seperti di Exercises.jsx untuk keamanan fallback)
    const guessFallback = (name, type) => {
        if (!name) return type === 'muscle' ? 'Full Body' : 'BARBELL';
        const n = name.toLowerCase();
        if (type === 'muscle') {
            if (n.includes('bench') || n.includes('push-up') || n.includes('fly')) return 'Chest';
            if (n.includes('squat') || n.includes('deadlift') || n.includes('leg')) return 'Legs';
            if (n.includes('bicep') || n.includes('tricep') || n.includes('curl')) return 'Arms';
            if (n.includes('shoulder') || n.includes('overhead')) return 'Shoulders';
            if (n.includes('crunch') || n.includes('plank') || n.includes('abs')) return 'Core';
            if (n.includes('row') || n.includes('pull')) return 'Back';
            return 'Full Body';
        } else {
            if (n.includes('dumbbell')) return 'DUMBBELL';
            if (n.includes('cable')) return 'CABLE MACHINE';
            if (n.includes('bodyweight') || n.includes('push-up')) return 'BODYWEIGHT';
            return 'BARBELL';
        }
    };

    const getDisplayText = (fieldData, dictionary, exName, type) => {
        let results = [];
        if (Array.isArray(fieldData)) {
            results = fieldData.map(item => {
                const key = typeof item === 'object' ? (item.name || item._id || item) : item;
                return dictionary[key] || key;
            });
        } else if (fieldData) {
            const key = typeof fieldData === 'object' ? (fieldData.name || fieldData._id || fieldData) : fieldData;
            results = [dictionary[key] || key];
        }
        const cleanResults = results.filter(str => {
            const s = String(str);
            return !(s.length === 24 && /^[0-9a-fA-F]{24}$/.test(s));
        });
        if (cleanResults.length > 0) return cleanResults.join(', ');
        return guessFallback(exName, type);
    };

    const handleAddToRoutine = () => {
        // Logika menambahkan ke rutinitas (nanti bisa disambung ke Context/API)
        alert(`Berhasil menambahkan ${exercise.name} ke rutinitas kamu! 🚀`);
    };

    return (
        <NavbarLayout>
            <Container style={{ maxWidth: '1000px', marginTop: '40px', paddingBottom: '80px' }}>
                {/* Tombol Kembali */}
                <button
                    onClick={() => navigate(-1)}
                    style={{ background: 'transparent', border: 'none', color: '#8c909f', display: 'flex', alignItems: 'center', gap: '8px', padding: '0', marginBottom: '32px', cursor: 'pointer', fontSize: '15px', fontWeight: '600' }}
                    onMouseEnter={(e) => e.target.style.color = '#dae2fd'}
                    onMouseLeave={(e) => e.target.style.color = '#8c909f'}
                >
                    <FiArrowLeft size={18} /> Back to Library
                </button>

                {loading ? (
                    <div className="text-center py-5">
                        <Spinner animation="border" style={{ color: '#4d8eff' }} />
                        <p className="mt-3" style={{ color: '#8c909f' }}>Loading exercise details...</p>
                    </div>
                ) : !exercise ? (
                    <div className="text-center py-5" style={{ color: '#8c909f' }}>
                        <h3>Exercise not found</h3>
                        <p>The movement you are looking for does not exist in the database.</p>
                    </div>
                ) : (
                    <>
                        {/* Header Section */}
                        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-start mb-5 gap-4">
                            <div>
                                <h1 className="fw-bold mb-3" style={{ color: '#dae2fd', fontSize: '38px', letterSpacing: '-0.02em' }}>
                                    {exercise.name}
                                </h1>
                                <div className="d-flex flex-wrap gap-2">
                                    <Badge style={{ backgroundColor: '#222a3d', color: '#c2c6d6', padding: '8px 12px', fontSize: '12px', letterSpacing: '0.05em' }}>
                                        {getDisplayText(exercise.equipment, equipmentMap, exercise.name, 'equipment')}
                                    </Badge>
                                    <Badge style={{ backgroundColor: 'rgba(78, 222, 163, 0.1)', color: '#4edea3', padding: '8px 12px', fontSize: '12px', letterSpacing: '0.05em' }}>
                                        {getDisplayText(exercise.muscles, muscleMap, exercise.name, 'muscle')}
                                    </Badge>
                                </div>
                            </div>

                            {/* Tombol Add to Routine */}
                            <Button
                                onClick={handleAddToRoutine}
                                style={{ backgroundColor: '#4d8eff', border: 'none', padding: '12px 24px', fontWeight: '600', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 4px 14px rgba(77, 142, 255, 0.3)' }}
                            >
                                <FiPlus size={20} /> Add to Routine
                            </Button>
                        </div>

                        <Row className="g-5">
                            {/* Kiri: Video/Visual Placeholder */}
                            <Col lg={7}>
                                <div
                                    style={{ backgroundColor: '#171f33', border: '1px solid #2d3449', borderRadius: '12px', height: '400px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden' }}
                                >
                                    <FiPlayCircle size={64} style={{ color: '#424754', marginBottom: '16px' }} />
                                    <p style={{ color: '#8c909f', fontWeight: '600' }}>
                                        {exercise.videoUrl ? 'Click to watch tutorial' : 'Visual guide coming soon'}
                                    </p>

                                    {/* Efek gradient ala premium */}
                                    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '40%', background: 'linear-gradient(to top, rgba(23, 31, 51, 1), transparent)' }}></div>
                                </div>
                            </Col>

                            {/* Kanan: Instruksi */}
                            <Col lg={5}>
                                <div style={{ backgroundColor: '#171f33', border: '1px solid #2d3449', borderRadius: '12px', padding: '32px', height: '100%' }}>
                                    <h4 className="fw-bold mb-4" style={{ color: '#dae2fd', fontSize: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <FiInfo style={{ color: '#4d8eff' }} /> How to Perform
                                    </h4>

                                    {exercise.instructions ? (
                                        <p style={{ color: '#c2c6d6', fontSize: '15px', lineHeight: '1.8', whiteSpace: 'pre-wrap' }}>
                                            {exercise.instructions}
                                        </p>
                                    ) : (
                                        <p style={{ color: '#8c909f', fontStyle: 'italic' }}>
                                            No detailed instructions available for this exercise yet. Keep your core tight and maintain good form!
                                        </p>
                                    )}
                                </div>
                            </Col>
                        </Row>
                    </>
                )}
            </Container>
        </NavbarLayout>
    );
};

export default ExerciseDetail;