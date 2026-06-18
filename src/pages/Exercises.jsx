import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Spinner, Form } from 'react-bootstrap';
import NavbarLayout from '../components/NavbarLayout';
import { FiSearch, FiLayers } from 'react-icons/fi';
import { FaDumbbell, FaRunning } from 'react-icons/fa';
import { GiLegArmor, GiBiceps } from 'react-icons/gi';
import API from '../services/api';

const Exercises = () => {
    const navigate = useNavigate();
    const [exercises, setExercises] = useState([]);
    const [muscleMap, setMuscleMap] = useState({});
    const [equipmentMap, setEquipmentMap] = useState({});
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');

    const filters = ['All', 'Chest', 'Back', 'Legs', 'Arms', 'Shoulders', 'Core'];

    useEffect(() => {
        const fetchAllData = async () => {
            try {
                setLoading(true);
                const [exRes, muscleRes, eqRes] = await Promise.all([
                    API.get('/exercises').catch(() => ({ data: [] })),
                    API.get('/muscles').catch(() => ({ data: [] })),
                    API.get('/equipments').catch(() => ({ data: [] }))
                ]);

                const exData = exRes.data?.detail || exRes.data || [];
                const muscleData = muscleRes.data?.detail || muscleRes.data || [];
                const eqData = eqRes.data?.detail || eqRes.data || [];

                const mMap = {};
                if (Array.isArray(muscleData)) {
                    muscleData.forEach(m => { if (m._id && m.name) mMap[m._id] = m.name; });
                }

                const eMap = {};
                if (Array.isArray(eqData)) {
                    eqData.forEach(e => { if (e._id && e.name) eMap[e._id] = e.name; });
                }

                setMuscleMap(mMap);
                setEquipmentMap(eMap);
                setExercises(exData);
            } catch (error) {
                console.error("Gagal mengambil data library global:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAllData();
    }, []);

    const guessFallback = (exerciseName, type) => {
        if (!exerciseName) return type === 'muscle' ? 'Full Body' : 'BARBELL';
        const n = exerciseName.toLowerCase();
        if (type === 'muscle') {
            if (n.includes('bench') || n.includes('push-up') || n.includes('fly')) return 'Chest';
            if (n.includes('squat') || n.includes('deadlift') || n.includes('leg') || n.includes('calf') || n.includes('lunge') || n.includes('thrust')) return 'Legs';
            if (n.includes('bicep') || n.includes('tricep') || n.includes('curl') || n.includes('pushdown') || n.includes('arm')) return 'Arms';
            if (n.includes('shoulder') || n.includes('overhead') || n.includes('lateral') || n.includes('raise')) return 'Shoulders';
            if (n.includes('crunch') || n.includes('plank') || n.includes('sit-up') || n.includes('abs') || n.includes('core')) return 'Core';
            if (n.includes('row') || n.includes('pull') || n.includes('lat')) return 'Back';
            return 'Full Body';
        } else {
            if (n.includes('dumbbell')) return 'DUMBBELL';
            if (n.includes('cable')) return 'CABLE MACHINE';
            if (n.includes('kettlebell')) return 'KETTLEBELL';
            if (n.includes('bodyweight') || n.includes('push-up') || n.includes('crunch') || n.includes('plank')) return 'BODYWEIGHT';
            return 'BARBELL';
        }
    };

    const getMuscleText = (ex) => {
        if (!ex.muscles || ex.muscles.length === 0) return guessFallback(ex.name, 'muscle');

        const names = ex.muscles.map(m => {
            if (m.muscleId && typeof m.muscleId === 'object') return m.muscleId.name;
            return muscleMap[m.muscleId] || '';
        }).filter(Boolean);

        if (names.length > 0) return names.join(', ');
        return guessFallback(ex.name, 'muscle');
    };

    const getEquipmentText = (ex) => {
        if (!ex.equipment) return guessFallback(ex.name, 'equipment');
        if (typeof ex.equipment === 'object') return ex.equipment.name || guessFallback(ex.name, 'equipment');
        return equipmentMap[ex.equipment] || guessFallback(ex.name, 'equipment');
    };

    const getExerciseIcon = (muscleText) => {
        const muscle = muscleText.toLowerCase();
        const iconStyle = { color: '#94a3b8', fontSize: '20px' };
        if (muscle.includes('chest')) return <FaDumbbell style={iconStyle} />;
        if (muscle.includes('quad') || muscle.includes('hamstring') || muscle.includes('glute') || muscle.includes('calv') || muscle.includes('leg') || muscle.includes('core') || muscle.includes('abs') || muscle.includes('plank')) return <GiLegArmor style={iconStyle} />;
        if (muscle.includes('bicep') || muscle.includes('tricep') || muscle.includes('forearm') || muscle.includes('arm') || muscle.includes('shoulder') || muscle.includes('deltoid')) return <GiBiceps style={iconStyle} />;
        return <FaRunning style={iconStyle} />;
    };

    const checkFilterMatch = (filter, musclesText) => {
        if (filter === 'All') return true;
        const text = musclesText.toLowerCase();
        switch (filter) {
            case 'Chest': return text.includes('chest');
            case 'Back': return text.includes('lat') || text.includes('back');
            case 'Legs': return text.includes('quad') || text.includes('hamstring') || text.includes('glute') || text.includes('calv') || text.includes('leg');
            case 'Arms': return text.includes('bicep') || text.includes('tricep') || text.includes('forearm') || text.includes('arm');
            case 'Shoulders': return text.includes('deltoid') || text.includes('shoulder');
            case 'Core': return text.includes('abs') || text.includes('core') || text.includes('plank');
            default: return text.includes(filter.toLowerCase());
        }
    };

    // KUNCI PINTAR BARU: Normalisasi Regex untuk membuang strip dan spasi agar pencarian kebal miss-typo
    const filteredExercises = exercises.filter(ex => {
        const musclesText = getMuscleText(ex);
        const equipmentText = getEquipmentText(ex);

        const cleanName = (ex.name || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        const cleanMuscles = musclesText.toLowerCase().replace(/[^a-z0-9]/g, '');
        const cleanEquipment = equipmentText.toLowerCase().replace(/[^a-z0-9]/g, '');

        const cleanSearch = searchQuery.toLowerCase().replace(/[^a-z0-9]/g, '');

        const matchesFilter = checkFilterMatch(activeFilter, musclesText);
        const matchesSearch = cleanName.includes(cleanSearch) ||
            cleanMuscles.includes(cleanSearch) ||
            cleanEquipment.includes(cleanSearch);

        return matchesFilter && matchesSearch;
    });

    return (
        <NavbarLayout>
            <Container style={{ maxWidth: '1100px', marginTop: '56px', paddingBottom: '60px' }}>
                <style>
                    {`
                    .search-input-frame {
                        background-color: #0e1424;
                        border: 1px solid rgba(255, 255, 255, 0.05);
                        color: #ffffff;
                        border-radius: 6px;
                        padding: 10px 12px 10px 40px;
                        font-size: 14px;
                        transition: border-color 0.15s ease;
                    }
                    .search-input-frame:focus {
                        border-color: rgba(255, 255, 255, 0.2) !important;
                        background-color: #0e1424;
                        color: #ffffff;
                        box-shadow: none;
                    }
                    .filter-pill {
                        background-color: transparent;
                        border: 1px solid rgba(255, 255, 255, 0.05);
                        color: #64748b;
                        border-radius: 20px;
                        padding: 5px 14px;
                        font-size: 13px;
                        font-weight: 500;
                        cursor: pointer;
                        transition: all 0.15s ease;
                    }
                    .filter-pill:hover {
                        color: #94a3b8;
                        border-color: rgba(255, 255, 255, 0.1);
                    }
                    .filter-pill.active {
                        background-color: #ffffff;
                        border-color: #ffffff;
                        color: #070b14;
                        font-weight: 600;
                    }
                    .exercise-card {
                        background-color: #0e1424;
                        border: 1px solid rgba(255, 255, 255, 0.04);
                        border-radius: 8px;
                        padding: 24px;
                        height: 100%;
                        display: flex;
                        flex-direction: column;
                        cursor: pointer;
                        transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
                    }
                    .exercise-card:hover {
                        border-color: rgba(255, 255, 255, 0.12);
                        transform: translateY(-2px);
                    }
                    .icon-aperture {
                        width: 40px;
                        height: 40px;
                        border-radius: 6px;
                        background-color: rgba(255, 255, 255, 0.02);
                        border: 1px solid rgba(255, 255, 255, 0.03);
                        display: flex;
                        align-items: center;
                        justify-content: center;
                    }
                    `}
                </style>

                {/* HEADER SEARCH PANEL */}
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-4 gap-3">
                    <div>
                        <h1 className="fw-bold mb-1" style={{ fontSize: '30px', letterSpacing: '-0.03em', color: '#ffffff' }}>
                            Exercise Library
                        </h1>
                        <p style={{ color: '#64748b', fontSize: '14.5px', margin: 0 }}>
                            Explore and search your training movements.
                        </p>
                    </div>

                    <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
                        <FiSearch style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: '#475569', fontSize: '15px', zIndex: 1 }} />
                        <Form.Control
                            type="text" placeholder="Search movement..."
                            className="search-input-frame" value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                </div>

                {/* FILTER PILLS */}
                <div className="d-flex flex-wrap gap-2 mb-5">
                    {filters.map(filter => {
                        const isCurrent = activeFilter === filter;
                        return (
                            <button
                                key={filter} onClick={() => setActiveFilter(filter)}
                                className={`filter-pill ${isCurrent ? 'active' : ''}`}
                            >
                                {filter}
                            </button>
                        );
                    })}
                </div>

                <Row className="g-4">
                    {filteredExercises.map((ex) => {
                        const muscleText = getMuscleText(ex);
                        const equipmentText = getEquipmentText(ex);
                        const finalMuscle = (muscleText.length > 25 && !muscleText.includes(' ')) ? 'Multiple Muscles' : muscleText;

                        return (
                            <Col xl={4} lg={4} md={6} sm={12} key={ex._id || ex.id}>
                                <div
                                    className="exercise-card"
                                    onClick={() => navigate(`/exercises/${ex._id || ex.id}`)}
                                >
                                    <div className="d-flex justify-content-between align-items-center mb-3">
                                        <div className="icon-aperture">
                                            {getExerciseIcon(finalMuscle)}
                                        </div>

                                        <span style={{ fontSize: '10px', fontWeight: '600', padding: '4px 8px', borderRadius: '4px', backgroundColor: 'rgba(255, 255, 255, 0.04)', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                                            {equipmentText}
                                        </span>
                                    </div>

                                    <h4 className="fw-bold mb-2" style={{ fontSize: '16px', color: '#ffffff', letterSpacing: '-0.01em' }}>
                                        {ex.name}
                                    </h4>

                                    <p style={{ color: '#64748b', fontSize: '13px', lineHeight: '1.5', flexGrow: 1, marginBottom: '20px', display: '-webkit-box', WebkitLineClamp: '3', WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                        {ex.instructions || 'No instructions available for this movement.'}
                                    </p>

                                    <div className="d-flex justify-content-between align-items-center mt-auto pt-3" style={{ borderTop: '1px solid rgba(255, 255, 255, 0.04)' }}>
                                        <span style={{ color: '#94a3b8', fontSize: '12.5px', textTransform: 'capitalize', maxWidth: '70%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }} title={finalMuscle}>
                                            {finalMuscle}
                                        </span>
                                        <span style={{ fontSize: '11px', fontWeight: '600', color: '#ffffff', opacity: 0.7, display: 'flex', alignItems: 'center', gap: '4px' }}>
                                            <FiLayers size={11} /> System
                                        </span>
                                    </div>
                                </div>
                            </Col>
                        );
                    })}

                    {filteredExercises.length === 0 && (
                        <div className="text-center py-5 w-100" style={{ color: '#475569', fontSize: '13.5px', fontFamily: "'JetBrains Mono', monospace" }}>
                            no movements match your current criteria.
                        </div>
                    )}
                </Row>
            </Container>
        </NavbarLayout>
    );
};

export default Exercises;