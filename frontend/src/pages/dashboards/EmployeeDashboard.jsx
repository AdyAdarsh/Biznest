import React, { useState, useEffect } from 'react';
import {
    Clock,
    User,
    Calendar,
    LogOut,
    LogIn
} from 'lucide-react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';

const EmployeeDashboard = () => {
    const { user } = useAuth();
    const [todayAttendance, setTodayAttendance] = useState(null);
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [todayRes, historyRes] = await Promise.all([
                api.get('/attendance/today'),
                api.get('/attendance/my-history')
            ]);
            setTodayAttendance(todayRes.data || null);
            setHistory(Array.isArray(historyRes?.data) ? historyRes.data : []);
        } catch (error) {
            console.error("Error fetching attendance data", error);
        } finally {
            setLoading(false);
        }
    };

    const handleCheckIn = async () => {
        try {
            await api.post('/attendance/check-in');
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || "Failed to check in");
        }
    };

    const handleCheckOut = async () => {
        try {
            await api.post('/attendance/check-out');
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || "Failed to check out");
        }
    };

    const formatDate = (dateString) => {
        if (!dateString) return '-';
        return new Date(dateString).toLocaleDateString(undefined, {
            weekday: 'short',
            year: 'numeric',
            month: 'short',
            day: 'numeric'
        });
    };

    const formatTime = (timeString) => {
        if (!timeString) return '-';
        return new Date(timeString).toLocaleTimeString(undefined, {
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            {/* Header / Profile Section */}
            <div style={{ marginBottom: '2.5rem' }}>
                <h1 style={{
                    fontSize: '2rem',
                    marginBottom: '0.5rem',
                    background: 'linear-gradient(to right, var(--text-primary), var(--primary))',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent'
                }}>
                    Welcome Back, {user?.name}!
                </h1>
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', color: 'var(--text-secondary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <User size={18} />
                        <span>{user?.role}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <Calendar size={18} />
                        <span>{currentTime.toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                    </div>
                </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>

                {/* Attendance Control Card */}
                <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '3rem 2rem' }}>
                    <div style={{ marginBottom: '2rem' }}>
                        <Clock size={64} color="var(--primary)" style={{ opacity: 0.8 }} />
                        <h2 style={{ fontSize: '3rem', fontWeight: 700, marginTop: '1rem' }}>
                            {currentTime.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                        </h2>
                        <p style={{ color: 'var(--text-secondary)' }}>Current Time</p>
                    </div>

                    {!todayAttendance ? (
                        <button
                            onClick={handleCheckIn}
                            style={{
                                padding: '1rem 3rem',
                                fontSize: '1.2rem',
                                fontWeight: 600,
                                color: 'white',
                                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                                border: 'none',
                                borderRadius: '50px',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                boxShadow: '0 4px 14px 0 rgba(16, 185, 129, 0.39)',
                                transition: 'transform 0.2s'
                            }}
                        >
                            <LogIn size={24} />
                            Check In
                        </button>
                    ) : !todayAttendance.checkOutTime ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center' }}>
                            <div style={{ padding: '0.75rem 1.5rem', background: 'rgba(16, 185, 129, 0.1)', color: '#059669', borderRadius: '12px', fontWeight: 500 }}>
                                Checked in at {formatTime(todayAttendance.checkInTime)}
                            </div>
                            <button
                                onClick={handleCheckOut}
                                style={{
                                    padding: '1rem 3rem',
                                    fontSize: '1.2rem',
                                    fontWeight: 600,
                                    color: 'white',
                                    background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                                    border: 'none',
                                    borderRadius: '50px',
                                    cursor: 'pointer',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '0.75rem',
                                    boxShadow: '0 4px 14px 0 rgba(239, 68, 68, 0.39)'
                                }}
                            >
                                <LogOut size={24} />
                                Check Out
                            </button>
                        </div>
                    ) : (
                        <div style={{ padding: '1rem', background: '#f8fafc', borderRadius: '16px', width: '100%' }}>
                            <h3 style={{ color: 'var(--text-primary)', marginBottom: '1rem' }}>Today's Summary</h3>
                            <div style={{ display: 'flex', justifyContent: 'space-around' }}>
                                <div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>In</p>
                                    <p style={{ fontWeight: 600, color: '#059669' }}>{formatTime(todayAttendance.checkInTime)}</p>
                                </div>
                                <div style={{ width: '1px', background: '#e2e8f0' }}></div>
                                <div>
                                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>Out</p>
                                    <p style={{ fontWeight: 600, color: '#dc2626' }}>{formatTime(todayAttendance.checkOutTime)}</p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* History Section */}
                <div className="card" style={{ height: 'fit-content' }}>
                    <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <ClipboardListIcon />
                        Recent Attendance
                    </h3>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {loading ? (
                            <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>Loading history...</p>
                        ) : history.length === 0 ? (
                            <p style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>No attendance records found.</p>
                        ) : (
                            history.slice(0, 5).map(record => (
                                <div key={record.id} style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    padding: '1rem',
                                    background: '#f8fafc',
                                    borderRadius: '12px',
                                    fontSize: '0.9rem'
                                }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                        <div style={{
                                            width: '40px',
                                            height: '40px',
                                            borderRadius: '10px',
                                            background: 'var(--bg-secondary)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            color: 'var(--primary)',
                                            fontWeight: 700
                                        }}>
                                            {new Date(record.date).getDate()}
                                        </div>
                                        <div>
                                            <p style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{formatDate(record.date)}</p>
                                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                                {record.status || 'Present'}
                                            </p>
                                        </div>
                                    </div>
                                    <div style={{ textAlign: 'right' }}>
                                        <div style={{ color: '#059669', fontSize: '0.85rem' }}>
                                            In: {formatTime(record.checkInTime)}
                                        </div>
                                        {record.checkOutTime && (
                                            <div style={{ color: '#dc2626', fontSize: '0.85rem' }}>
                                                Out: {formatTime(record.checkOutTime)}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

// Helper component for the icon to avoid import errors if Lucide doesn't have it explicitly named this way
const ClipboardListIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
        <path d="M12 11h4" />
        <path d="M12 16h4" />
        <path d="M8 11h.01" />
        <path d="M8 16h.01" />
    </svg>
);

export default EmployeeDashboard;
