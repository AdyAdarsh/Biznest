import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const FinanceManagement = () => {
    const [records, setRecords] = useState([]);
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        type: 'INCOME',
        amount: '',
        category: '',
        description: '',
        transactionDate: new Date().toISOString().split('T')[0]
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [recordsRes, summaryRes] = await Promise.all([
                api.get('/finance/my-records'),
                api.get('/finance/my-summary')
            ]);
            setRecords(recordsRes.data);
            setSummary(summaryRes.data);
        } catch (error) {
            console.error("Failed to fetch finance data", error);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/finance/my-record', {
                type: formData.type.toUpperCase(),
                amount: Number(formData.amount),
                category: formData.category,
                description: formData.description || '',
                transactionDate: formData.transactionDate || new Date().toISOString().split('T')[0]
            });
            setShowForm(false);
            setFormData({
                type: 'INCOME',
                amount: '',
                category: '',
                description: '',
                transactionDate: new Date().toISOString().split('T')[0]
            });
            fetchData();
            alert('Record added successfully!');
        } catch (error) {
            console.error(error);
            const errorMessage = error.response?.data?.message || 'Failed to add record';
            alert(errorMessage);
        }
    };

    const categories = {
        INCOME: ['Sales', 'Service', 'Investment', 'Other'],
        EXPENSE: ['Rent', 'Utilities', 'Salaries', 'Supplies', 'Marketing', 'Other']
    };

    if (loading) return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px' }}>
            <div className="animate-spin" style={{ width: '40px', height: '40px', border: '3px solid var(--primary-light)', borderTopColor: 'var(--primary)', borderRadius: '50%' }}></div>
        </div>
    );

    return (
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2.5rem' }}>
                <div>
                    <h1 style={{
                        fontSize: '2rem',
                        marginBottom: '0.5rem',
                        background: 'linear-gradient(to right, var(--text-primary), var(--primary))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        Finance Management
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>Track income and expenses</p>
                </div>
                <button
                    onClick={() => setShowForm(!showForm)}
                    style={{
                        background: showForm ? '#ef4444' : 'var(--primary)',
                        color: 'white',
                        padding: '0.75rem 1.5rem',
                        border: 'none',
                        borderRadius: '12px',
                        cursor: 'pointer',
                        fontWeight: 600,
                        boxShadow: '0 4px 12px -2px rgba(99, 102, 241, 0.3)',
                        transition: 'all 0.2s'
                    }}
                >
                    {showForm ? 'Cancel' : 'Add Record'}
                </button>
            </div>

            {summary && (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                    <div className="card" style={{
                        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                        color: 'white',
                        border: 'none',
                        boxShadow: '0 10px 15px -3px rgba(16, 185, 129, 0.3)'
                    }}>
                        <p style={{ marginBottom: '0.5rem', opacity: 0.9, fontSize: '0.875rem', fontWeight: 600 }}>Total Income</p>
                        <h3 style={{ fontSize: '2rem', fontWeight: 800 }}>₹{summary.totalIncome.toFixed(2)}</h3>
                    </div>
                    <div className="card" style={{
                        background: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                        color: 'white',
                        border: 'none',
                        boxShadow: '0 10px 15px -3px rgba(239, 68, 68, 0.3)'
                    }}>
                        <p style={{ marginBottom: '0.5rem', opacity: 0.9, fontSize: '0.875rem', fontWeight: 600 }}>Total Expense</p>
                        <h3 style={{ fontSize: '2rem', fontWeight: 800 }}>₹{summary.totalExpense.toFixed(2)}</h3>
                    </div>
                    <div className="card" style={{
                        background: 'white',
                        border: '1px solid rgba(0,0,0,0.05)',
                        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.05)'
                    }}>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem', fontWeight: 600 }}>Net Profit</p>
                        <h3 style={{
                            fontSize: '2rem',
                            fontWeight: 800,
                            color: summary.isProfitable ? '#10b981' : '#ef4444'
                        }}>
                            ₹{summary.netProfit.toFixed(2)}
                        </h3>
                    </div>
                </div>
            )}

            {showForm && (
                <div className="card glass-card" style={{ marginBottom: '2rem', padding: '2rem', border: '1px solid rgba(255,255,255,0.5)' }}>
                    <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Add New Financial Record</h3>
                    <form onSubmit={handleSubmit}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '1.5rem' }}>
                            <div>
                                <label className="input-label">Type</label>
                                <select
                                    value={formData.type}
                                    onChange={(e) => setFormData({ ...formData, type: e.target.value, category: '' })}
                                    className="input-field"
                                >
                                    <option value="INCOME">Income</option>
                                    <option value="EXPENSE">Expense</option>
                                </select>
                            </div>
                            <div>
                                <label className="input-label">Category</label>
                                <select
                                    value={formData.category}
                                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    required
                                    className="input-field"
                                >
                                    <option value="">Select Category</option>
                                    {categories[formData.type].map(c => (
                                        <option key={c} value={c.toUpperCase()}>{c}</option>
                                    ))}
                                </select>
                            </div>
                            <div>
                                <label className="input-label">Amount (₹)</label>
                                <input
                                    type="number"
                                    value={formData.amount}
                                    onChange={(e) => setFormData({ ...formData, amount: parseFloat(e.target.value) })}
                                    required
                                    min="0"
                                    step="0.01"
                                    className="input-field"
                                    placeholder="0.00"
                                />
                            </div>
                            <div>
                                <label className="input-label">Date</label>
                                <input
                                    type="date"
                                    value={formData.transactionDate}
                                    onChange={(e) => setFormData({ ...formData, transactionDate: e.target.value })}
                                    required
                                    className="input-field"
                                />
                            </div>
                            <div style={{ gridColumn: '1 / -1' }}>
                                <label className="input-label">Description</label>
                                <input
                                    type="text"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="input-field"
                                    placeholder="Brief description..."
                                />
                            </div>
                        </div>
                        <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                            Save Record
                        </button>
                    </form>
                </div>
            )}

            <div className="card" style={{ padding: '0', background: 'transparent', boxShadow: 'none', border: 'none' }}>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0 0.5rem' }}>
                        <thead>
                            <tr style={{ textAlign: 'left' }}>
                                <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>DATE</th>
                                <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>TYPE</th>
                                <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>CATEGORY</th>
                                <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>DESCRIPTION</th>
                                <th style={{ padding: '0 1rem', color: 'var(--text-secondary)', fontWeight: 600, fontSize: '0.875rem' }}>AMOUNT</th>
                            </tr>
                        </thead>
                        <tbody>
                            {records.map(r => (
                                <tr key={r.recordId} style={{
                                    background: 'white',
                                    borderRadius: '12px',
                                    boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
                                }}>
                                    <td style={{ padding: '1.25rem 1rem', borderTopLeftRadius: '12px', borderBottomLeftRadius: '12px' }}>{r.transactionDate}</td>
                                    <td style={{ padding: '1.25rem 1rem' }}>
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
                                    <td style={{ padding: '1.25rem 1rem', fontSize: '0.9rem' }}>{r.category}</td>
                                    <td style={{ padding: '1.25rem 1rem', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{r.description}</td>
                                    <td style={{
                                        padding: '1.25rem 1rem',
                                        fontWeight: 700,
                                        color: r.type === 'INCOME' ? '#059669' : '#dc2626',
                                        borderTopRightRadius: '12px',
                                        borderBottomRightRadius: '12px'
                                    }}>
                                        ₹{r.amount.toFixed(2)}
                                    </td>
                                </tr>
                            ))}
                            {records.length === 0 && (
                                <tr><td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>No records found</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default FinanceManagement;
