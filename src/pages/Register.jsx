import React, { useState } from 'react';
import { Form, Button, Alert, Row, Col } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import API from '../services/api';

const Register = () => {
    const [name, setName] = useState('');
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [agreed, setAgreed] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');

        if (password !== confirmPassword) {
            return setError('Passwords do not match.');
        }
        if (!agreed) {
            return setError('You must agree to the Terms and Conditions.');
        }

        setLoading(true);

        try {
            // Mengeksekusi registrasi dengan payload lengkap ke backend baru
            await API.post('/auth/register', { name, username, password });
            setSuccess('Account created! Redirecting to login...');
            setTimeout(() => {
                navigate('/login');
            }, 2000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to create account.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid p-0" style={{ backgroundColor: '#0b1326', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>
            <style>
                {`
                .input-kinetic-dark {
                    background-color: transparent !important;
                    border: 1px solid #424754 !important;
                    color: #dae2fd !important;
                    padding: 12px 15px;
                    border-radius: 6px;
                }
                .input-kinetic-dark:focus {
                    border-color: #ff6b00 !important;
                    box-shadow: none !important;
                }
                .input-kinetic-dark::placeholder {
                    color: #424754;
                }
                .btn-kinetic-orange {
                    background: linear-gradient(90deg, #ff7a00 0%, #ff4500 100%);
                    border: none;
                    color: white;
                    border-radius: 6px;
                    box-shadow: 0 4px 15px rgba(255, 69, 0, 0.3);
                    transition: all 0.3s ease;
                }
                .btn-kinetic-orange:hover:not(:disabled) {
                    box-shadow: 0 6px 20px rgba(255, 69, 0, 0.5);
                    transform: translateY(-1px);
                    color: white;
                }
                .form-check-input:checked {
                    background-color: #ff6b00;
                    border-color: #ff6b00;
                }
                .form-check-input:focus {
                    box-shadow: none;
                    border-color: #ff6b00;
                }
                /* Tautan bawah dipindahkan ke kelas CSS murni agar valid */
                .login-redirect-link {
                    color: #ff6b00; 
                    font-size: 14px; 
                    text-decoration: underline;
                    transition: color 0.15s ease;
                }
                .login-redirect-link:hover {
                    color: #ff9440;
                }
                `}
            </style>

            <Row className="g-0 min-vh-100">
                {/* SISI KIRI: BANNER MOTIVASI */}
                <Col md={6} className="d-none d-md-flex flex-column justify-content-between p-5 position-relative" style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1470&auto=format&fit=crop')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}>
                    <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)' }}></div>
                    <div className="position-relative z-1 mt-4 ms-3">
                        <h3 className="text-white fw-bold fst-italic mb-0" style={{ fontSize: '32px', letterSpacing: '-1px' }}>Kinetic</h3>
                        <span className="text-white fw-bold" style={{ letterSpacing: '3px', fontSize: '14px' }}>PERFORMANCE</span>
                    </div>
                    <div className="position-relative z-1 mb-5 ms-3">
                        <h1 className="text-white fw-bold" style={{ fontSize: '4.5rem', lineHeight: '1', letterSpacing: '-2px' }}>
                            Elevate Your Limits.<br />Join the Movement.
                        </h1>
                    </div>
                </Col>

                {/* SISI KANAN: FORM INPUT REGISTRASI */}
                <Col md={6} xs={12} className="d-flex align-items-center justify-content-center p-4" style={{ backgroundColor: '#131b2e' }}>
                    <div className="p-4 p-md-5 rounded-4 shadow-lg" style={{ backgroundColor: '#171f33', width: '100%', maxWidth: '500px', border: '1px solid #2d3449' }}>

                        <h2 className="fw-bold mb-4" style={{ color: '#dae2fd', letterSpacing: '-0.02em' }}>Create Your Account</h2>

                        {error && <Alert variant="danger" className="border-0 rounded-2" style={{ backgroundColor: '#93000a', color: '#ffdad6' }}>{error}</Alert>}
                        {success && <Alert variant="success" className="border-0 rounded-2" style={{ backgroundColor: '#00311f', color: '#4edea3' }}>{success}</Alert>}

                        <Form onSubmit={handleSubmit}>
                            {/* FIELD 1: NAMA LENGKAP */}
                            <Form.Group className="mb-3">
                                <Form.Label style={{ color: '#c2c6d6', fontSize: '14px' }}>Full Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="e.g., Arnold Schwarzenegger"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    required
                                    className="input-kinetic-dark"
                                />
                            </Form.Group>

                            {/* FIELD 2: USERNAME */}
                            <Form.Group className="mb-3">
                                <Form.Label style={{ color: '#c2c6d6', fontSize: '14px' }}>Username</Form.Label>
                                <Form.Control
                                    type="text"
                                    placeholder="Username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                    className="input-kinetic-dark"
                                />
                            </Form.Group>

                            {/* FIELD 3: PASSWORD */}
                            <Form.Group className="mb-3">
                                <Form.Label style={{ color: '#c2c6d6', fontSize: '14px' }}>Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="input-kinetic-dark"
                                />
                            </Form.Group>

                            {/* FIELD 4: CONFIRM PASSWORD */}
                            <Form.Group className="mb-4">
                                <Form.Label style={{ color: '#c2c6d6', fontSize: '14px' }}>Confirm Password</Form.Label>
                                <Form.Control
                                    type="password"
                                    placeholder="Confirm Password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    required
                                    className="input-kinetic-dark"
                                />
                            </Form.Group>

                            {/* KOTAK PERSETUJUAN */}
                            <Form.Group className="mb-4 d-flex align-items-center">
                                <Form.Check
                                    type="checkbox"
                                    id="terms-check"
                                    checked={agreed}
                                    onChange={(e) => setAgreed(e.target.checked)}
                                    className="me-2"
                                />
                                <Form.Label htmlFor="terms-check" style={{ color: '#8c909f', fontSize: '13px', margin: 0 }}>
                                    I agree to the <span style={{ color: '#c2c6d6' }}>Terms and Conditions</span> and <span style={{ color: '#c2c6d6' }}>Privacy Policy</span>.
                                </Form.Label>
                            </Form.Group>

                            {/* TOMBOL SUBMIT */}
                            <Button
                                type="submit"
                                className="btn-kinetic-orange w-100 fw-bold py-3 mb-4"
                                disabled={loading}
                            >
                                {loading ? 'CREATING...' : 'Create Account'}
                            </Button>
                        </Form>

                        <div className="text-center">
                            <Link to="/login" className="login-redirect-link text-decoration-none">
                                Back to Login
                            </Link>
                        </div>
                    </div>
                </Col>
            </Row>
        </div>
    );
};

export default Register;