import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Spinner, Button, Badge, Modal, Form } from 'react-bootstrap';
import NavbarLayout from '../components/NavbarLayout';
import { FiPlus, FiPlay, FiList, FiX, FiTrash, FiAlertCircle, FiZap, FiChevronRight } from 'react-icons/fi';
import API from '../services/api';

const Routines = () => {
    const navigate = useNavigate();
    const [routines, setRoutines] = useState([]);
    const [loading, setLoading] = useState(true);

    // === STATE MODAL INPUT ROUTINE ===
    const [showModal, setShowModal] = useState(false);
    const [workoutName, setWorkoutName] = useState('');

    // === STATE CUSTOM CONFIRM & ALERT MODAL ===
    const [showConfirmDelete, setShowConfirmDelete] = useState(false);
    const [routineIdToDelete, setRoutineIdToDelete] = useState(null);
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');

    const fetchRoutines = async () => {
        try {
            setLoading(true);
            const response = await API.get('/routines');
            const data = response.data?.detail || response.data || [];
            setRoutines(Array.isArray(data) ? data : [data]);
        } catch (error) {
            console.error("Gagal mengambil data routines:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchRoutines();
    }, []);

    const handleCreateRoutine = async (e) => {
        e.preventDefault();
        if (!workoutName.trim()) return;

        try {
            const payload = {
                routineName: workoutName,
                exercises: []
            };

            const response = await API.post('/routines', payload);

            if (response.status === 201 || response.status === 200) {
                const savedRoutine = response.data;
                setShowModal(false);
                setWorkoutName('');

                fetchRoutines();
                navigate('/active', { state: { routineData: savedRoutine } });
            }
        } catch (error) {
            console.error("Gagal membuat routine baru di database:", error);
            setAlertMessage("Gagal membuat program latihan baru. Cek koneksi server kamu.");
            setShowAlert(true);
        }
    };

    const handleDeleteClick = (id, e) => {
        if (e) e.stopPropagation();
        setRoutineIdToDelete(id);
        setShowConfirmDelete(true);
    };

    const confirmDeleteRoutine = async () => {
        try {
            await API.delete(`/routines/${routineIdToDelete}`);
            setRoutines(prevRoutines => prevRoutines.filter(routine => routine._id !== routineIdToDelete));
            setShowConfirmDelete(false);
            setRoutineIdToDelete(null);
        } catch (error) {
            console.error("Gagal menghapus routine:", error);
            setShowConfirmDelete(false);
            setAlertMessage("Gagal menghapus routine. Cek kembali koneksi backend kamu.");
            setShowAlert(true);
        }
    };

    return (
        <NavbarLayout>
            <Container style={{ maxWidth: '1100px', marginTop: '56px', paddingBottom: '60px' }}>
                <style>
                    {`
                    .routine-card {
                        background-color: #0e1424;
                        border: 1px solid rgba(255, 255, 255, 0.04);
                        border-radius: 8px;
                        padding: 24px 24px 16px 24px;
                        display: flex;
                        flex-direction: column;
                        height: 100%;
                        transition: all 0.2s cubic-bezier(0.16, 1, 0.3, 1);
                        cursor: pointer;
                    }
                    .routine-card:hover {
                        border-color: rgba(255, 255, 255, 0.12);
                        transform: translateY(-2px);
                        background-color: #111827;
                    }
                    .routine-card:hover .start-workout-trigger {
                        color: #ffffff !important;
                    }
                    .routine-card:hover .chevron-trigger {
                        transform: translateX(2px);
                        color: #ffffff;
                    }
                    .btn-action-delete {
                        background: transparent;
                        border: none;
                        color: #475569;
                        padding: 6px;
                        border-radius: 6px;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        transition: all 0.15s ease;
                    }
                    .btn-action-delete:hover {
                        color: #ef4444;
                        background-color: rgba(239, 68, 68, 0.08);
                    }
                    .motivation-sidebar {
                        position: relative;
                        background-image: linear-gradient(rgba(10, 15, 26, 0.3), rgba(7, 11, 20, 0.95)), 
                                          url('https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600');
                        background-size: cover;
                        background-position: center;
                        border: 1px solid rgba(255, 255, 255, 0.04);
                        border-radius: 8px;
                        padding: 32px 24px;
                        height: 100%;
                        min-height: 260px;
                        display: flex;
                        flex-direction: column;
                        justify-content: flex-end;
                    }
                    `}
                </style>

                {/* TOP HEADER */}
                <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center mb-5 gap-3">
                    <div>
                        <h1 className="fw-bold mb-1" style={{ fontSize: '30px', letterSpacing: '-0.03em', color: '#ffffff' }}>
                            My Routines
                        </h1>
                        <p style={{ color: '#64748b', fontSize: '14.5px', margin: 0 }}>
                            Manage your workout programs and templates.
                        </p>
                    </div>

                    <Button
                        onClick={() => setShowModal(true)}
                        style={{ backgroundColor: '#ffffff', color: '#070b14', border: 'none', padding: '10px 20px', fontWeight: '600', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', transition: 'opacity 0.15s' }}
                        onMouseEnter={(e) => e.target.style.opacity = '0.9'}
                        onMouseLeave={(e) => e.target.style.opacity = '1'}
                    >
                        <FiPlus size={18} /> Create Routine
                    </Button>
                </div>

                {loading ? (
                    <div className="text-center py-5">
                        <Spinner animation="border" size="sm" style={{ color: '#ffffff' }} />
                    </div>
                ) : routines.length === 0 ? (
                    <div className="text-center py-5">
                        <FiList size={32} style={{ color: '#334155', marginBottom: '16px' }} />
                        <h5 style={{ color: '#ffffff', fontWeight: '600', fontSize: '16px' }}>No templates found</h5>
                        <p style={{ color: '#64748b', fontSize: '14px' }}>Get started by creating your first custom routine split.</p>
                        <Button
                            onClick={() => setShowModal(true)}
                            style={{ backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.15)', color: '#ffffff', fontWeight: '600', padding: '8px 18px', borderRadius: '6px', marginTop: '12px', fontSize: '13.5px' }}
                        >
                            Create First Routine
                        </Button>
                    </div>
                ) : (
                    <Row className="g-4">
                        {/* LEFT COLUMN: TEMPLATES */}
                        <Col lg={8}>
                            <Row className="g-4">
                                {routines.map((routine) => {
                                    const exerciseCount = routine.exercises?.length || 0;

                                    const exercisePreview = (routine.exercises || [])
                                        .slice(0, 3)
                                        .map(ex => ex.exerciseId?.name || ex.name || 'Movement')
                                        .join(', ');

                                    return (
                                        <Col md={6} key={routine._id}>
                                            <div
                                                className="routine-card"
                                                onClick={() => navigate(`/active`, { state: { routineData: routine } })}
                                            >
                                                {/* CARD HEADER */}
                                                <div className="d-flex justify-content-between align-items-start mb-1">
                                                    <h3 className="fw-bold m-0" style={{ color: '#ffffff', fontSize: '17px', letterSpacing: '-0.02em', textTransform: 'capitalize' }}>
                                                        {routine.routineName || 'Unnamed Routine'}
                                                    </h3>

                                                    <button
                                                        className="btn-action-delete"
                                                        onClick={(e) => handleDeleteClick(routine._id, e)}
                                                    >
                                                        <FiTrash size={15} />
                                                    </button>
                                                </div>

                                                {/* SNEAK PEEK EXERCISE LIST */}
                                                <div style={{ minHeight: '38px', marginBottom: '16px' }}>
                                                    <p style={{ color: '#64748b', fontSize: '13px', lineHeight: '1.4', margin: 0, display: '-webkit-box', WebkitLineClamp: '2', WebkitBoxOrient: 'vertical', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                                        {exercisePreview || 'Belum ada gerakan yang ditambahkan ke split ini.'}
                                                    </p>
                                                </div>

                                                {/* FOOTER ACTIONS */}
                                                <div
                                                    className="d-flex justify-content-between align-items-center pt-3"
                                                    style={{ borderTop: '1px solid rgba(255, 255, 255, 0.04)', marginTop: 'auto' }}
                                                >
                                                    <Badge
                                                        bg="none"
                                                        style={{
                                                            backgroundColor: 'rgba(255, 255, 255, 0.04)',
                                                            color: '#94a3b8',
                                                            padding: '5px 8px',
                                                            fontWeight: '600',
                                                            fontSize: '11px',
                                                            border: '1px solid rgba(255,255,255,0.01)',
                                                            borderRadius: '4px'
                                                        }}
                                                    >
                                                        {exerciseCount} Exercises
                                                    </Badge>

                                                    <div
                                                        className="start-workout-trigger"
                                                        style={{
                                                            color: '#64748b',
                                                            fontSize: '13px',
                                                            fontWeight: '600',
                                                            display: 'flex',
                                                            alignItems: 'center',
                                                            gap: '4px',
                                                            transition: 'color 0.15s ease'
                                                        }}
                                                    >
                                                        Start Sesi <FiChevronRight className="chevron-trigger" size={14} style={{ transition: 'transform 0.15s ease' }} />
                                                    </div>
                                                </div>
                                            </div>
                                        </Col>
                                    );
                                })}
                            </Row>
                        </Col>

                        {/* RIGHT COLUMN: DISCIPLINE BANNER PANEL */}
                        <Col lg={4}>
                            <div className="motivation-sidebar">
                                <p style={{ color: '#ffffff', fontSize: '16px', fontWeight: '700', lineHeight: '1.4', marginBottom: '12px', letterSpacing: '-0.01em' }}>
                                    "Discipline is choosing between what you want now and what you want most."
                                </p>
                                <div style={{ color: '#4edea3', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <FiZap size={12} fill="currentColor" /> KINETIC MOMENTUM
                                </div>
                            </div>
                        </Col>
                    </Row>
                )}
            </Container>

            {/* MODALS */}
            {/* 1. MODAL CREATE ROUTINE */}
            <Modal show={showModal} onHide={() => setShowModal(false)} centered>
                <div style={{ backgroundColor: '#0e1424', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px' }}>
                    <Modal.Header style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', padding: '20px 24px' }}>
                        <Modal.Title style={{ color: '#ffffff', fontSize: '18px', fontWeight: '600' }}>Create New Routine</Modal.Title>
                        <button onClick={() => setShowModal(false)} style={{ background: 'none', border: 'none', color: '#64748b' }}>
                            <FiX size={20} />
                        </button>
                    </Modal.Header>
                    <Modal.Body style={{ padding: '24px' }}>
                        <Form onSubmit={handleCreateRoutine}>
                            <Form.Group className="mb-4">
                                <Form.Label style={{ color: '#94a3b8', fontSize: '13px', fontWeight: '500' }}>Routine Name</Form.Label>
                                <Form.Control
                                    type="text" placeholder="e.g., Push Day" value={workoutName}
                                    onChange={(e) => setWorkoutName(e.target.value)} required autoFocus
                                    style={{ backgroundColor: '#070b14', border: '1px solid rgba(255,255,255,0.08)', color: '#ffffff', padding: '10px 12px', borderRadius: '6px', fontSize: '14px' }}
                                />
                            </Form.Group>
                            <div className="d-flex justify-content-end gap-2">
                                <Button variant="secondary" onClick={() => setShowModal(false)} style={{ backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#64748b', fontWeight: '600', borderRadius: '6px', fontSize: '13.5px' }}>Cancel</Button>
                                <Button type="submit" disabled={!workoutName.trim()} style={{ backgroundColor: '#ffffff', color: '#070b14', border: 'none', fontWeight: '600', borderRadius: '6px', fontSize: '13.5px' }}>
                                    Start Setup
                                </Button>
                            </div>
                        </Form>
                    </Modal.Body>
                </div>
            </Modal>

            {/* 2. MODAL CUSTOM CONFIRM */}
            <Modal show={showConfirmDelete} onHide={() => setShowConfirmDelete(false)} centered size="sm">
                <div style={{ backgroundColor: '#0e1424', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', padding: '8px' }}>
                    <Modal.Body className="text-center pt-4 pb-3">
                        <FiTrash size={32} style={{ color: '#ef4444', marginBottom: '14px' }} />
                        <h5 style={{ color: '#ffffff', fontWeight: '600', fontSize: '16px', marginBottom: '6px' }}>Hapus Routine?</h5>
                        <p style={{ color: '#64748b', fontSize: '13.5px', margin: 0 }}>Template program ini akan terhapus secara permanen.</p>
                    </Modal.Body>
                    <div className="d-flex gap-2 px-3 pb-3">
                        <Button onClick={() => setShowConfirmDelete(false)} style={{ flex: 1, backgroundColor: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#94a3b8', fontWeight: '600', borderRadius: '6px', fontSize: '13px' }}>Batal</Button>
                        <Button onClick={confirmDeleteRoutine} style={{ flex: 1, backgroundColor: '#ef4444', border: 'none', fontWeight: '600', borderRadius: '6px', fontSize: '13px', color: '#ffffff' }}>Hapus</Button>
                    </div>
                </div>
            </Modal>

            {/* 3. MODAL CUSTOM ALERT */}
            <Modal show={showAlert} onHide={() => setShowAlert(false)} centered size="sm">
                <div style={{ backgroundColor: '#0e1424', border: '1px solid rgba(255,255,255,0.05)', borderRadius: '8px', padding: '8px' }}>
                    <Modal.Body className="text-center pt-4 pb-3">
                        <FiAlertCircle size={32} style={{ color: '#4d8eff', marginBottom: '14px' }} />
                        <h5 style={{ color: '#ffffff', fontWeight: '600', fontSize: '16px', marginBottom: '6px' }}>Perhatian</h5>
                        <p style={{ color: '#64748b', fontSize: '13.5px', margin: 0 }}>{alertMessage}</p>
                    </Modal.Body>
                    <div className="px-3 pb-3">
                        <Button onClick={() => setShowAlert(false)} style={{ width: '100%', backgroundColor: '#ffffff', color: '#070b14', border: 'none', fontWeight: '600', borderRadius: '6px', fontSize: '13px', padding: '8px' }}>Mengerti</Button>
                    </div>
                </div>
            </Modal>
        </NavbarLayout>
    );
};

export default Routines;