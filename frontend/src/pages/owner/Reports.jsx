import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const Reports = () => {
    const [businesses, setBusinesses] = useState([]);
    const [selectedBusiness, setSelectedBusiness] = useState('');
    const [summary, setSummary] = useState(null);
    const [records, setRecords] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchBusinesses();
    }, []);

    useEffect(() => {
        if (selectedBusiness) {
            fetchSummary(selectedBusiness);
            fetchRecords(selectedBusiness);
        } else {
            setSummary(null);
            setRecords([]);
        }
    }, [selectedBusiness]);

    const fetchBusinesses = async () => {
        try {
            const response = await api.get('/businesses');
            setBusinesses(response.data);
            if (response.data.length > 0) {
                // Optionally select the first one
                // setSelectedBusiness(response.data[0].businessId);
            }
        } catch (error) {
            console.error("Failed to fetch businesses", error);
        }
    };

    const fetchSummary = async (businessId) => {
        setLoading(true);
        try {
            const response = await api.get(`/finance/summary/${businessId}`);
            setSummary(response.data);
        } catch (error) {
            console.error("Failed to fetch reports", error);
        } finally {
            setLoading(false);
        }
    };

    const fetchRecords = async (businessId) => {
        try {
            const response = await api.get(`/finance/business/${businessId}`);
            setRecords(response.data);
        } catch (error) {
            console.error("Failed to fetch finance records", error);
        }
    };

    return (
        <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
            <h1 style={{
                fontSize: '2rem',
                marginBottom: '0.5rem',
                background: 'linear-gradient(to right, var(--text-primary), var(--primary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
            }}>
                Financial Reports
            </h1>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem' }}>Detailed financial breakdown per business</p>

            <div className="card" style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-secondary)' }}>Select Business Entity</label>
                <select
                    value={selectedBusiness}
                    onChange={(e) => setSelectedBusiness(e.target.value)}
                    className="input-field"
                    style={{
                        width: '100%',
                        maxWidth: '400px'
                    }}
                >
                    <option value="">-- Select a Business --</option>
                    {businesses.map(b => (
                        <option key={b.businessId} value={b.businessId}>{b.businessName}</option>
                    ))}
                </select>
            </div>

            {loading && <p>Loading data...</p>}

            {summary && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                    <div className="card" style={{
                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                        color: 'white',
                        border: 'none',
                        boxShadow: '0 10px 15px -3px rgba(16, 185, 129, 0.3)'
                    }}>
                        <h3 style={{ marginBottom: '0.5rem', opacity: 0.9 }}>Total Income</h3>
                        <p style={{ fontSize: '2rem', fontWeight: 800 }}>₹{summary.totalIncome.toFixed(2)}</p>
                    </div>

                    <div className="card" style={{
                        background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                        color: 'white',
                        border: 'none',
                        boxShadow: '0 10px 15px -3px rgba(239, 68, 68, 0.3)'
                    }}>
                        <h3 style={{ marginBottom: '0.5rem', opacity: 0.9 }}>Total Expenses</h3>
                        <p style={{ fontSize: '2rem', fontWeight: 800 }}>₹{summary.totalExpense.toFixed(2)}</p>
                    </div>

                    <div className="card" style={{
                        background: 'white',
                        border: '1px solid rgba(0,0,0,0.05)'
                    }}>
                        <h3 style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>Net Profit</h3>
                        <p style={{
                            fontSize: '2rem',
                            fontWeight: 800,
                            color: summary.isProfitable ? '#10b981' : '#ef4444'
                        }}>
                            ₹{summary.netProfit.toFixed(2)}
                        </p>
                    </div>
                </div>
            )}

            {selectedBusiness && records.length > 0 && (
                <div>
                    <h2 style={{ marginBottom: '1.5rem', fontSize: '1.5rem', fontWeight: 700 }}>Transaction History</h2>
                    <div style={{ background: 'white', borderRadius: '16px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)', overflow: 'hidden' }}>
                        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                            <thead style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0' }}>
                                <tr style={{ textAlign: 'left' }}>
                                    <th style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Date</th>
                                    <th style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Type</th>
                                    <th style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Category</th>
                                    <th style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Description</th>
                                    <th style={{ padding: '1rem', fontSize: '0.875rem', color: 'var(--text-secondary)', fontWeight: 600 }}>Amount</th>
                                </tr>
                            </thead>
                            <tbody>
                                {records.map(r => (
                                    <tr key={r.recordId} style={{ borderBottom: '1px solid #f1f5f9' }}>
                                        <td style={{ padding: '1rem', fontSize: '0.9rem' }}>{r.transactionDate}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem',
                                                borderRadius: '9999px',
                                                fontSize: '0.75rem',
                                                fontWeight: 700,
                                                background: r.type === 'INCOME' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                                color: r.type === 'INCOME' ? '#059669' : '#dc2626'
                                            }}>
                                                {r.type}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{r.category}</td>
                                        <td style={{ padding: '1rem', fontSize: '0.9rem' }}>{r.description}</td>
                                        <td style={{
                                            padding: '1rem',
                                            fontWeight: 600,
                                            color: r.type === 'INCOME' ? '#059669' : '#dc2626'
                                        }}>
                                            ₹{r.amount.toFixed(2)}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Reports;
