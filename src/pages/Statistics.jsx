import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Spinner, ProgressBar } from 'react-bootstrap';
import NavbarLayout from '../components/NavbarLayout';
import { FiTrendingUp, FiClock, FiActivity, FiAward, FiCalendar } from 'react-icons/fi';
import API from '../services/api';

const Statistics = () => {
    const [logs, setLogs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [analytics, setAnalytics] = useState({
        totalSessions: 0,
        totalDurationMinutes: 0,
        totalVolumeKg: 0,
        averageDuration: 0,
        maxVolumeSingleSession: 0
    });

    // Data distribusi volume mingguan (Akan di-render jadi grafik batang minimalis)
    const weeklyVolumeData = [
        { day: 'Mon', volume: 2400 },
        { day: 'Tue', volume: 3600 },
        { day: 'Wed', volume: 0 },
        { day: 'Thu', volume: 4100 },
        { day: 'Fri', volume: 1800 },
        { day: 'Sat', volume: 5200 },
        { day: 'Sun', volume: 0 }
    ];

    const maxWeeklyVolume = Math.max(...weeklyVolumeData.map(d => d.volume)) || 1;

    useEffect(() => {
        const fetchAndCalculateAnalytics = async () => {
            try {
                setLoading(true);
                const response = await API.get('/logs');

                // Pelindung data jika array kosong / berupa objek detail
                const logData = Array.isArray(response.data)
                    ? response.data
                    : (response.data?.data || response.data?.detail || []);

                setLogs(logData);

                const completedLogs = logData.filter(log => log.isCompleted === true || log.duration > 0);

                // 1. Hitung Total Durasi Latihan (Detik -> Menit)
                const totalSeconds = completedLogs.reduce((sum, log) => sum + (log.duration || 0), 0);
                const totalMinutes = Math.floor(totalSeconds / 60);

                // 2. Hitung Akumulasi Total Volume Latihan (Beban kg * Reps)
                let maxSessionVol = 0;
                const totalVolume = completedLogs.reduce((accVolume, log) => {
                    const sessionVolume = (log.exercises || []).reduce((accEx, ex) => {
                        const setVolume = (ex.sets || []).reduce((accSet, set) => {
                            return accSet + ((set.weight || set.kg || 0) * (set.reps || 0));
                        }, 0);
                        return accEx + setVolume;
                    }, 0);

                    if (sessionVolume > maxSessionVol) {
                        maxSessionVol = sessionVolume;
                    }

                    return accVolume + sessionVolume;
                }, 0);

                // 3. Hitung Rata-rata Durasi
                const avgDuration = completedLogs.length > 0 ? Math.round(totalMinutes / completedLogs.length) : 0;

                setAnalytics({
                    totalSessions: completedLogs.length,
                    totalDurationMinutes: totalMinutes,
                    totalVolumeKg: totalVolume,
                    averageDuration: avgDuration,
                    maxVolumeSingleSession: maxSessionVol
                });

            } catch (error) {
                console.error("Gagal memproses analitik latihan:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchAndCalculateAnalytics();
    }, []);

    const displayHours = Math.floor(analytics.totalDurationMinutes / 60);
    const displayMinutes = analytics.totalDurationMinutes % 60;

    return (
        <NavbarLayout>
            <Container style={{ maxWidth: '1100px', marginTop: '56px', paddingBottom: '80px' }}>
                <style>
                    {`
                    .stat-card {
                        background-color: #0e1424;
                        border: 1px solid rgba(255, 255, 255, 0.04);
                        border-radius: 8px;
                        padding: 24px;
                        height: 100%;
                    }
                    .metric-title {
                        color: #64748b;
                        font-size: 13.5px;
                        font-weight: 500;
                        margin-bottom: 8px;
                        display: flex;
                        align-items: center;
                        gap: 8px;
                    }
                    .metric-value {
                        color: #ffffff;
                        font-family: 'JetBrains Mono', monospace;
                        font-weight: 700;
                        font-size: 28px;
                        letter-spacing: -0.02em;
                    }
                    .metric-unit {
                        font-size: 14px;
                        color: #475569;
                        font-weight: 500;
                        margin-left: 4px;
                    }
                    .bar-container {
                        display: flex;
                        align-items: flex-end;
                        justify-content: space-between;
                        height: 200px;
                        padding-top: 20px;
                    }
                    .graph-bar-wrapper {
                        display: flex;
                        flex-direction: column;
                        align-items: center;
                        width: 10%;
                    }
                    .graph-bar {
                        width: 100%;
                        background-color: rgba(255, 255, 255, 0.03);
                        border: 1px solid rgba(255, 255, 255, 0.05);
                        border-radius: 4px 4px 0 0;
                        transition: all 0.2s ease;
                        position: relative;
                    }
                    .graph-bar:hover {
                        background-color: #ffffff;
                        border-color: #ffffff;
                    }
                    .graph-label {
                        color: #475569;
                        font-size: 11px;
                        font-weight: 600;
                        margin-top: 8px;
                    }
                    .custom-progress .progress-bar {
                        background-color: #4edea3;
                    }
                    `}
                </style>

                {/* HEADER TITLE */}
                <div className="mb-5">
                    <div className="d-flex align-items-center gap-2 mb-2" style={{ color: '#4d8eff', fontSize: '11px', fontWeight: '700', letterSpacing: '1px', textTransform: 'uppercase' }}>
                        <FiActivity /> Performance Insights
                    </div>
                    <h1 className="fw-bold mb-1" style={{ fontSize: '30px', letterSpacing: '-0.03em', color: '#ffffff' }}>
                        Analytics Overview
                    </h1>
                    <p style={{ color: '#64748b', fontSize: '14.5px', margin: 0 }}>
                        Pantau grafik peningkatan volume beban dan metrik konsistensi latihan Anda.
                    </p>
                </div>

                {loading ? (
                    <div className="text-center py-5">
                        <Spinner animation="border" size="sm" style={{ color: '#ffffff' }} />
                    </div>
                ) : (
                    <>
                        {/* METRICS ROW */}
                        <Row className="g-4 mb-4">
                            <Col lg={4} md={6}>
                                <div className="stat-card">
                                    <div className="metric-title">
                                        <FiTrendingUp style={{ color: '#4d8eff' }} /> Total Volume Raised
                                    </div>
                                    <div className="metric-value">
                                        {analytics.totalVolumeKg.toLocaleString('id-ID')}
                                        <span className="metric-unit">kg</span>
                                    </div>
                                    <p className="m-0 mt-2" style={{ color: '#475569', fontSize: '12px' }}>Akumulasi beban yang berhasil diangkat.</p>
                                </div>
                            </Col>

                            <Col lg={4} md={6}>
                                <div className="stat-card">
                                    <div className="metric-title">
                                        <FiActivity style={{ color: '#4edea3' }} /> Completed Sessions
                                    </div>
                                    <div className="metric-value">
                                        {analytics.totalSessions}
                                        <span className="metric-unit">sesi</span>
                                    </div>
                                    <p className="m-0 mt-2" style={{ color: '#475569', fontSize: '12px' }}>Total workout rutin yang diselesaikan.</p>
                                </div>
                            </Col>

                            <Col lg={4} md={12}>
                                <div className="stat-card">
                                    <div className="metric-title">
                                        <FiClock style={{ color: '#ffb95f' }} /> Time Under Tension
                                    </div>
                                    <div className="metric-value">
                                        {displayHours}<span style={{ fontSize: '16px', color: '#64748b', marginRight: '4px' }}>h</span>
                                        {displayMinutes}<span style={{ fontSize: '16px', color: '#64748b' }}>m</span>
                                    </div>
                                    <p className="m-0 mt-2" style={{ color: '#475569', fontSize: '12px' }}>Durasi total stopwatch latihan aktif.</p>
                                </div>
                            </Col>
                        </Row>

                        {/* CHARTS GRAPH SECTION */}
                        <Row className="g-4">
                            <Col lg={8}>
                                <div className="stat-card">
                                    <div className="d-flex justify-content-between align-items-start mb-4">
                                        <div>
                                            <h5 style={{ color: '#ffffff', fontSize: '16px', fontWeight: '600', margin: 0 }}>Weekly Volume Distribution</h5>
                                            <p style={{ color: '#64748b', fontSize: '13px', margin: 0 }}>Representasi fluktuasi intensitas beban minggu ini</p>
                                        </div>
                                        <span style={{ fontSize: '11px', fontFamily: "'JetBrains Mono', monospace", color: '#64748b', backgroundColor: 'rgba(255,255,255,0.02)', padding: '3px 8px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.03)' }}>
                                            Metrik: KG / Sesi
                                        </span>
                                    </div>

                                    {/* CHARTS HTML PEKAT */}
                                    <div className="bar-container">
                                        {weeklyVolumeData.map((data, idx) => {
                                            const heightPercentage = (data.volume / maxWeeklyVolume) * 100;
                                            return (
                                                <div className="graph-bar-wrapper" key={idx}>
                                                    <div
                                                        className="graph-bar"
                                                        style={{
                                                            height: `${heightPercentage}%`,
                                                            backgroundColor: data.volume > 0 ? 'rgba(255, 255, 255, 0.08)' : 'rgba(255,255,255,0.01)',
                                                            borderColor: data.volume > 0 ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255,255,255,0.03)'
                                                        }}
                                                        title={`${data.volume} kg`}
                                                    ></div>
                                                    <div className="graph-label">{data.day}</div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            </Col>

                            <Col lg={4}>
                                <div className="d-flex flex-column gap-4 h-100">
                                    <div className="stat-card" style={{ flex: 1 }}>
                                        <div className="metric-title">
                                            <FiAward style={{ color: '#ffb95f' }} /> Personal Records
                                        </div>
                                        <div className="mb-3 mt-2">
                                            <span style={{ color: '#64748b', fontSize: '12.5px', display: 'block' }}>Max Session Volume</span>
                                            <span style={{ color: '#ffffff', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', fontSize: '18px' }}>
                                                {analytics.maxVolumeSingleSession.toLocaleString('id-ID')} <span style={{ fontSize: '12px', color: '#475569' }}>kg</span>
                                            </span>
                                        </div>
                                        <div className="pt-2" style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                                            <span style={{ color: '#64748b', fontSize: '12.5px', display: 'block' }}>Avg. Session Duration</span>
                                            <span style={{ color: '#ffffff', fontFamily: "'JetBrains Mono', monospace", fontWeight: '700', fontSize: '18px' }}>
                                                {analytics.averageDuration} <span style={{ fontSize: '12px', color: '#475569' }}>menit / sesi</span>
                                            </span>
                                        </div>
                                    </div>

                                    <div className="stat-card" style={{ flex: 1 }}>
                                        <div className="metric-title">
                                            <FiCalendar style={{ color: '#4edea3' }} /> Consistency Rate
                                        </div>
                                        <div className="d-flex justify-content-between align-items-baseline mb-2 mt-2">
                                            <span style={{ color: '#ffffff', fontSize: '20px', fontWeight: '700', fontFamily: "'JetBrains Mono', monospace" }}>
                                                85%
                                            </span>
                                            <span style={{ color: '#64748b', fontSize: '12px' }}>Target: 4 sesi / minggu</span>
                                        </div>
                                        <ProgressBar
                                            now={85}
                                            className="custom-progress"
                                            style={{ backgroundColor: 'rgba(255,255,255,0.03)', height: '6px', borderRadius: '3px', border: '1px solid rgba(255,255,255,0.02)' }}
                                        />
                                    </div>
                                </div>
                            </Col>
                        </Row>
                    </>
                )}
            </Container>
        </NavbarLayout>
    );
};

export default Statistics;