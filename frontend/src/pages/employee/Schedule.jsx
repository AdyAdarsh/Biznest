import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { Calendar, Clock, Sun, Moon } from 'lucide-react';

const Schedule = () => {
    const [schedule, setSchedule] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSchedule();
    }, []);

    const fetchSchedule = async () => {
        try {
            const response = await api.get('/employees/me/schedule');
            setSchedule(response.data);
        } catch (error) {
            console.error("Failed to fetch schedule", error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <p>Loading schedule...</p>;
    if (!schedule) return <p>No schedule information available.</p>;

    const isDayShift = schedule.shiftType === 'Day Shift';

    return (
        <div className="card">
            <h1>My Schedule</h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                View your current week's shift details.
            </p>

            <div style={{
                background: isDayShift ? 'linear-gradient(135deg, #fef9c3 0%, #fef3c7 100%)' : 'linear-gradient(135deg, #312e81 0%, #1e293b 100%)',
                color: isDayShift ? '#713f12' : '#f1f5f9',
                padding: '2.5rem',
                borderRadius: '24px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                textAlign: 'center',
                boxShadow: isDayShift ? '0 10px 25px -5px rgba(254, 243, 199, 0.4)' : '0 10px 25px -5px rgba(30, 41, 59, 0.5)',
                border: '1px solid',
                borderColor: isDayShift ? 'rgba(251, 191, 36, 0.2)' : 'rgba(99, 102, 241, 0.2)'
            }}>
                <div style={{
                    background: isDayShift ? 'rgba(255, 255, 255, 0.5)' : 'rgba(255, 255, 255, 0.1)',
                    backdropFilter: 'blur(8px)',
                    padding: '1.5rem',
                    borderRadius: '50%',
                    marginBottom: '1.5rem',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
                }}>
                    {isDayShift ? <Sun size={48} color="#d97706" /> : <Moon size={48} color="#a5b4fc" />}
                </div>

                <h2 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '0.5rem' }}>{schedule.shiftType}</h2>
                <p style={{ fontSize: '1.125rem', opacity: 0.9, marginBottom: '2.5rem', maxWidth: '400px' }}>{schedule.description}</p>

                <div style={{
                    display: 'flex',
                    gap: '1.5rem',
                    flexWrap: 'wrap',
                    justifyContent: 'center'
                }}>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        background: isDayShift ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.1)',
                        padding: '0.75rem 1.25rem',
                        borderRadius: '9999px',
                        backdropFilter: 'blur(4px)'
                    }}>
                        <Calendar size={20} />
                        <span style={{ fontWeight: 600 }}>Week {schedule.weekNumber}</span>
                    </div>
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.75rem',
                        background: isDayShift ? 'rgba(255,255,255,0.6)' : 'rgba(255,255,255,0.1)',
                        padding: '0.75rem 1.25rem',
                        borderRadius: '9999px',
                        backdropFilter: 'blur(4px)'
                    }}>
                        <Clock size={20} />
                        <span style={{ fontWeight: 600 }}>
                            {schedule.startTime} - {schedule.endTime}
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Schedule;
