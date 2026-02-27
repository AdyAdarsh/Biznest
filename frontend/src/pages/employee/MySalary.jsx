import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const MySalary = () => {
    const [slips, setSlips] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchSlips();
    }, []);

    const fetchSlips = async () => {
        try {
            const response = await api.get('/finance/employee/my-slips');
            setSlips(response.data);
        } catch (error) {
            console.error("Failed to fetch salary slips", error);
        } finally {
            setLoading(false);
        }
    };

    const totalEarnings = slips.reduce((sum, slip) => sum + slip.amount, 0);

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h1 style={{
                fontSize: '2rem',
                marginBottom: '2rem',
                background: 'linear-gradient(to right, var(--text-primary), var(--primary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
            }}>
                My Compensation
            </h1>

            {loading ? (
                <div style={{ display: 'flex', justifyContent: 'center', padding: '3rem' }}>
                    <div className="animate-spin" style={{ width: '40px', height: '40px', border: '3px solid var(--primary-light)', borderTopColor: 'var(--primary)', borderRadius: '50%' }}></div>
                </div>
            ) : (
                <>
                    {/* Stats Card */}
                    <div className="card" style={{
                        background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
                        color: 'white',
                        border: 'none',
                        boxShadow: '0 10px 15px -3px rgba(16, 185, 129, 0.3)',
                        marginBottom: '2rem',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'flex-start',
                        padding: '2rem'
                    }}>
                        <p style={{ marginBottom: '0.5rem', opacity: 0.9, fontSize: '1rem', fontWeight: 600 }}>Total Earnings</p>
                        <h2 style={{ fontSize: '3rem', fontWeight: 800, margin: 0 }}>
                            ₹{totalEarnings.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </h2>
                        <p style={{ marginTop: '0.5rem', opacity: 0.8, fontSize: '0.875rem' }}>
                            Across {slips.length} payments
                        </p>
                    </div>

                    {/* Slips List */}
                    <div className="card" style={{ padding: '0', background: 'transparent', boxShadow: 'none', border: 'none' }}>
                        <h3 style={{ fontSize: '1.25rem', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Salary History</h3>

                        {slips.length === 0 ? (
                            <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                                No salary slips found yet.
                            </div>
                        ) : (
                            <div style={{ overflowX: 'auto' }}>
                                <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0.75rem' }}>
                                    <thead>
                                        <tr style={{ textAlign: 'left' }}>
                                            <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>DATE</th>
                                            <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>DESCRIPTION</th>
                                            <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>AMOUNT</th>
                                            <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>STATUS</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {slips.map((slip) => (
                                            <tr key={slip.recordId} style={{
                                                background: 'white',
                                                boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                                                borderRadius: '12px',
                                                transition: 'transform 0.2s'
                                            }}>
                                                <td style={{ padding: '1.25rem 1rem', borderTopLeftRadius: '12px', borderBottomLeftRadius: '12px', fontWeight: 600 }}>
                                                    {new Date(slip.transactionDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}
                                                </td>
                                                <td style={{ padding: '1.25rem 1rem', color: 'var(--text-secondary)' }}>
                                                    {slip.description}
                                                </td>
                                                <td style={{ padding: '1.25rem 1rem', fontWeight: 700, color: '#059669', fontSize: '1.1rem' }}>
                                                    ₹{slip.amount.toLocaleString('en-IN')}
                                                </td>
                                                <td style={{ padding: '1.25rem 1rem', borderTopRightRadius: '12px', borderBottomRightRadius: '12px' }}>
                                                    <span style={{
                                                        padding: '0.25rem 0.75rem',
                                                        borderRadius: '9999px',
                                                        fontSize: '0.75rem',
                                                        fontWeight: 700,
                                                        background: 'rgba(16, 185, 129, 0.1)',
                                                        color: '#059669',
                                                        border: '1px solid rgba(16, 185, 129, 0.2)'
                                                    }}>
                                                        PAID
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </>
            )}
        </div>
    );
};

export default MySalary;
