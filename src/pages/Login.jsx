import React, { useState, useContext } from 'react';
import { Form, Button, Alert, Row, Col } from 'react-bootstrap';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';

// Impor ikon FaUser untuk username
import { FaUser } from 'react-icons/fa';
import { MdLockOutline } from 'react-icons/md';
import { FcGoogle } from 'react-icons/fc';
import { FaApple } from 'react-icons/fa';

const Login = () => {
    // State diganti dari email ke username
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // PAYLOAD DIUBAH: mengirim username dan password
            const response = await API.post('/auth/login', { username, password });
            login(response.data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Invalid username or password.');
            console.log("ERROR LOGIN ASLI:", err.response || err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container-fluid p-0" style={{ backgroundColor: '#0b1326', minHeight: '100vh', fontFamily: 'Inter, sans-serif' }}>
            <style>
                {`
                .input-kinetic-blue {
                    background-color: transparent !important;
                    border: 1px solid #424754 !important; 
                    color: #dae2fd !important; 
                    padding: 14px 15px 14px 45px; 
                    border-radius: 8px !important;
                    font-size: 15px;
                }
                .input-kinetic-blue:focus {
                    border-color: #4d8eff !important; 
                    box-shadow: 0 0 0 1px #4d8eff !important;
                }
                .input-kinetic-blue::placeholder {
                    color: #8c909f; 
                }
                .input-icon {
                    position: absolute;
                    left: 16px;
                    top: 50%;
                    transform: translateY(-50%);
                    color: #8c909f; 
                    font-size: 18px;
                    z-index: 10;
                }
                .btn-kinetic-blue {
                    background-color: #4d8eff !important; 
                    border: none;
                    color: #ffffff;
                    border-radius: 50px !important; 
                    transition: all 0.2s ease;
                }
                .btn-kinetic-blue:hover:not(:disabled) {
                    background-color: #adc6ff !important; 
                    color: #002e6a !important; 
                }
                .btn-social {
                    background-color: transparent !important;
                    border: 1px solid #424754 !important; 
                    color: #dae2fd !important;
                    border-radius: 8px !important;
                    font-weight: 500;
                }
                .btn-social:hover {
                    background-color: #171f33 !important; 
                }
                .divider-text {
                    color: #8c909f; 
                    font-size: 14px;
                    position: relative;
                }
                .divider-text::before, .divider-text::after {
                    content: "";
                    flex: 1;
                    border-bottom: 1px solid #424754; 
                    margin: 0 15px;
                }
                `}
            </style>

            <Row className="g-0 min-vh-100">
                <Col md={6} className="d-none d-md-block position-relative" style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}>
                    <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(11, 19, 38, 0.4)' }}></div>
                </Col>

                <Col md={6} xs={12} className="d-flex align-items-center justify-content-center p-4 p-md-5" style={{ backgroundColor: '#131b2e' }}>
                    <div style={{ width: '100%', maxWidth: '420px' }}>

                        <div className="text-center mb-5">
                            <div className="d-flex align-items-center justify-content-center mb-4">
                                <div className="fw-bold fst-italic me-2 d-flex align-items-center justify-content-center"
                                    style={{ width: '40px', height: '40px', backgroundColor: '#dae2fd', color: '#002e6a', borderRadius: '4px', fontSize: '20px' }}>
                                    KP
                                </div>
                                <div className="text-start lh-sm">
                                    <span className="fw-bold d-block text-white" style={{ fontSize: '18px' }}>Kinetic</span>
                                    <span className="d-block" style={{ fontSize: '12px', color: '#dae2fd', letterSpacing: '1px' }}>Performance</span>
                                </div>
                            </div>
                            <h2 className="fw-bold mb-2" style={{ color: '#dae2fd' }}>Welcome Back</h2>
                            <p style={{ color: '#8c909f', fontSize: '15px' }}>Log in to access your high-performance dashboard.</p>
                        </div>

                        {error && <Alert variant="danger" className="border-0 rounded-2 py-2" style={{ backgroundColor: '#93000a', color: '#ffdad6' }}>{error}</Alert>}

                        <Form onSubmit={handleSubmit}>
                            {/* INPUT USERNAME DI SINI */}
                            <Form.Group className="mb-3 position-relative">
                                <FaUser className="input-icon" />
                                <Form.Control
                                    type="text"
                                    placeholder="Username"
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    required
                                    className="input-kinetic-blue shadow-none"
                                />
                            </Form.Group>

                            <Form.Group className="mb-2 position-relative">
                                <MdLockOutline className="input-icon" />
                                <Form.Control
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                    className="input-kinetic-blue shadow-none"
                                />
                            </Form.Group>

                            <div className="text-end mb-4">
                                <Link to="#" className="text-decoration-none" style={{ color: '#4d8eff', fontSize: '14px' }}>
                                    Forgot Password?
                                </Link>
                            </div>

                            <Button
                                type="submit"
                                className="btn-kinetic-blue w-100 fw-bold py-3 mb-3"
                                disabled={loading}
                            >
                                {loading ? 'AUTHENTICATING...' : 'Login'}
                            </Button>
                        </Form>

                        <div className="text-center mb-4" style={{ fontSize: '14px' }}>
                            <span style={{ color: '#8c909f' }}>Don't have an account? </span>
                            <Link to="/register" className="text-decoration-none" style={{ color: '#4d8eff' }}>
                                Sign up
                            </Link>
                        </div>

                        <div className="d-flex align-items-center divider-text my-4">
                            Or continue with
                        </div>

                        <Button className="btn-social w-100 py-2 mb-3 d-flex justify-content-center align-items-center shadow-none">
                            <FcGoogle className="me-2" style={{ fontSize: '20px' }} />
                            Continue with Google
                        </Button>

                        <Button className="btn-social w-100 py-2 d-flex justify-content-center align-items-center shadow-none">
                            <FaApple className="me-2" style={{ fontSize: '20px', color: '#dae2fd' }} />
                            Continue with Apple
                        </Button>

                    </div>
                </Col>
            </Row>
        </div>
    );
};

export default Login;