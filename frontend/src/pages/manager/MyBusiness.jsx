import React, { useState, useEffect } from 'react';
import api from '../../services/api';

const MyBusiness = () => {
    const [business, setBusiness] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchBusiness = async () => {
            try {
                const response = await api.get('/businesses/my-business');
                setBusiness(response.data);
            } catch (error) {
                console.error("Failed to fetch business details", error);
            } finally {
                setLoading(false);
            }
        };

        fetchBusiness();
    }, []);

    if (loading) return <div className="card"><p>Loading business details...</p></div>;

    if (!business) {
        return (
            <div className="card">
                <h1>My Business</h1>
                <p>No business assignment found.</p>
            </div>
        );
    }

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{
                fontSize: '2rem',
                marginBottom: '1.5rem',
                background: 'linear-gradient(to right, var(--text-primary), var(--primary))',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                textAlign: 'center'
            }}>
                My Business
            </h1>

            <div className="card glass-card" style={{ padding: '2.5rem', border: '1px solid rgba(255,255,255,0.6)' }}>
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '2.5rem',
                    marginBottom: '2.5rem'
                }}>
                    <div className="stat-card" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, ##f8fafc 100%)', boxShadow: 'none', border: '1px solid #f8fafc' }}>
                        <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Business Name</h3>
                        <p style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>{business.businessName}</p>
                    </div>
                    <div className="stat-card" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, ##f8fafc 100%)', boxShadow: 'none', border: '1px solid ##f8fafc' }}>
                        <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Type</h3>
                        <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>{business.businessType}</p>
                    </div>
                    <div className="stat-card" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, #f8fafc 100%)', boxShadow: 'none', border: '1px solid #f8fafc' }}>
                        <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Status</h3>
                        <span style={{
                            padding: '0.35rem 1rem',
                            borderRadius: '9999px',
                            fontSize: '0.875rem',
                            fontWeight: 700,
                            background: business.status === 'ACTIVE' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                            color: business.status === 'ACTIVE' ? '#059669' : '#dc2626',
                            border: `1px solid ${business.status === 'ACTIVE' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)'}`,
                            display: 'inline-block'
                        }}>
                            {business.status}
                        </span>
                    </div>
                    <div className="stat-card" style={{ background: 'linear-gradient(135deg, #f8fafc 0%, ##f8fafc 100%)', boxShadow: 'none', border: '1px solid #f8fafc' }}>
                        <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', fontWeight: 600, marginBottom: '0.5rem' }}>Owner</h3>
                        <p style={{ fontSize: '1.25rem', fontWeight: 600 }}>{business.ownerName}</p>
                    </div>
                </div>

                <div style={{ padding: '2rem', background: '#f8fafc', borderRadius: '16px', border: '1px solid #e2e8f0' }}>
                    <h3 style={{ marginBottom: '1rem', fontSize: '1.125rem', color: 'var(--text-primary)' }}>Description</h3>
                    <p style={{ lineHeight: '1.6', color: 'var(--text-secondary)' }}>{'It is a bussiness application that allows owner to make the transparent'}</p>
                </div>
            </div>
        </div>
    );
};

export default MyBusiness;
